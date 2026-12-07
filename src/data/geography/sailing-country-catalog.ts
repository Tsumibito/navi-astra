import { sailingCountryPath } from '../../lib/sailing-paths.mjs';
import { greeceGuideCards, greeceSailingTitle } from './greece-regions';
import { coverageOrder, plannedSailingRegions } from './mediterranean-coverage';
import { mediterraneanCountries, mediterraneanPath, mediterraneanRegions, type MediterraneanRegion } from './mediterranean-regions';
import greeceMaps from './greece-region-maps.json';
import mediterraneanMaps from './mediterranean-region-maps.json';
import { locales, mapData, type PilotLocale } from './saronic-guide';
import type { GeoPhotoId } from './saronic-photos';
import type { Copy } from './sailing-region-types';

export type SailingCountryId = 'greece' | keyof typeof mediterraneanCountries;
export type SailingDirectoryEntry = { href: string; title: string; photoId: GeoPhotoId; lead?: string };

const countryCopy: Record<SailingCountryId, { title: Copy; summary: Copy; cover: GeoPhotoId }> = {
  greece: {
    title: [greeceSailingTitle.ru, greeceSailingTitle.ua, greeceSailingTitle.en],
    summary: [
      'От Корфу и Лефкады до Киклад и Крита. Сравните, откуда выйти и какой маршрут подойдёт вашему экипажу.',
      'Від Корфу й Лефкади до Кіклад і Криту. Порівняйте, звідки вийти і який маршрут підійде вашому екіпажу.',
      'From Corfu and Lefkada to the Cyclades and Crete. Compare departure bases and find a route for your crew.',
    ],
    cover: 'greece-symi-yahts',
  },
  turkey: {
    title: ['Яхтенные регионы Турции', 'Яхтові регіони Туреччини', 'Sailing regions of Türkiye'],
    summary: [
      'Побережье Измира, Бодрум и Гёкова, Мармарис и Датча, залив Фетхие и бухты Кековы.',
      'Узбережжя Ізміра, Бодрум і Гьокова, Мармарис і Датча, затока Фетхіє та бухти Кекови.',
      'The İzmir coast, Bodrum and Gökova, Marmaris and Datça, Fethiye Bay and the coves of Kekova.',
    ],
    cover: 'med-gemiler',
  },
  croatia: {
    title: ['Яхтенные регионы Хорватии', 'Яхтові регіони Хорватії', 'Sailing regions of Croatia'],
    summary: [
      'От Истрии и Кварнера до Корнатов, Шибеника и островов Средней Далмации.',
      'Від Істрії й Кварнера до Корнатів, Шибеника та островів Середньої Далмації.',
      'From Istria and Kvarner to Kornati, Šibenik and the islands of central Dalmatia.',
    ],
    cover: 'med-trogir-old-town',
  },
  montenegro: {
    title: ['Яхтенные регионы Черногории', 'Яхтові регіони Чорногорії', 'Sailing regions of Montenegro'],
    summary: [
      'Гавани Бока-Которского залива и открытое побережье между Будвой и Баром.',
      'Гавані Бока-Которської затоки й відкрите узбережжя між Будвою і Баром.',
      'Harbours in the Bay of Kotor and the open coast between Budva and Bar.',
    ],
    cover: 'med-kotor',
  },
  albania: {
    title: ['Яхтенные регионы Албании', 'Яхтові регіони Албанії', 'Sailing regions of Albania'],
    summary: [
      'Залив Влёры и полуостров Карабурун, Химара и гавани Ионического побережья.',
      'Затока Вльори й півострів Карабурун, Хімара та гавані Іонічного узбережжя.',
      'Vlorë Bay and the Karaburun Peninsula, Himarë and the harbours of the Ionian coast.',
    ],
    cover: 'med-himare',
  },
};

const countryPins = {
  greece: [23.713, 37.913], turkey: [27.425, 37.034], croatia: [16.427, 43.5],
  montenegro: [18.769, 42.426], albania: [19.481, 40.4514],
} satisfies Record<SailingCountryId, [number, number]>;

export const sailingCountryIds = Object.keys(countryCopy) as SailingCountryId[];

export function sailingCountry(locale: PilotLocale, country: SailingCountryId) {
  const language = locales.indexOf(locale);
  const { title, summary, cover } = countryCopy[country];
  const names = country === 'greece' ? ['Греция', 'Греція', 'Greece'] : mediterraneanCountries[country].name;
  const [lon, lat] = countryPins[country];
  return { lon, lat, name: names[language], href: sailingCountryPath(locale, country), title: title[language], lead: summary[language], photoId: cover };
}

const isGuide = (id: string): id is MediterraneanRegion => Object.hasOwn(mediterraneanRegions, id);

const basePin = ({ points }: typeof greeceMaps.crete) => {
  const { lon, lat } = points.find(pin => pin.kind === 'port') ?? points[0];
  return { lon, lat };
};

export function sailingCountryGuides(locale: PilotLocale, country: SailingCountryId) {
  if (country === 'greece') return greeceGuideCards(locale).map(entry => {
    const [lon, lat] = mapData.locations.alimos;
    const pin = entry.id === 'saronic' ? { lon, lat } : basePin(greeceMaps[entry.id]);
    return { ...entry, ...pin };
  });
  const language = locales.indexOf(locale);
  return [...coverageOrder[country]].filter(isGuide).map(id => {
    const { content, hero } = mediterraneanRegions[id];
    return { href: mediterraneanPath(locale, id), title: content.title[language], lead: content.lead[language], photoId: hero, ...basePin(mediterraneanMaps[id]) };
  });
}

export function sailingCountryPlans(locale: PilotLocale, country: Exclude<SailingCountryId, 'greece'>) {
  const language = locales.indexOf(locale);
  return coverageOrder[country].flatMap(id => {
    const plan = plannedSailingRegions[id];
    if (!plan) return [];
    return [{ title: plan.title[language], summary: plan.summary[language], source: plan.source }];
  });
}
