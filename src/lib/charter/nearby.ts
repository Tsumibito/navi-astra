import { regionalHarbours } from "../../data/geography/regional-harbours";
import { naplesPorts } from "../../data/geography/naples-ports";
import {
  regionalPlacePath,
  naplesPlacePath,
  elbaWeekPath,
  regionalPlaceIds,
} from "../world-sailing-paths.mjs";
import { hrefFor } from "../../data/geography/saronic-guide";
import map from "../../data/geography/saronic-maps.json";
import { nauticalMiles } from "./locations.mjs";
const bases: Record<string, string> = {
  "13": "alimos",
  "251": "mandalina-marina",
  "492201260000100000": "gouvia-marina",
  "124": "marina-hramina",
  "12": "d-marin-dalmacija",
  "3748404040000100000": "marina-drage",
  "3129817260000100000": "benitses-marina",
  "1": "aci-dubrovnik",
  "9": "aci-split",
  "26380940000100000": "aci-pula",
  "119": "marina-kastela",
  "7": "marina-frapa-rogoznica",
  "21": "skiathos-port",
  "15": "kos-marina",
  "6": "marina-punat",
  "10": "aci-trogir",
  "110": "marina-zadar",
  "194": "lefkas-marina",
  "3": "marina-kremik",
  "48318570000100000": "aci-skradin",
  "122": "marina-veruda",
  "53202400000100000": "rogac-harbour",
  "120": "marina-kornati",
  "89": "preveza-marina",
  "232": "portorosa",
  "1173950860000100000": "marina-d-arechi",
  "187": "scarlino",
  "182": "castellammare-di-stabia",
  "125712970000100000": "palermo-la-cala",
  "235": "procida",
  "1375181210000100000": "capo-d-orlando",
  "97734360000100000": "marsala",
};
type Port = {
  id: string;
  name: string;
  href: string;
  point: number[];
  lead: string;
};
const ports: Port[] = [];
for (const [region, ids] of Object.entries(regionalPlaceIds) as [
  string,
  string[],
][]) {
  for (const id of ids) {
    const p = regionalHarbours[region]?.places[id];
    if (p && p.kind !== "sight" && !p.referenceOnly)
      ports.push({
        id,
        name: p.name[0],
        href: regionalPlacePath("ru", region, id),
        point: p.point,
        lead: p.lead[0],
      });
  }
}
for (const [id, p] of Object.entries(naplesPorts))
  if (p.kind !== "sight" && !p.referenceOnly)
    ports.push({
      id,
      name: p.name[0],
      href: naplesPlacePath("ru", id),
      point: p.point,
      lead: p.lead[0],
    });
const names = {
  alimos: "Марина Алимос",
  aegina: "Эгина",
  poros: "Порос",
  hydra: "Идра",
};
for (const id of Object.keys(names) as (keyof typeof names)[])
  ports.push({
    id,
    name: names[id],
    point: map.locations[id],
    href: hrefFor(id, "ru"),
    lead:
      id === "alimos"
        ? "Из Алимоса удобно выйти к островам Саронического залива. На странице марины есть схема причалов и варианты трансфера из аэропорта Афин."
        : "",
  });
function sailingArea(p: Port) {
  if (p.href.includes("/yacht-charter/greece/")) return "athens-yacht-marinas";
  return p.href.split("/")[3];
}
export function nearby(base: string) {
  const origin = ports.find((p) => p.id === bases[base]);
  if (!origin) return null;
  const stops = ports
    .filter((p) => p !== origin && sailingArea(p) === sailingArea(origin))
    .map((p) => ({
      name: p.name,
      href: p.href,
      nm: nauticalMiles(
        origin.point as [number, number],
        p.point as [number, number],
      ),
    }))
    .filter((p) => p.nm >= 2 && p.nm <= 80)
    .sort((a, b) => a.nm - b.nm);
  const route =
    base === "13"
      ? { name: "Алимос — Эгина — Порос — Идра", href: hrefFor("route", "ru") }
      : base === "187"
        ? { name: "Неделя вокруг Эльбы из Скарлино", href: elbaWeekPath("ru") }
        : null;
  return {
    name: origin.name,
    href: origin.href,
    lead: origin.lead,
    stops: stops.slice(0, 6),
    route,
  };
}
export const guides = Object.fromEntries(
  Object.keys(bases)
    .map((id) => [id, nearby(id)])
    .filter(([, v]) => v),
);

import {
  sailingCountryIds,
  sailingCountryPath,
  worldGuideIds,
  worldSailingPath,
} from "../world-sailing-paths.mjs";
import { regions, regionKeys, countries } from "./locations.mjs";

const guideIds: Record<string, string> = {
  ionian: "ionian-greece-marinas",
  "north-dalmatia": "northern-dalmatia",
  "central-dalmatia": "central-dalmatia",
  "south-dalmatia": "southern-dalmatia",
  istria: "istria-croatia",
  kvarner: "kvarner-croatia",
  tuscany: "tuscany",
  sicily: "sicily",
};
export function sailingGuides(base: string, marina: string) {
  const country = marina.split(", ").at(-1) || "";
  const slug =
    country === "Turkey"
      ? "turkiye"
      : country.toLowerCase().replaceAll(" ", "-");
  const area = regions[base],
    key = regionKeys[area as keyof typeof regionKeys],
    id = guideIds[key];
  const links = [];
  if (key === "saronic-gulf")
    links.push({ name: "Саронический залив", href: hrefFor("gulf", "ru") });
  else if (id && worldGuideIds.includes(id))
    links.push({ name: area, href: worldSailingPath("ru", id) });
  if (slug === "greece" || sailingCountryIds.includes(slug))
    links.push({
      name: countries[country as keyof typeof countries] || country,
      href: sailingCountryPath("ru", slug),
    });
  if (!links.length)
    links.push({
      name: "Атлас яхтенных регионов",
      href: worldSailingPath("ru"),
    });
  return links;
}
