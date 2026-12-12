import { geographyText, translatedGeographyPage } from '~/lib/localized-geography.mjs';
import type { PilotLocale } from './saronic-guide';

const copy = {
  ru: { weather: 'Погода', tides: 'Приливы и отливы', tideSources: 'Где проверить приливы', water: 'Уровень воды', time: 'Местное время', station: 'Станция' },
  ua: { weather: 'Погода', tides: 'Припливи й відпливи', tideSources: 'Де перевірити припливи', water: 'Рівень води', time: 'Місцевий час', station: 'Станція' },
  en: { weather: 'Weather', tides: 'Tides', tideSources: 'Where to check tides', water: 'Water levels', time: 'Local time', station: 'Station' },
  fr: { weather: 'Météo', tides: 'Marées', tideSources: 'Où consulter les marées', water: 'Niveau de l’eau', time: 'Heure locale', station: 'Station' },
  de: { weather: 'Wetter', tides: 'Gezeiten', tideSources: 'Wo finde ich Gezeitendaten?', water: 'Wasserstand', time: 'Ortszeit', station: 'Pegelstation' },
};
type Language = keyof typeof copy;
type Heading = Exclude<keyof typeof copy.en, 'time' | 'station'>;
type Location = Record<Language, readonly [weather: string, nearbyTide: string]>;

const pilot: Record<string, Location> = {
  'port-du-plomb': {
    ru: ['в гавани Порт-дю-Плом', 'у Порт-дю-Плома'], ua: ['у гавані Пор-дю-Плон', 'біля Пор-дю-Плона'],
    en: ['at Port du Plomb', 'near Port du Plomb'], fr: ['au port du Plomb', 'près du port du Plomb'],
    de: ['in Port du Plomb', 'bei Port du Plomb'],
  },
  'les-minimes': {
    ru: ['в марине Ле-Миним', 'у Ле-Миним'], ua: ['у марині Ле-Мінім', 'біля Ле-Мінім'],
    en: ['at Les Minimes', 'near Les Minimes'], fr: ['aux Minimes', 'près des Minimes'],
    de: ['in Les Minimes', 'bei Les Minimes'],
  },
  'porto-cristo': {
    ru: ['в Порто-Кристо', 'у Порто-Кристо'], ua: ['у Порто-Крісто', 'біля Порто-Крісто'],
    en: ['at Porto Cristo', 'near Porto Cristo'], fr: ['à Porto Cristo', 'près de Porto Cristo'],
    de: ['in Porto Cristo', 'bei Porto Cristo'],
  },
};

export function marineWidgetCopy(path: string, locale: PilotLocale, name: string | undefined, id?: string) {
  const page = translatedGeographyPage(path);
  const language = page?.locale as 'fr' | 'de' | undefined;
  const edition = language ?? locale;
  const title = language && name ? geographyText(name, language) : name;
  const place = id ? pilot[id]?.[edition] : undefined;
  const labels = copy[edition];

  function heading(kind: Heading, nearby = false) {
    if (!title) return labels[kind];
    const grammar = kind === 'weather' ? place?.[0] : nearby ? place?.[1] : undefined;
    if (grammar) return `${labels[kind]} ${grammar}`;
    if (kind === 'tideSources' && edition === 'en') return `${labels[kind]} for ${title}`;
    if (nearby && edition === 'en') return `${labels[kind]} near ${title}`;
    return `${labels[kind]} · ${title}`;
  }
  function stationLabel(station: string, distance?: number) {
    const number = new Intl.NumberFormat(edition === 'ua' ? 'uk' : edition, { maximumFractionDigits: 0 });
    const suffix = {
      ru: 'км по прямой', ua: 'км по прямій', en: 'km straight-line', fr: 'km à vol d’oiseau', de: 'km Luftlinie',
    }[edition];
    return `${labels.station} ${station}${distance === undefined ? '' : `, ${number.format(distance)} ${suffix}`}`;
  }
  return { heading, time: labels.time, stationLabel };
}
