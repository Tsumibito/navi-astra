import { atlasHarbourBatches, atlasHarbourRegionsFor } from './atlas-harbour-batches.mjs';
import { biscayCoasts } from './biscay-coasts';
import { greeceRegionIds, greeceRegionLinks, greeceRegions } from './greece-regions';
import { coastalPoints } from './sailing-coastal-areas.mjs';
import { sailingBasins } from './sailing-basins.mjs';
import { destinationCoasts, sailingDestinations } from './sailing-destinations.mjs';
import { sailingBasinPath, sailingCoastPath, sailingCountryPath, worldSailingPath } from '../../lib/world-sailing-paths.mjs';
import { locales, type PilotLocale } from './saronic-guide';
import { regionCopy } from './saronic-region-copy';
import { geographyPhoto, type GeoPhotoId } from './saronic-photos';
import { sailingCountries } from './western-sailing-countries';
import { worldGuides, worldSailingTitle, type WorldGuideId } from './world-sailing';

const spanishMainland = ['costa-brava', 'barcelona-costa-dorada', 'valencia-costa-blanca', 'murcia-eastern-andalusia', 'costa-del-sol'] as const;
const balearics = ['mallorca', 'menorca', 'ibiza-formentera'] as const;
const canaries = ['eastern-canaries', 'central-canaries', 'western-canaries'] as const;

const guideCountries: Partial<Record<string, readonly WorldGuideId[]>> = {
  spain: [...balearics, ...spanishMainland, ...canaries],
  portugal: ['madeira-porto-santo'],
  belgium: ['belgian-coast'],
  netherlands: ['ijsselmeer'],
  gibraltar: ['strait-of-gibraltar'],
  'united-kingdom': ['solent'],
  italy: sailingCountries.italy.guides,
  france: sailingCountries.france.guides,
  sweden: ['stockholm-archipelago'],
  seychelles: ['seychelles-inner-islands'],
  thailand: ['phuket-phang-nga'],
  australia: ['whitsundays'],
};

const basinGuides: Partial<Record<string, readonly WorldGuideId[]>> = {
  'balearic-islands': balearics,
  macaronesia: [...canaries, 'madeira-porto-santo'],
  'western-mediterranean': ['strait-of-gibraltar', ...spanishMainland, 'liguria'],
  'european-atlantic': ['strait-of-gibraltar'],
  'english-channel': ['solent'],
  'north-sea': ['belgian-coast'],
  biscay: ['la-rochelle-charente-islands'],
  'tyrrhenian-sea': ['tuscany', 'lazio', 'northern-sardinia', 'southern-corsica', 'gulf-of-naples', 'amalfi-cilento', 'sicily'],
  'ionian-sea': ['sicily'],
  baltic: ['stockholm-archipelago'],
  'western-indian-ocean': ['seychelles-inner-islands'],
  andaman: ['phuket-phang-nga'],
  'south-pacific': ['whitsundays'],
};

export const featuredBasins = [
  'mediterranean', 'european-atlantic', 'caribbean', 'indian-ocean', 'pacific-ocean',
  'atlantic-ocean', 'black-sea', 'great-lakes',
];

export const atlasText = {
  ru: { regions: 'Акватории', countries: 'Страны и территории', coasts: 'Берега и острова', guides: 'Путеводители', plan: 'Что учесть при выборе акватории', nearby: 'Смежные акватории', route: 'Яхтенные маршруты' },
  ua: { regions: 'Акваторії', countries: 'Країни й території', coasts: 'Береги й острови', guides: 'Путівники', plan: 'Що врахувати, обираючи акваторію', nearby: 'Суміжні акваторії', route: 'Яхтові маршрути' },
  en: { regions: 'Cruising regions', countries: 'Countries and territories', coasts: 'Coasts and islands', guides: 'Sailing guides', plan: 'Choosing where to sail', nearby: 'Neighbouring waters', route: 'Sailing itineraries' },
};

export function basinEntry(locale: PilotLocale, id: string) {
  const basin = sailingBasins[id];
  const i = locales.indexOf(locale);
  const [lon, lat] = basin.point;
  return { title: basin.name[i], lead: basin.introduction[i], href: sailingBasinPath(locale, id), lon, lat, photo: coverPhoto(basin.cover, locale) };
}

export function countryEntry(locale: PilotLocale, id: string, basin?: string) {
  const [iso, , point, introduction, cover] = sailingDestinations[id];
  const nameLocale = locale === 'ua' ? 'uk' : locale;
  const title = new Intl.DisplayNames([nameLocale], { type: 'region' }).of(iso) || iso;
  const [lon, lat] = (basin && destinationCoasts[id]?.[basin]) || point;
  return { title, lead: introduction[locales.indexOf(locale)], href: sailingCountryPath(locale, id), lon, lat, photo: coverPhoto(cover, locale) };
}

export function basinAncestors(locale: PilotLocale, id: string) {
  const parents = [];
  let parent = sailingBasins[id].parent;
  while (parent) {
    parents.unshift(basinEntry(locale, parent));
    parent = sailingBasins[parent].parent;
  }
  return [{ title: worldSailingTitle[locale], href: worldSailingPath(locale) }, ...parents];
}

export function guideEntries(locale: PilotLocale, ids: readonly WorldGuideId[]) {
  const i = locales.indexOf(locale);
  return ids.map(id => {
    const guide = worldGuides[id];
    const [lon, lat] = guide.places[0].point;
    return {
      title: guide.title[i], lead: guide.lead[i], area: guide.country[i],
      href: worldSailingPath(locale, id), photo: geographyPhoto(guide.cover, locale), lon, lat,
    };
  });
}

export const coverPhoto = (id: string | undefined, locale: PilotLocale) =>
  id ? geographyPhoto(id as GeoPhotoId, locale) : undefined;

export const countryGuides = (locale: PilotLocale, id: string) => guideEntries(locale, [...new Set([...(guideCountries[id] ?? []), ...atlasHarbourRegionsFor(id)])]);
export const localBasinGuides = (locale: PilotLocale, id: string) => guideEntries(locale, [...new Set([...(basinGuides[id] ?? []), ...atlasHarbourRegionsFor(undefined, id)])]);
export const guideCountry = (guideId: WorldGuideId) =>
  atlasHarbourBatches[guideId]?.country ?? Object.keys(guideCountries).find(id => guideCountries[id]?.includes(guideId));

export const neighbouringBasins: Partial<Record<string, readonly string[]>> = {
  'european-atlantic': ['macaronesia', 'mediterranean'],
  mediterranean: ['black-sea', 'european-atlantic'],
  'black-sea': ['eastern-mediterranean'],
  andaman: ['southeast-asia'],
  'southeast-asia': ['andaman'],
};

const coastCovers: Partial<Record<string, string>> = {
  'greece/aegean-sea': 'greece-cyclades',
  'greece/ionian-sea': 'greece-corfu-old-town',
  'italy/tyrrhenian-sea': 'maddalena-cala-gavetta',
  'france/french-riviera': 'riviera-villefranche',
  'italy/western-mediterranean': 'liguria-genoa',
  'france/tyrrhenian-sea': 'bonifacio-citadel-harbour',
  'albania/ionian-sea': 'med-saranda',
  'turkiye/aegean-sea': 'med-gokova',
  'turkiye/eastern-mediterranean': 'med-kekova',
  'spain/balearic-islands': 'balearics-mallorca',
  'portugal/macaronesia': 'atlantic-madeira',
  'spain/macaronesia': 'iberia-rubicon',
  'spain/western-mediterranean': 'iberia-palamos',
  'united-kingdom/english-channel': 'channel-dover',
  'norway/northeast-atlantic': 'norwegian-sea-lofoten',
  'sweden/baltic': 'stockholm-vaxholm',
  'united-states/hawaiian-islands': 'islands-sailing-guide-ala-wai-small-boat-harbor',
  'mexico/american-pacific': 'american-pacific-balandra',
  'mexico/gulf-of-mexico': 'mexico-sailing-guide-campeche-historic-centre',
  'mexico/western-caribbean': 'mexico-sailing-guide-punta-sur-isla-mujeres',
  'united-states/north-american-atlantic': 'north-atlantic-chesapeake',
  'egypt/red-sea': 'red-sea-el-gouna',
  'thailand/andaman': 'thailand-phang-nga',
};

const coastNames: Record<string, readonly [string, string, string]> = {
  'italy/western-mediterranean': ['Лигурийское побережье Италии', 'Лігурійське узбережжя Італії', 'Italy’s Ligurian coast'],
  'spain/macaronesia': ['Канарские острова', 'Канарські острови', 'Canary Islands'],
  'portugal/macaronesia': ['Мадейра и Азорские острова', 'Мадейра й Азорські острови', 'Madeira and the Azores'],
  'spain/western-mediterranean': ['Средиземноморское побережье Испании', 'Середземноморське узбережжя Іспанії', 'Spain’s Mediterranean coast'],
};

const coastLeads: Record<string, readonly [string, string, string]> = {
  'italy/western-mediterranean': [
    'Яхтенные гавани Лигурии от Сан-Ремо до Ла-Специи. Где найти гостевой причал, сменить экипаж и выбрать стоянку у Генуи или Портофино.',
    'Яхтові гавані Лігурії від Санремо до Ла-Спеції. Де знайти гостьовий причал, змінити екіпаж і вибрати стоянку поблизу Генуї чи Портофіно.',
    'Explore the Ligurian coast from Sanremo to La Spezia. Compare visitor berths, crew connections and overnight stops near Genoa or Portofino.',
  ],
  'italy/tyrrhenian-sea': [
    'Сравните яхтенные базы Тосканы, Лацио, Сардинии и Неаполитанского залива. Гавани, приёмка яхты и варианты переходов к Эльбе, Маддалене и Прочиде.',
    'Порівняйте яхтові бази Тоскани, Лаціо, Сардинії й Неаполітанської затоки. Гавані, приймання яхти та варіанти переходів до Ельби, Маддалени й Прочиди.',
    'Compare sailing bases in Tuscany, Lazio, Sardinia and the Gulf of Naples, with harbours, yacht handover and possible passages to Elba, La Maddalena and Procida.',
  ],
};

export function destinationInBasin(locale: PilotLocale, country: string, basin: string) {
  const destination = countryEntry(locale, country, basin);
  if (sailingDestinations[country][1].length === 1) return destination;

  const i = locales.indexOf(locale);
  const editorial = basin === 'biscay' ? biscayCoasts[country] : undefined;
  const basinName = sailingBasins[basin].name[i];
  const lead = editorial?.description[i] ?? coastLeads[`${country}/${basin}`]?.[i] ?? coastalPoints[country][basin].map(([name]) => name).join(' · ');
  return {
    ...destination,
    title: editorial?.title[i] ?? coastNames[`${country}/${basin}`]?.[i] ?? `${destination.title} · ${basinName}`,
    lead,
    href: sailingCoastPath(locale, basin, country),
    photo: coverPhoto(editorial?.cover ?? coastCovers[`${country}/${basin}`], locale),
  };
}

export const guideBasin = (guideId: WorldGuideId) =>
  atlasHarbourBatches[guideId]?.basin ?? Object.keys(basinGuides).find(id => basinGuides[id]?.includes(guideId));

export const coastGuides = (locale: PilotLocale, country: string, basin: string) =>
  guideEntries(locale, [...new Set([...(guideCountries[country] ?? []).filter(id => guideBasin(id) === basin || (id === 'sicily' && basin === 'ionian-sea')), ...atlasHarbourRegionsFor(country, basin)])]);

export function greekRegionEntries(locale: PilotLocale) {
  const i = locales.indexOf(locale);
  return greeceRegionLinks(locale).map((link, index) => {
    const id = greeceRegionIds[index - 1];
    return {
      ...link,
      lead: id ? greeceRegions[id].lead[i] : regionCopy[locale].lead,
      photo: geographyPhoto(id ? `greece-${id}` : 'saronic-coast', locale),
    };
  });
}

export function sailingPhotoDeck(locale: PilotLocale) {
  const greek = greekRegionEntries(locale);
  const [laRochelle, sardinia, seychelles, phuket] = guideEntries(locale, [
    'la-rochelle-charente-islands', 'northern-sardinia',
    'seychelles-inner-islands', 'phuket-phang-nga',
  ]);
  return [
    greek[0], countryEntry(locale, 'turkiye'), laRochelle,
    ...guideEntries(locale, ['mallorca']), countryEntry(locale, 'croatia'),
    basinEntry(locale, 'virgin-islands'), sardinia, seychelles, phuket,
    ...guideEntries(locale, ['strait-of-gibraltar', 'ijsselmeer', 'belgian-coast', 'solent', 'southern-corsica', 'gulf-of-naples', 'amalfi-cilento', 'stockholm-archipelago', 'whitsundays']),
    ...greek.slice(1),
    ...Object.keys(sailingBasins).map(id => basinEntry(locale, id)),
    ...Object.keys(sailingDestinations).map(id => countryEntry(locale, id)),
    ...Object.entries(sailingDestinations).flatMap(([id, [, basins]]) =>
      basins.map(basin => destinationInBasin(locale, id, basin))),
  ];
}
