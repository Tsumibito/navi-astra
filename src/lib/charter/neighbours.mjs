import { countries, regions } from "./locations.mjs";
import { sameSelection } from "./operator-offers.mjs";
import { zeusId } from "./fleet.mjs";

export const areaOf = (b) =>
  regions[b.base] ||
  countries[b.marina.split(", ").at(-1)] ||
  b.marina.split(", ").at(-1);
export function searchHref(b, day = "", weeks = 1, guests = 0, exact = false) {
  const params = new URLSearchParams({
    where: areaOf(b),
    weeks: String(weeks),
  });
  if (day) params.set("start", day);
  if (guests) params.set("guests", String(guests));
  if (exact && b.base) params.set("base", b.base);
  return "/ru/yacht-search/?" + params;
}

// Never infer geographic proximity from a shared country or a partial port name.
export function neighbours(current, pool, available = () => true) {
  const score = (b) =>
    (b.base === current.base ? 0 : 1000) +
    (b.type === current.type ? 0 : 100) +
    10 * Math.abs(current.cabins - b.cabins) +
    Math.abs(current.berths - b.berths);
  const candidates = pool
    .filter(
      (b) =>
        b.id !== current.id &&
        b.id !== zeusId &&
        b.cover &&
        (b.base === current.base ||
          (regions[current.base] &&
            regions[b.base] === regions[current.base])) &&
        !sameSelection(current, b),
    )
    .sort((a, b) => score(a) - score(b));
  const result = [];
  for (const b of candidates) {
    if (
      result.some((other) => other.id === b.id || sameSelection(other, b)) ||
      !available(b)
    )
      continue;
    result.push(b);
    if (result.length === 3) break;
  }
  return result;
}

export function portIndex(boats) {
  const byPort = new Map(),
    byBase = new Map(),
    byArea = new Map();
  for (const b of boats) {
    if (!byPort.has(b.marina)) byPort.set(b.marina, new Set());
    byPort.get(b.marina).add(b.base);
    for (const [map, key] of [
      [byBase, b.base],
      [byArea, regions[b.base]],
    ]) {
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(b);
    }
  }
  return (card, departures) => {
    const ports = byPort.get(card.marina);
    const base =
      departures.find((d) => d.marina === card.marina)?.base ??
      (ports?.size === 1 ? [...ports][0] : departures[0]?.base);
    const pool = byArea.get(regions[base]) || byBase.get(base) || [];
    return { base, picks: neighbours({ ...card, base }, pool) };
  };
}

const destinations = {
  "Афины и Саронический залив":"в Афинах и Сароническом заливе",
  "Лаврион":"в Лаврионе",
  "Ионические острова и побережье":"на Ионических островах и побережье",
  "Додеканес":"на островах Додеканеса",
  "Спорады и Волос":"на Спорадах и в Волосе",
  "Северная Эгея":"на севере Эгейского моря",
  "Киклады":"на Кикладах",
  "Северная Далмация":"в Северной Далмации",
  "Средняя Далмация":"в Средней Далмации",
  "Южная Далмация":"в Южной Далмации",
  "Истрия":"в Истрии", "Кварнер":"в Кварнере", "Тоскана":"в Тоскане",
  "Кампания":"в Кампании", "Сицилия":"на Сицилии", "Сардиния":"на Сардинии",
  "Греция":"в Греции", "Италия":"в Италии", "Хорватия":"в Хорватии",
  "Франция":"во Франции", "Турция":"в Турции", "Черногория":"в Черногории"
};
export function rentalTitle(boat) {
  const place = destinations[areaOf(boat)];
  return place ? "Аренда яхты " + place : "Другие яхты в регионе";
}
