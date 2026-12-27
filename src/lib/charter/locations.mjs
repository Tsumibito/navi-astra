export const countries = {
  Greece: "Греция",
  Croatia: "Хорватия",
  Italy: "Италия",
  Turkey:"Турция",France:"Франция",Montenegro:"Черногория",
};
const areas = {
  "Афины и Саронический залив":
    "13 1055942990000100000 5312268040000100000 1519864600000100000 2689609200000100000 4611181660000100000 3426109020000100000",
  Лаврион: "18220780000100000 484655120000100000",
  "Ионические острова и побережье":
    "492201260000100000 3129817260000100000 23 1639588120000100000 1392047590000100000 1935994390000100000 194 133 757699090000100000 2491645230000100000 89 395874570000100000 4038352310000100000",
  Додеканес: "15 1106090350000100000 484660910000100000",
  "Спорады и Волос": "21 47",
  "Северная Эгея":
    "185424430000100000 2013517180000100000 2023527280000100000 6320614840000100000",
  Киклады: "22 216",
  "Северная Далмация":
    "251 124 12 3748404040000100000 110 48318570000100000 120",
  "Средняя Далмация": "9 119 7 10 3 53202400000100000",
  "Южная Далмация": "1",
  Истрия: "26380940000100000 1738416180000100000 122 388789160000100000",
  Кварнер: "6 1922830280000100000",
  Тоскана: "127 187",
  Сицилия: "232 125712970000100000 1375181210000100000 97734360000100000",
  Кампания: "1173950860000100000 182 235",
  Сардиния: "216678940000100000 7870545010000100000 210 176",
};
export const regions = Object.fromEntries(
  Object.entries(areas).flatMap(([k, v]) => v.split(" ").map((id) => [id, k])),
);
const cities = {
  Афины: "Athens",
  Корфу: "Corfu",
  Превеза: "Preveza",
  Лефкада: "Lefkada",
  Кос: "Kos",
  Родос: "Rhodes",
  Волос: "Volos",
  Скиатос: "Skiathos",
  Сплит: "Split",
  Дубровник: "Dubrovnik",
  Задар: "Zadar",
  Шибеник: "Šibenik",
  Трогир: "Trogir",
  Пула: "Pula",
  Салерно: "Salerno",
  Палермо: "Sicily / Palermo",
  Кальяри: "Sardinia / Cagliari",
};
const clean = (s) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
export function matchesLocation(b, q) {
  if (!q) return true;
  const exact = Object.keys(cities).find((k) => clean(k) === clean(q));
  if (exact) return b.marina.startsWith(cities[exact]);
  const country = b.marina.split(", ").at(-1);
  const names = [
    b.marina,
    regions[b.base],
    countries[country],
    b.base === "13" ? "Алимос" : "",
    ...Object.keys(cities).filter((key) => b.marina.startsWith(cities[key])),
  ];
  return names.some((x) => x && clean(x).includes(clean(q)));
}
export function destinations(boats) {
  return [
    ...Object.values(countries),
    ...Object.keys(areas),
    ...Object.keys(cities),
  ].filter((s) => boats.some((b) => matchesLocation(b, s)));
}
export function nauticalMiles([x, y], [a, b]) {
  const r = Math.PI / 180;
  return (
    6880.13 *
    Math.asin(
      Math.sqrt(
        Math.sin(((y - b) * r) / 2) ** 2 +
          Math.cos(y * r) * Math.cos(b * r) * Math.sin(((x - a) * r) / 2) ** 2,
      ),
    )
  );
}

export const regionKeys = {
  "Афины и Саронический залив": "saronic-gulf",
  Лаврион: "lavrion",
  "Ионические острова и побережье": "ionian",
  Додеканес: "dodecanese",
  "Спорады и Волос": "sporades",
  "Северная Эгея": "north-aegean",
  Киклады: "cyclades",
  "Северная Далмация": "north-dalmatia",
  "Средняя Далмация": "central-dalmatia",
  "Южная Далмация": "south-dalmatia",
  Истрия: "istria",
  Кварнер: "kvarner",
  Тоскана: "tuscany",
  Сицилия: "sicily",
  Кампания: "campania",
  Сардиния: "sardinia",
};
