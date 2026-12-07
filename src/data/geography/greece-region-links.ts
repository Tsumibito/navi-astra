import { greeceRegions, greeceSailingPath, type GreeceRegionId } from './greece-regions';
import { locales, type PilotLocale } from './saronic-guide';

const nearby = {
  'north-ionian': ['south-ionian'],
  'south-ionian': ['north-ionian'],
  cyclades: ['dodecanese', 'crete'],
  dodecanese: ['cyclades', 'crete'],
  sporades: ['north-aegean'],
  'argolic-gulf': ['cyclades'],
  'north-aegean': ['sporades'],
  crete: ['dodecanese', 'cyclades'],
} satisfies Record<GreeceRegionId, GreeceRegionId[]>;

const fromJournal: Record<string, GreeceRegionId[]> = {
  'yahting-i-pogoda-chto-nuzhno-znat-nachinayuschim': ['cyclades', 'north-aegean', 'south-ionian'],
  'yahting-s-det-mi-kak-podgotovit-sya-k-semeynomu-otpusku-na-yahte': ['north-ionian', 'south-ionian', 'sporades'],
  'kakie-yahtennye-prava-nuzhny-dlya-chartera': ['north-ionian', 'south-ionian', 'dodecanese'],
  'yahtennaya-marina-eto-i-chem-otlichaetsya-port-ot-mariny-dlya-yaht': ['dodecanese', 'crete', 'argolic-gulf'],
};

export const greekLinksTitle = {
  ru: 'Путеводители по Греции',
  ua: 'Путівники Грецією',
  en: 'Sailing guides to Greece',
};

export function greekLinks(locale: PilotLocale, ids: readonly GreeceRegionId[]) {
  const language = locales.indexOf(locale);
  return ids.map(id => ({
    href: greeceSailingPath(locale, id),
    title: greeceRegions[id].title[language],
  }));
}

export const linksFromGreekRegion = (locale: PilotLocale, region: GreeceRegionId) =>
  greekLinks(locale, nearby[region]);

export const linksFromGreekJournal = (locale: PilotLocale, slug: string) =>
  greekLinks(locale, Object.hasOwn(fromJournal, slug) ? fromJournal[slug] : []);
