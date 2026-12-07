import { sailingBasins } from './sailing-basins.mjs';
import { destinationCoasts, sailingDestinations } from './sailing-destinations.mjs';
import { sailingBasinPath, sailingCountryPath, worldSailingPath } from '../../lib/world-sailing-paths.mjs';
import { locales, type PilotLocale } from './saronic-guide';
import { geographyPhoto, type GeoPhotoId } from './saronic-photos';
import { sailingCountries } from './western-sailing-countries';
import { worldGuides, worldSailingTitle, type WorldGuideId } from './world-sailing';

const guideCountries: Partial<Record<string, readonly WorldGuideId[]>> = {
  italy: sailingCountries.italy.guides,
  france: sailingCountries.france.guides,
  sweden: ['stockholm-archipelago'],
  seychelles: ['seychelles-inner-islands'],
  thailand: ['phuket-phang-nga'],
  australia: ['whitsundays'],
};

const basinGuides: Partial<Record<string, readonly WorldGuideId[]>> = {
  biscay: ['la-rochelle-charente-islands'],
  'tyrrhenian-sea': ['northern-sardinia', 'southern-corsica', 'gulf-of-naples'],
  baltic: ['stockholm-archipelago'],
  'western-indian-ocean': ['seychelles-inner-islands'],
  andaman: ['phuket-phang-nga'],
  'south-pacific': ['whitsundays'],
};

export const featuredBasins = [
  'mediterranean', 'european-atlantic', 'caribbean', 'indian-ocean', 'pacific-ocean',
  'atlantic-ocean', 'black-sea',
];

export const atlasText = {
  ru: { regions: 'Акватории', countries: 'Страны и территории', guides: 'Путеводители', plan: 'Что учесть при выборе акватории', nearby: 'Смежные акватории', route: 'Яхтенные маршруты' },
  ua: { regions: 'Акваторії', countries: 'Країни й території', guides: 'Путівники', plan: 'Що врахувати, обираючи акваторію', nearby: 'Суміжні акваторії', route: 'Яхтові маршрути' },
  en: { regions: 'Cruising regions', countries: 'Countries and territories', guides: 'Sailing guides', plan: 'Choosing where to sail', nearby: 'Neighbouring waters', route: 'Sailing itineraries' },
};

export function basinEntry(locale: PilotLocale, id: string) {
  const basin = sailingBasins[id];
  const i = locales.indexOf(locale);
  const [lon, lat] = basin.point;
  return { title: basin.name[i], lead: basin.introduction[i], href: sailingBasinPath(locale, id), lon, lat };
}

export function countryEntry(locale: PilotLocale, id: string, basin?: string) {
  const [iso, , point, introduction] = sailingDestinations[id];
  const nameLocale = locale === 'ua' ? 'uk' : locale;
  const title = new Intl.DisplayNames([nameLocale], { type: 'region' }).of(iso) || iso;
  const [lon, lat] = (basin && destinationCoasts[id]?.[basin]) || point;
  return { title, lead: introduction[locales.indexOf(locale)], href: sailingCountryPath(locale, id), lon, lat };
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

export const countryGuides = (locale: PilotLocale, id: string) => guideEntries(locale, guideCountries[id] || []);
export const localBasinGuides = (locale: PilotLocale, id: string) => guideEntries(locale, basinGuides[id] || []);
export const guideCountry = (guideId: WorldGuideId) =>
  Object.keys(guideCountries).find(id => guideCountries[id]?.includes(guideId));

export const neighbouringBasins: Partial<Record<string, readonly string[]>> = {
  'european-atlantic': ['macaronesia', 'mediterranean'],
  mediterranean: ['black-sea', 'european-atlantic'],
  'black-sea': ['eastern-mediterranean'],
  andaman: ['southeast-asia'],
  'southeast-asia': ['andaman'],
};
