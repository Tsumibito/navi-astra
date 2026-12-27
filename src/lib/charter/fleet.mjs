import { groupQuotes } from "./operator-offers.mjs";
import { matchesLocation } from "./locations.mjs";
import { plusWeeks, readCalendar } from "./zeus-quote.mjs";
import { saturdays } from "./season.mjs";
export const days = saturdays(2027);
export const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Athens" });
export const euro = (n) => n.toLocaleString("ru-RU") + " €";
export const short = (d) =>
  new Date(d + "T12:00Z").toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
export const zeusId = "9842421430902509";
export async function json(path) {
  const r = await fetch("/charter/" + path + ".json", { cache: "no-cache" });
  if (!r.ok) throw Error(path);
  return r.json();
}
export const promotions = () =>
  json("fleet/promotions")
    .then((x) => (Array.isArray(x) ? x : []))
    .catch(() => []);
export async function inventory() {
  const [boats, z, deals] = await Promise.all([
    json("fleet/fleet"),
    json("weeks/13/" + zeusId).catch(() => null),
    promotions(),
  ]);
  return combineInventory(boats, z, deals);
}
export function combineInventory(source, z, deals) {
  const boats = source.slice();
  const calendar = readCalendar(z, zeusId, "13");
  if (
    Object.keys(calendar).length &&
    !boats.some((b) => b.id === zeusId && b.base === "13")
  )
    boats.push({
      id: zeusId,
      base: "13",
      marina: "Athens / Alimos Marina, Greece",
      model: "Bali 4.1",
      name: "Zeus",
      skipper: true,
      year: 2020,
      berths: 10,
      cabins: 4,
      type: "Catamaran",
      cover: "/charter/zeus/4.webp",
      checked: z.checked.slice(0, 10),
      rates: days.map((d) => calendar[d]),
    });
  return { boats, deals };
}
// A retail quote applies to the exact stay only. No stacking or extrapolation.
const byWeek = new WeakMap();
function applicable(deals,id,base,start){
 if(!byWeek.has(deals)){
   const grouped = new Map();
   for(const d of deals){
     const key=d.id+":"+d.base+":"+d.start;
     if(!grouped.has(key))grouped.set(key,[]);
     grouped.get(key).push(d);
   }
   byWeek.set(deals,grouped);
 }
 return byWeek.get(deals).get(id+":"+base+":"+start)??[];
}
export function discount(
  deals,
  id,
  base,
  start,
  weeks,
  retail,
  format,
  now = today(),
) {
  const offers = applicable(deals,id,base,start).filter(
    (d) =>
      d.id === id &&
      d.base === base &&
      d.start === start &&
      d.weeks === weeks &&
      d.format === format &&
      d.retail === retail &&
      Number.isFinite(d.rent) &&
      d.rent > 0 &&
      d.rent < retail &&
      /^\d{4}-\d\d-\d\d$/.test(d.checked) &&
      d.checked <= now &&
      start > now &&
      (d.bookBy === null ||
        (/^\d{4}-\d\d-\d\d$/.test(d.bookBy) && now <= d.bookBy)),
  );
  return offers.length === 1 ? offers[0] : null;
}
export function quote(
  b,
  start,
  weeks,
  deals,
  format = "bareboat",
  now = today(),
) {
  const i = days.indexOf(start);
  if (
    i < 0 ||
    !Number.isInteger(weeks) ||
    weeks < 1 ||
    weeks > 4 ||
    Date.parse(start) - Date.parse(now) < 604800000
  )
    return null;
  const rates = b.rates.slice(i, i + weeks);
  if (
    rates.length !== weeks ||
    !rates.every((x) => Number.isFinite(x) && x > 0)
  )
    return null;
  const retail = rates.reduce((a, x) => a + x, 0);
  const deal = discount(deals, b.id, b.base, start, weeks, retail, format, now);
  return {
    b,
    start,
    end: plusWeeks(start, weeks),
    retail,
    deal,
    rent: deal?.rent ?? retail,
    format,
  };
}
export function find(boats, deals, f, now = today()) {
  const results = [];
  for (const b of boats) {
    if (
      !matchesLocation(b, f.where) ||
      (f.format === "crewed" && !b.crewed) ||
      (f.format === "skippered" && !b.skipper) ||
      (f.format === "bareboat" && b.crewed) ||
      (f.base && b.base !== f.base) ||
      (f.city && !b.marina.startsWith(f.city + " / ")) ||
      (f.country && !b.marina.endsWith(", " + f.country)) ||
      (f.type && b.type !== f.type) ||
      b.berths < Number(f.guests || 1) + Number(f.format === "skippered") ||
      b.cabins < Number(f.cabins || 0) ||
      ![b.name, b.model, b.marina]
        .join(" ")
        .toLowerCase()
        .includes((f.q || "").trim().toLowerCase())
    )
      continue;
    const q = quote(
      b,
      f.start,
      Number(f.weeks),
      deals,
      f.format || (b.crewed ? "crewed" : "bareboat"),
      now,
    );
    if (q && (!f.deal || q.deal) && (!Number(f.max) || q.rent <= Number(f.max)))
      results.push(q);
  }
  return groupQuotes(results).sort(
    (a, b) =>
      Number(!!b.deal) - Number(!!a.deal) ||
      (f.sort === "desc" ? b.rent - a.rent : a.rent - b.rent),
  );
}

// Resolve only known tariffs. All sums are accumulated in euro cents.
export function feesFor(items, weeks, guests) {
  const factors = {
    "per booking": 1,
    "per week": weeks,
    "per week started": weeks,
    "per day": 7 * weeks,
    "per night": 7 * weeks,
    "per person": guests,
    "per person/week": guests * weeks,
    "per person/night": guests * weeks * 7,
    "per person/day": guests * weeks * 7,
  };
  let cents = 0,
    unknown = false;
  for (const item of items) {
    const [unit, amount] = item[3] || [];
    if (!Number.isInteger(amount) || !Object.hasOwn(factors, unit)) {
      unknown = true;
      continue;
    }
    cents += amount * factors[unit];
  }
  return { amount: cents / 100, unknown };
}
