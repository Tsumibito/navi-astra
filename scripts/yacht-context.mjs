// Feed only public verified fields into the offline writing queue.
import { readFileSync, readdirSync } from "node:fs";
import { createJiti } from "jiti";
import { regions } from "../src/lib/charter/locations.mjs";
const { nearby } = createJiti(import.meta.url)("../src/lib/charter/nearby.ts");
const staging = process.argv[2];
const dir = staging ? staging + "/" : "public/charter/fleet/";
const read = (f) => JSON.parse(readFileSync(dir + f, "utf8"));
const profiles = staging
  ? read("cards.json")
  : Object.assign(
      {},
      ...readdirSync(dir + "profiles")
        .filter((f) => f.endsWith(".json"))
        .map((f) => read("profiles/" + f)),
    );
const rows = read("fleet.json");
const ports = new Map();
for (const { base } of rows)
  if (!ports.has(base)) {
    const home = nearby(base);
    ports.set(base, {
      region: regions[base],
      name: home?.name,
      lead: home?.lead,
      stops: home?.stops.map((s) => s.name),
      route: home?.route?.name,
    });
  }
const byID = new Map();
for (const { id, base, marina, rates } of rows) {
  if (!byID.has(id)) byID.set(id, []);
  byID.get(id).push({ base, marina, rates });
}
const records = Object.values(profiles).map(
  ({ card: { cover, ...boat }, info }) => ({
    ...boat,
    length: info.length,
    heads: info.heads,
    product: info.product,
    sections: info.sections,
    choices: byID.get(boat.id) || [],
  }),
);
console.log(JSON.stringify({ ports: Object.fromEntries(ports), records }));
