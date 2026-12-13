import { getSettingsMap, json, type Env } from './_auth';
import { getCachedPublicConfig, setCachedPublicConfig } from './_auth';
import { SITE } from '../../src/config/site';

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  const cached = getCachedPublicConfig(60_000);
  if (cached) return json(cached, 200, { 'Cache-Control': 'public, max-age=60' });
  const map = await getSettingsMap(context.env.DB);
  let crossPromo: unknown[] = [];
  if (map.cross_promo_json) {
    try {
      const parsed = JSON.parse(map.cross_promo_json);
      if (Array.isArray(parsed)) crossPromo = parsed;
    } catch {}
  }
  const payload = {
    ok: true,
    checkoutUrl: map.checkout_url || '',
    backupCheckoutUrl: map.backup_checkout_url || '',
    priceUsd: Number(map.price_usd || String(SITE.priceUsd)) || SITE.priceUsd,
    crossPromo,
  };
  setCachedPublicConfig(payload);
  return json(payload, 200, { 'Cache-Control': 'public, max-age=60' });
};
