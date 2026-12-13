import { getSettingsMap, json, type Env } from './_auth';
import { SITE } from '../../src/config/site';

const BOT_UA_RE =
  /bot|crawl|spider|slurp|curl|wget|python|httpx|axios|go-http|java\/|node-fetch|undici|headless|phantom|playwright|puppeteer|selenium|lighthouse|pingdom|uptime|checker|scraper|bytespider|gptbot|claudebot|anthropic|ahrefs|semrush|mj12|dotbot|petalbot|yandex|baiduspider|sogou|facebookexternalhit|twitterbot|bingpreview|applebot|duckduckbot|amazonbot|meta-externalagent|ccbot/i;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_MAX = 3;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const rateBuckets = new Map<string, number[]>();

function escHtml(v: unknown): string {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));
}

function isSameSiteRequest(request: Request): boolean {
  const ua = request.headers.get('User-Agent') || '';
  if (!ua || BOT_UA_RE.test(ua)) return false;
  const origin = request.headers.get('Origin') || request.headers.get('Referer') || '';
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname.toLowerCase();
    const domain = SITE.domain.toLowerCase();
    return host === domain || host === `www.${domain}` || host === 'localhost' || host === '127.0.0.1';
  } catch {
    return false;
  }
}

function isRateLimited(request: Request): boolean {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    (request.headers.get('X-Forwarded-For') || '').split(',')[0].trim() ||
    'unknown';
  const now = Date.now();
  const hits = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) {
    rateBuckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateBuckets.set(ip, hits);
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets) {
      if (!v.length || now - v[v.length - 1] >= RATE_WINDOW_MS) {
        rateBuckets.delete(k);
      }
    }
  }
  return false;
}

function parseValidatedDraftUrl(raw: string): URL | null {
  if (!raw || raw.length > 2000 || /[\s\r\n\t\x00-\x1f]/.test(raw)) return null;
  const domain = SITE.domain.toLowerCase();
  const prodPrefix = `https://${domain}/`;
  const isProdPrefix = raw.toLowerCase().startsWith(prodPrefix);
  const isLocalPrefix = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(raw);
  if (!isProdPrefix && !isLocalPrefix) return null;
  try {
    const u = new URL(raw);
    if (isProdPrefix && (u.protocol !== 'https:' || u.hostname.toLowerCase() !== domain || u.username || u.password)) {
      return null;
    }
    if (isLocalPrefix && (u.protocol !== 'http:' || (u.hostname !== 'localhost' && u.hostname !== '127.0.0.1') || u.username || u.password)) {
      return null;
    }
    return u;
  } catch {
    return null;
  }
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    if (!isSameSiteRequest(context.request)) {
      return json({ ok: false, error: 'Forbidden request origin.' }, 403);
    }
    if (isRateLimited(context.request)) {
      return json(
        { ok: false, error: 'Too many draft emails sent recently. Please wait 15 minutes and try again.' },
        429,
        { 'Retry-After': '900' }
      );
    }

    const body = (await context.request.json().catch(() => ({}))) as {
      email?: string;
      draftUrl?: string;
      draftTitle?: string;
    };

    const email = String(body.email || '').trim().toLowerCase();
    if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
      return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const draftUrlRaw = String(body.draftUrl || '').trim();
    const parsedDraftUrl = parseValidatedDraftUrl(draftUrlRaw);
    if (!parsedDraftUrl) {
      return json({ ok: false, error: 'Invalid draft link.' }, 400);
    }

    const draftTitle = String(body.draftTitle || '')
      .replace(/[\r\n\t]+/g, ' ')
      .trim()
      .slice(0, 80);

    const settings = context.env.DB ? await getSettingsMap(context.env.DB) : {};
    const apiKey =
      (settings.resend_api_key_override || settings.resend_api_key || '').trim() ||
      (context.env.RESEND_API_KEY || '').trim();
    if (!apiKey) {
      return json(
        { ok: false, error: 'Draft email backup is temporarily unavailable. Please copy your share link instead.' },
        503
      );
    }

    const from = (settings.resend_from || '').trim() || `${SITE.name} <${SITE.email}>`;
    const safeSiteName = escHtml(SITE.name);
    const safeProductName = escHtml(SITE.productName);
    const safeAccent = escHtml(SITE.guideTheme.accent || '#0F766E');
    const safeUrl = escHtml(draftUrlRaw);
    const safeTitleBlock = draftTitle
      ? `<p style="font-family:Arial,sans-serif;font-size:13px;color:#57534e;margin:0 0 14px;"><strong>Saved draft:</strong> ${escHtml(draftTitle)}</p>`
      : '';

    const html = `<div style="font-family:Georgia,serif;max-width:540px;margin:0 auto;padding:24px;border:1px solid #e7e2d9;border-radius:12px;color:#1c1917;background:#ffffff;">
      <h2 style="margin:0 0 10px;color:${safeAccent};font-size:20px;">Resume your saved ${safeSiteName} draft</h2>
      ${safeTitleBlock}
      <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#44403c;margin:0 0 18px;">Click the button below to reopen your exact draft in 1 click on any device. No account is required, and your draft stays encoded strictly inside your link.</p>
      <div style="margin:20px 0;text-align:center;">
        <a href="${safeUrl}" style="display:inline-block;padding:12px 22px;background:${safeAccent};color:#ffffff;font-family:Arial,sans-serif;font-size:14px;font-weight:bold;text-decoration:none;border-radius:10px;">Resume My Draft in 1 Click &rarr;</a>
      </div>
      <div style="margin:18px 0 14px;padding:12px 14px;background:#faf8f5;border:1px solid #e7e2d9;border-radius:8px;font-family:Arial,sans-serif;font-size:12px;line-height:1.55;color:#57534e;">
        <strong style="color:#1c1917;">Quick print &amp; alignment tip:</strong> Print at <strong>100% Actual Size</strong> (never Fit to Page) on plain paper first to confirm margins and alignment before your final print run.
      </div>
      <p style="font-family:Arial,sans-serif;font-size:12px;line-height:1.55;color:#78716c;margin:0 0 12px;">Ready for clean, watermark-free 300 DPI output later? You can optionally unlock ${safeProductName} anytime with a one-time payment — zero subscription.</p>
      <p style="font-family:Arial,sans-serif;font-size:11px;color:#a8a29e;margin:0;">One-time transactional email requested from ${safeSiteName}. You are not subscribed to any mailing list.</p>
    </div>`;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: `Your saved ${SITE.name} draft — resume in 1 click`,
        html,
      }),
    });

    if (!resendRes.ok) {
      return json({ ok: false, error: 'Could not deliver draft email right now. Please try again shortly.' }, 502);
    }

    if (context.env.DB) {
      const safePath = parsedDraftUrl.pathname.slice(0, 200) || SITE.primaryCtaHref;
      const country = String((context.request as any).cf?.country || '').slice(0, 8);
      try {
        await context.env.DB.prepare(
          "INSERT INTO events (type, path, meta, referrer, country, sid) VALUES ('draft_email_sent', ?, '', '', ?, '')"
        )
          .bind(safePath, country)
          .run();
      } catch {
        try {
          await context.env.DB.prepare(
            "INSERT INTO events (type, path, meta, referrer, country) VALUES ('draft_email_sent', ?, '', '', ?)"
          )
            .bind(safePath, country)
            .run();
        } catch {}
      }
    }

    return json({ ok: true, message: 'Draft link sent! Check your inbox to resume in 1 click.' });
  } catch (e: any) {
    return json({ ok: false, error: e?.message || 'Failed to send draft email.' }, 500);
  }
};
