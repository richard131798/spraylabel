// Official 9 OSHA HazCom / UN GHS Red-Diamond Pictograms (clean crisp vector SVG inner geometry)
// ViewBox for each pictogram is 0 0 100 100 with standard red diamond border (#DC2626)

export interface GhsPictogramDef {
  code: string;
  name: string;
  shortName: string;
  description: string;
  examples: string;
  innerSvg: string;
}

export const GHS_PICTOGRAMS: Record<string, GhsPictogramDef> = {
  GHS01: {
    code: 'GHS01',
    name: 'Exploding Bomb',
    shortName: 'Explosive',
    description: 'Explosives, self-reactive substances, and organic peroxides.',
    examples: 'Organic peroxides, unstable blasting agents',
    innerSvg: '<circle cx="42" cy="58" r="10" fill="#111827"/><path d="M48 49 L58 34 M51 54 L68 46 M46 47 L46 30 M50 61 L67 66 M37 49 L29 36 M33 56 L22 54" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/><circle cx="62" cy="30" r="2.6" fill="#111827"/><circle cx="71" cy="49" r="2.4" fill="#111827"/><circle cx="69" cy="69" r="2.2" fill="#111827"/>',
  },
  GHS02: {
    code: 'GHS02',
    name: 'Flame',
    shortName: 'Flammable',
    description: 'Flammable liquids, gases, aerosols, solids, and pyrophorics.',
    examples: 'Isopropyl alcohol, acetone, gasoline, brake cleaner, mineral spirits',
    innerSvg: '<path d="M50 24 C56 34 65 40 64 53 C64 62 58 68 50 69 C42 68 36 62 36 53 C36 45 41 40 43 35 C44 40 46 42 48 43 C47 36 48 30 50 24 Z" fill="#111827"/><path d="M50 48 C53 52 55 55 54 60 C54 64 52 66 50 66 C48 66 46 64 46 60 C46 56 48 52 50 48 Z" fill="#FFFFFF"/><rect x="33" y="70" width="34" height="3.8" rx="1.5" fill="#111827"/>',
  },
  GHS03: {
    code: 'GHS03',
    name: 'Flame Over Circle',
    shortName: 'Oxidizer',
    description: 'Oxidizing gases, liquids, and solids that intensify fires.',
    examples: 'Concentrated hydrogen peroxide (>8%), pool chlorine (calcium hypochlorite), bleach concentrates',
    innerSvg: '<circle cx="50" cy="58" r="11" fill="none" stroke="#111827" stroke-width="4.5"/><path d="M50 23 C55 31 61 36 60 44 C60 46 58 48 56 48 C55 44 53 41 50 38 C47 41 45 44 44 48 C42 48 40 46 40 44 C40 37 45 31 50 23 Z" fill="#111827"/><rect x="34" y="72" width="32" height="3.6" rx="1.5" fill="#111827"/>',
  },
  GHS04: {
    code: 'GHS04',
    name: 'Gas Cylinder',
    shortName: 'Compressed Gas',
    description: 'Gases under pressure (compressed, liquefied, refrigerated, dissolved).',
    examples: 'Propane, CO2 cylinders, aerosol propellants, compressed nitrogen',
    innerSvg: '<g transform="rotate(-38 50 50)"><rect x="27" y="42" width="38" height="16" rx="8" fill="#111827"/><rect x="64" y="46.5" width="7" height="7" rx="1.5" fill="#111827"/><rect x="70" y="44" width="3.5" height="12" rx="1" fill="#111827"/></g>',
  },
  GHS05: {
    code: 'GHS05',
    name: 'Corrosion',
    shortName: 'Corrosive',
    description: 'Skin corrosion/burns, serious eye damage, or corrosive to metals.',
    examples: 'Bleach (sodium hypochlorite), muriatic acid, oven cleaner, lye, floor stripper, quat concentrate',
    innerSvg: '<rect x="28" y="34" width="16" height="5.5" rx="2" transform="rotate(-24 36 37)" fill="#111827"/><rect x="56" y="34" width="16" height="5.5" rx="2" transform="rotate(24 64 37)" fill="#111827"/><path d="M35 45 L33 52 M65 45 L67 52" stroke="#111827" stroke-width="2.8" stroke-linecap="round"/><path d="M24 59 H44 V65 H24 Z" fill="#111827"/><path d="M54 60 C57 57 65 56 73 59 L74 64 C66 65 58 65 54 63 Z" fill="#111827"/><circle cx="34" cy="55" r="2.2" fill="#111827"/><circle cx="66" cy="55" r="2.2" fill="#111827"/>',
  },
  GHS06: {
    code: 'GHS06',
    name: 'Skull & Crossbones',
    shortName: 'Acute Toxicity',
    description: 'Fatal or toxic if swallowed, inhaled, or absorbed through skin.',
    examples: 'Methanol, formalin, hydrofluoric acid, concentrated pesticides',
    innerSvg: '<circle cx="50" cy="41" r="11.5" fill="#111827"/><rect x="44" y="49" width="12" height="6" rx="2" fill="#111827"/><circle cx="45.5" cy="40.5" r="2.5" fill="#FFFFFF"/><circle cx="54.5" cy="40.5" r="2.5" fill="#FFFFFF"/><path d="M32 61 L68 71 M68 61 L32 71" stroke="#111827" stroke-width="4.2" stroke-linecap="round"/>',
  },
  GHS07: {
    code: 'GHS07',
    name: 'Exclamation Mark',
    shortName: 'Irritant / Harmful',
    description: 'Skin/eye irritant, skin sensitizer, acute toxicity (harmful), narcotic effects.',
    examples: 'Glass cleaner, Pine-Sol, vinegar 5%, Simple Green, alcohol 70%, dish degreaser',
    innerSvg: '<path d="M46 27 H54 L52.6 56 H47.4 Z" fill="#111827"/><circle cx="50" cy="66.5" r="4.8" fill="#111827"/>',
  },
  GHS08: {
    code: 'GHS08',
    name: 'Health Hazard',
    shortName: 'Health Hazard',
    description: 'Carcinogen, respiratory sensitizer, reproductive toxicity, aspiration hazard, target organ toxicity.',
    examples: 'WD-40, mineral spirits, gasoline, diesel, antifreeze, brake cleaner, epoxy resin, methanol',
    innerSvg: '<circle cx="50" cy="31" r="7.2" fill="#111827"/><path d="M35 72 C35 55 40 43 50 43 C60 43 65 55 65 72 Z" fill="#111827"/><polygon points="50,46 52.5,53 60,53 54,57.5 56.5,65 50,60.5 43.5,65 46,57.5 40,53 47.5,53" fill="#FFFFFF"/>',
  },
  GHS09: {
    code: 'GHS09',
    name: 'Environment',
    shortName: 'Aquatic Toxicity',
    description: 'Hazardous to aquatic life (acute and chronic environmental toxicity).',
    examples: 'Bleach, ammonia, quaternary sanitizer, pool chlorine, brake cleaner, gasoline, Barbicide',
    innerSvg: '<path d="M34 62 V38 M34 48 L27 42 M34 44 L41 37 M34 52 L42 46" stroke="#111827" stroke-width="3" stroke-linecap="round"/><path d="M26 65 Q50 59 74 65" fill="none" stroke="#111827" stroke-width="3"/><ellipse cx="57" cy="54" rx="10" ry="5" fill="#111827"/><polygon points="66,54 73,49 73,59" fill="#111827"/><circle cx="52.5" cy="53" r="1.4" fill="#FFFFFF"/>',
  },
};

export function renderGhsDiamondSvg(code: string, size = 44): string {
  const def = GHS_PICTOGRAMS[code];
  if (!def) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${def.name} (${def.code})"><polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#DC2626" stroke-width="7.5" stroke-linejoin="miter"/>${def.innerSvg}</svg>`;
}

export function renderNfpaDiamondSvg(
  nfpa: { h: number; f: number; i: number; s?: string },
  size = 64
): string {
  const sp = (nfpa.s || '').slice(0, 4);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="NFPA 704 Health ${nfpa.h} Flammability ${nfpa.f} Instability ${nfpa.i}"><polygon points="50,4 73,27 50,50 27,27" fill="#DC2626" stroke="#0F172A" stroke-width="2.5"/><polygon points="27,27 50,50 27,73 4,50" fill="#2563EB" stroke="#0F172A" stroke-width="2.5"/><polygon points="73,27 96,50 73,73 50,50" fill="#FACC15" stroke="#0F172A" stroke-width="2.5"/><polygon points="50,50 73,73 50,96 27,73" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/><text x="50" y="34" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="19" fill="#FFFFFF">${nfpa.f}</text><text x="27" y="57" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="19" fill="#FFFFFF">${nfpa.h}</text><text x="73" y="57" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="19" fill="#0F172A">${nfpa.i}</text><text x="50" y="79" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="${sp.length > 2 ? 12 : 15}" fill="#0F172A">${sp}</text></svg>`;
}
