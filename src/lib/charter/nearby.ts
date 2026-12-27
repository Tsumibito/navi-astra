import type { GeoPhotoId } from "../../data/geography/saronic-photos";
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
  "216": "parikia",
  "484660910000100000": "kos-town-port",
  "1106090350000100000": "rhodes-new-marina",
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
  photo?: GeoPhotoId;
  trip?: string;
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
        lead: p.lead[0], photo:p.cover,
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
      lead: p.lead[0], photo:p.cover,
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
    name: names[id], photo:id==="alimos"?"alimos-marina":undefined,
    point: map.locations[id],
    href: hrefFor(id, "ru"),
    lead:
      id === "alimos"
        ? "Из Алимоса удобно выйти к островам Саронического залива. На странице марины есть схема причалов и варианты трансфера из аэропорта Афин."
        : "",
  });
// Paros port and Piso Livadi have different base IDs. Rhodes New Marina is not Mandraki.
import greekMaps from "../../data/geography/greece-region-maps.json";
const parikia = greekMaps.cyclades.points[4];
ports.push({
  id:"parikia", trip:"На первый день можно запланировать короткий переход к Антипаросу и купание в бухте. Для недельного маршрута добавьте Наксос или Сирос и оставьте запас на обратный путь при мельтеми.", photo:"greece-parikia-waterfront", name:"Парикия · остров Парос", point:[parikia.lon, parikia.lat],
  href:"/ru/greece-sailing/cyclades/#stop-4",
  lead:"С парома в Парикии можно пешком дойти до старого города и купить продукты на борт. Чартерные яхты и паромы швартуются у разных причалов. Перед встречей пришлём точку приёмки."
},{
  id:"kos-town-port", name:"Городской порт Коса", photo:"greece-kos-marina",
  point:[greekMaps.dodecanese.points[0].lon,greekMaps.dodecanese.points[0].lat], href:"/ru/greece-sailing/dodecanese/#stop-0",
  lead:"Городская гавань находится у крепости Нератзия. Рядом с набережной можно купить продукты и пообедать перед приёмкой. Уточните причал у оператора — яхтенная марина Коса находится восточнее порта.",
  trip:"Для короткого перехода можно выбрать остров Псеримос. Если есть неделя, рассмотрите маршрут к Калимносу и Леросу с остановками для купания."
},{
  id:"rhodes-new-marina", name:"Новая марина Родоса",
  // https://site.rhodes.gr/tourist-guide/marina/
  point:[28+14/60+26/3600,36+26/60+16/3600],
  href:"https://rhodesmarinas.com/the-marina/",
  lead:"Приёмка проходит в Rhodes New Marina, к югу от старого города. Для такси укажите полное название марины, чтобы не попасть в гавань Мандраки. На неделю отсюда можно спланировать поход к островам Сими и Нисирос."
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
    photo: origin.photo, trip: origin.trip,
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
  dodecanese: "dodecanese-yacht-marinas",
  sporades: "sporades-marinas",
  campania: "gulf-of-naples",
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
  const links: {name:string; href:string}[] = [];
  const regional:Record<string,[string,string][]> = {
    cyclades:[["cyclades","Киклады"]],
    lavrion:[["cyclades","Из Лавриона на Киклады"]],
    dodecanese:[["dodecanese","Додеканес"]],
    sporades:[["sporades","Спорады"]],
    "north-aegean":[["north-aegean","Северная Эгея"]],
    ionian:[["north-ionian","Север Ионического моря"],["south-ionian","Юг Ионического моря"]],
  };
  const group = ({"19":"dodecanese","3272239510000100000":"cyclades","16":"lavrion"} as Record<string,string>)[base] || key;
  for (const [region,name] of regional[group] || []) {
    const href="/ru/greece-sailing/"+region+"/";
    links.push({name:name+" · маршруты",href:href+"#route-choices"});
    if(group!=="ionian") links.push({name:"Ветер и погода по сезонам",href:href+"#seasonal-weather"});
  }
  if (key === "saronic-gulf")
    links.push({ name: "Саронический залив", href: hrefFor("gulf", "ru") });
  if (key === "saronic-gulf" && worldGuideIds.includes("athens-yacht-marinas"))
    links.push({name:"Яхтенные марины Афин",href:worldSailingPath("ru","athens-yacht-marinas")});
  if (id && worldGuideIds.includes(id))
    links.push({ name: key==="campania" ? "Неаполитанский залив" : area+" · марины", href: worldSailingPath("ru", id) });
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
