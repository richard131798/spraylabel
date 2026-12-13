import type { McpToolDef } from '../../functions/api/_mcp';
import { CHEMICALS } from '../data/chemicals';

const HEALTH_DESC: Record<number, string> = {
  0: '0 — Minimal hazard (no unusual health hazard)',
  1: '1 — Slight hazard (minor irritation possible)',
  2: '2 — Moderate hazard (temporary incapacitation or residual injury)',
  3: '3 — Serious hazard (major injury on short exposure)',
  4: '4 — Severe / Fatal hazard (life-threatening on brief exposure)',
};
const FIRE_DESC: Record<number, string> = {
  0: '0 — Will not burn',
  1: '1 — Must be preheated before ignition (flash point > 200°F)',
  2: '2 — Moderate heating required (flash point 100–200°F)',
  3: '3 — Ignites at ambient temperatures (flash point < 100°F)',
  4: '4 — Extremely flammable gas or liquid (flash point < 73°F)',
};
const INSTAB_DESC: Record<number, string> = {
  0: '0 — Normally stable',
  1: '1 — Unstable if heated',
  2: '2 — Violent chemical change possible',
  3: '3 — Shock and heat may detonate',
  4: '4 — Capable of detonation at normal temperature/pressure',
};
const SPECIAL_DESC: Record<string, string> = {
  '': 'None',
  OX: 'Oxidizer — intensifies fire even without air',
  W: 'Water reactive — use no water',
  SA: 'Simple asphyxiant gas',
  COR: 'Corrosive',
  ALK: 'Alkali / strong base',
  ACID: 'Strong acid',
};

export const SITE_MCP_QUERIES: string[] = [
  'Look up OSHA GHS pictograms, signal word, and NFPA 704 ratings for bleach or isopropyl alcohol 70%',
  'Calculate NFPA 704 fire diamond hazard meanings and get a printable spray bottle label link',
  'Check OSHA 29 CFR 1910.1200 secondary container labeling requirements for workplace chemicals',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'lookup_osha_chemical',
    title: 'Look Up OSHA GHS & NFPA 704 Chemical Label Data',
    description:
      'Search 36 common US workplace chemicals (e.g. bleach, isopropyl alcohol, acetone, cavicide, quat sanitizer, muriatic acid, or CAS number) to retrieve OSHA 29 CFR 1910.1200 GHS signal word, pictograms, H/P statements, NFPA 704 diamond ratings, HMIS PPE, and a direct pre-filled printable label link on SprayLabel.com. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Chemical name, slug, or CAS number (e.g. "isopropyl alcohol", "bleach", "67-63-0", "cavicide"). Leave empty to list all 36 available chemicals.',
        },
        limit: {
          type: 'number',
          description: 'Maximum matching chemicals to return (1-10, default 5).',
        },
      },
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: (args) => {
      const q = String(args?.query || '').trim().toLowerCase();
      const limit = Math.max(1, Math.min(10, Number(args?.limit || 5)));
      if (!q) {
        return {
          totalChemicals: CHEMICALS.length,
          chemicals: CHEMICALS.map((c) => ({
            slug: c.slug,
            name: c.name,
            cas: c.cas,
            signalWord: c.signalWord,
            nfpa: c.nfpa,
            pageUrl: `https://spraylabel.com/chemicals/${c.slug}/`,
            makerUrl: `https://spraylabel.com/maker/?chem=${c.slug}`,
          })),
        };
      }
      const scored = CHEMICALS.map((c) => {
        const hay = `${c.slug} ${c.name} ${c.shortName} ${c.cas} ${c.category} ${c.industries.join(' ')}`.toLowerCase();
        let score = 0;
        if (c.slug === q || c.cas.toLowerCase() === q) score += 100;
        else if (c.name.toLowerCase().includes(q) || c.shortName.toLowerCase().includes(q)) score += 60;
        else if (hay.includes(q)) score += 30;
        else {
          const toks = q.split(/\s+/).filter(Boolean);
          const hits = toks.filter((t) => hay.includes(t)).length;
          if (hits > 0) score += hits * 15;
        }
        return { c, score };
      })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

      return {
        query: q,
        matchCount: scored.length,
        results: scored.map(({ c }) => ({
          slug: c.slug,
          name: c.name,
          cas: c.cas,
          category: c.category,
          signalWord: c.signalWord,
          pictograms: c.pictograms,
          hStatements: c.hStatements,
          pStatements: c.pStatements,
          nfpa704: c.nfpa,
          hmis: c.hmis,
          dilution: c.dilution,
          inspectionTrap: c.inspectionTrap,
          pageUrl: `https://spraylabel.com/chemicals/${c.slug}/`,
          printableMakerUrl: `https://spraylabel.com/maker/?chem=${c.slug}`,
        })),
        note: 'Always cross-check against your supplier Safety Data Sheet (SDS Section 2) before printing.',
      };
    },
  },
  {
    name: 'calculate_nfpa_704',
    title: 'Interpret NFPA 704 Fire Diamond & Build Printable Link',
    description:
      'Explain any NFPA 704 hazard diamond combination (Health 0-4, Flammability 0-4, Instability 0-4, Special OX/W/SA/COR/ALK) and return direct links to the interactive NFPA 704 generator and pre-filled OSHA spray bottle label maker on SprayLabel.com. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        health: { type: 'integer', minimum: 0, maximum: 4, description: 'Blue Health rating (0 to 4)' },
        flammability: { type: 'integer', minimum: 0, maximum: 4, description: 'Red Flammability rating (0 to 4)' },
        instability: { type: 'integer', minimum: 0, maximum: 4, description: 'Yellow Instability/Reactivity rating (0 to 4)' },
        special: {
          type: 'string',
          enum: ['', 'OX', 'W', 'SA', 'COR', 'ALK', 'ACID'],
          description: 'Optional White Special Hazard code',
        },
      },
      required: ['health', 'flammability', 'instability'],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: (args) => {
      const clamp = (n: unknown) => Math.max(0, Math.min(4, Math.round(Number(n) || 0)));
      const h = clamp(args?.health);
      const f = clamp(args?.flammability);
      const i = clamp(args?.instability);
      const sRaw = String(args?.special || '').trim().toUpperCase();
      const s = sRaw in SPECIAL_DESC ? sRaw : '';
      const qs = new URLSearchParams({ h: String(h), f: String(f), i: String(i) });
      if (s) qs.set('s', s);
      return {
        code: `${h}-${f}-${i}${s ? `-${s}` : ''}`,
        health: HEALTH_DESC[h],
        flammability: FIRE_DESC[f],
        instability: INSTAB_DESC[i],
        special: SPECIAL_DESC[s],
        nfpaCalculatorUrl: 'https://spraylabel.com/nfpa-704-calculator/',
        printableLabelMakerUrl: `https://spraylabel.com/maker/?${qs.toString()}`,
      };
    },
  },
];
