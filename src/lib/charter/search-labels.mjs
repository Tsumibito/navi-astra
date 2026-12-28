import { countries, regions } from "./locations.mjs";

const countryCodes = {
  Maldives: "MV",
  Mauritius: "MU",
  Madagascar: "MG",
  Panama: "PA",
  "New Zealand": "NZ",
  Ecuador: "EC",
  "United Arab Emirates": "AE",
  Egypt: "EG",
  Italy: "IT",
  Greece: "GR",
  Spain: "ES",
  Croatia: "HR",
  Turkey: "TR",
  "British Virgin Islands": "VG",
  "Cape Verde": "CV",
  Estonia: "EE",
  France: "FR",
  Guadeloupe: "GP",
  Martinique: "MQ",
  Portugal: "PT",
  Belgium: "BE",
  Norway: "NO",
  Malta: "MT",
  "French Polynesia": "PF",
  Seychelles: "SC",
  Slovenia: "SI",
  Grenada: "GD",
  Netherlands: "NL",
  Montenegro: "ME",
  Cuba: "CU",
  "St. Vincent & Grenadines": "VC",
  "Saint Lucia": "LC",
  Belize: "BZ",
  "Antigua and Barbuda": "AG",
  "Saint Martin": "MF",
  Thailand: "TH",
  Bahamas: "BS",
  Brazil: "BR",
  Germany: "DE",
  Sweden: "SE",
  Poland: "PL",
  Tanzania: "TZ",
  Mexico: "MX",
  "United Kingdom": "GB",
  Ireland: "IE",
  Canada: "CA",
  Hungary: "HU",
};
const names = {
  "Афины и Саронический залив": [
    "Athens and the Saronic Gulf",
    "Афіни та Саронічна затока",
    "Athènes et le golfe Saronique",
    "Athen und Saronischer Golf",
  ],
  Лаврион: ["Lavrion", "Лавріон", "Lavrion", "Lavrion"],
  "Ионические острова и побережье": [
    "Ionian Islands and coast",
    "Іонічні острови та узбережжя",
    "Îles et côte ioniennes",
    "Ionische Inseln und Küste",
  ],
  Додеканес: ["Dodecanese", "Додеканес", "Dodécanèse", "Dodekanes"],
  "Спорады и Волос": [
    "Sporades and Volos",
    "Споради та Волос",
    "Sporades et Volos",
    "Sporaden und Volos",
  ],
  "Северная Эгея": [
    "North Aegean",
    "Північ Егейського моря",
    "Égée du Nord",
    "Nördliche Ägäis",
  ],
  Киклады: ["Cyclades", "Кіклади", "Cyclades", "Kykladen"],
  "Северная Далмация": [
    "Northern Dalmatia",
    "Північна Далмація",
    "Dalmatie du Nord",
    "Norddalmatien",
  ],
  "Средняя Далмация": [
    "Central Dalmatia",
    "Центральна Далмація",
    "Dalmatie centrale",
    "Mitteldalmatien",
  ],
  "Южная Далмация": [
    "Southern Dalmatia",
    "Південна Далмація",
    "Dalmatie du Sud",
    "Süddalmatien",
  ],
  Истрия: ["Istria", "Істрія", "Istrie", "Istrien"],
  Кварнер: ["Kvarner", "Кварнер", "Kvarner", "Kvarner"],
  Тоскана: ["Tuscany", "Тоскана", "Toscane", "Toskana"],
  Сицилия: ["Sicily", "Сицилія", "Sicile", "Sizilien"],
  Кампания: ["Campania", "Кампанія", "Campanie", "Kampanien"],
  Сардиния: ["Sardinia", "Сардинія", "Sardaigne", "Sardinien"],
  Афины: ["Athens", "Афіни", "Athènes", "Athen"],
  Алимос: ["Alimos", "Алімос", "Alimos", "Alimos"],
  Корфу: ["Corfu", "Корфу", "Corfou", "Korfu"],
  Превеза: ["Preveza", "Превеза", "Préveza", "Preveza"],
  Лефкада: ["Lefkada", "Лефкада", "Leucade", "Lefkada"],
  Кос: ["Kos", "Кос", "Kos", "Kos"],
  Родос: ["Rhodes", "Родос", "Rhodes", "Rhodos"],
  Волос: ["Volos", "Волос", "Volos", "Volos"],
  Скиатос: ["Skiathos", "Скіатос", "Skiathos", "Skiathos"],
  Сплит: ["Split", "Спліт", "Split", "Split"],
  Дубровник: ["Dubrovnik", "Дубровник", "Dubrovnik", "Dubrovnik"],
  Задар: ["Zadar", "Задар", "Zadar", "Zadar"],
  Шибеник: ["Šibenik", "Шибеник", "Šibenik", "Šibenik"],
  Трогир: ["Trogir", "Трогір", "Trogir", "Trogir"],
  Пула: ["Pula", "Пула", "Pula", "Pula"],
  Салерно: ["Salerno", "Салерно", "Salerne", "Salerno"],
  Палермо: ["Palermo", "Палермо", "Palerme", "Palermo"],
  Кальяри: ["Cagliari", "Кальярі", "Cagliari", "Cagliari"],
};
const localeIndex = { en: 0, ua: 1, fr: 2, de: 3 };
const formatters = new Map();
const english = new Map(
  Object.entries(countries).map(([key, value]) => [value, key]),
);
export const languageTag = (locale) =>
  locale === "ua" ? "uk-UA" : locale === "en" ? "en-GB" : locale;
export function areaLabel(area, locale) {
  const country = english.get(area) || area;
  if (Object.hasOwn(countryCodes, country)) {
    if (!formatters.has(locale))
      formatters.set(
        locale,
        new Intl.DisplayNames(languageTag(locale), { type: "region" }),
      );
    return formatters.get(locale).of(countryCodes[country]);
  }
  if (locale === "ru") return area;
  return Object.hasOwn(names, area) ? names[area][localeIndex[locale]] : area;
}
export function marinaLabel(marina, locale) {
  const parts = marina.split(", ");
  if (parts.length > 1)
    parts[parts.length - 1] = areaLabel(parts.at(-1), locale);
  return parts.join(", ");
}
const normalize = (x) =>
  x.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
export function destinationIndex(boats, locale) {
  const choices = new Map(),
    localized = new Map(),
    aliases = new Map();
  function add(raw, label = areaLabel(raw, locale)) {
    choices.set(label, raw);
    localized.set(normalize(raw), label);
    aliases.set(normalize(label), raw);
  }
  for (const name of new Set(boats.map((b) => b.marina.split(", ").at(-1))))
    add(name);
  for (const area of new Set(boats.map((b) => regions[b.base]).filter(Boolean)))
    add(area);
  for (const [name, translations] of Object.entries(names)) {
    if (!Object.values(regions).includes(name)) {
      add(name);
      localized.set(normalize(translations[0]), areaLabel(name, locale));
    }
  }
  for (const [value, name] of Object.entries(countries))
    localized.set(normalize(name), areaLabel(value, locale));
  return {
    choices: [...choices.keys()].sort((a, b) =>
      a.localeCompare(b, languageTag(locale)),
    ),
    display: (value) => localized.get(normalize(value)) || value,
    resolve: (value) => aliases.get(normalize(value)) || value,
  };
}
