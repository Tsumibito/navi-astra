import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync,readFileSync } from "node:fs";
import {
  quote,
  find,
  days,
  zeusId,
  feesFor,
} from "../src/lib/charter/fleet.mjs";
const read = (k) =>
  JSON.parse(readFileSync("public/charter/" + k + ".json", "utf8"));
const {boats,deals,extras:fixtureExtras}=JSON.parse(readFileSync('test/fixtures/fleet.json','utf8'));
const now = "2026-12-13";
const z = read("weeks/13/" + zeusId);
const zeus = {
  id: z.yacht,
  base: z.base,
  rates: days.map((d) => z.rentEUR[d]),
};
test("every departure has a verified profile and 52 weekly slots",()=>{
 const profiles=new Map();
 for(const file of readdirSync("public/charter/fleet/profiles")){
   for(const [id,{card,info}] of Object.entries(read("fleet/profiles/"+file.slice(0,-5)))){
    assert(!profiles.has(id));
    profiles.set(id,card);
    assert.ok(info.photos.includes(card.cover)&&info.photos.length&&info.faq.length&&info.intro);
    for(const url of info.photos)assert.ok(url.includes("/charter/yachts/"+id+"/"));
   }
 }
 const fleet=read("fleet/fleet");
 assert.ok(profiles.size>=300);
 assert.equal(new Set(fleet.map(b=>b.id+":"+b.base)).size,fleet.length);
 for(const b of fleet){
   assert.equal(b.rates.length,52);
   assert.ok(b.rates.every(x=>x===null||x>0));
   assert.equal(profiles.get(b.id).cover,b.cover);
 }
});
test("booking sheet overrides open grid; consecutive weeks sum their own prices", () => {
  const vita = boats.find((b) => b.id === "17667651006300089"),
    anita = boats.find((b) => b.id === "26754231006300089");
  const rent = (b, start, n) => quote(b, start, n, [], "bareboat", now)?.rent;
  assert.equal(rent(vita, "2027-05-15", 2), 11200);
  assert.ok(rent(anita, "2027-05-22", 1));
  assert.ok(!rent(anita, "2027-05-22", 2));
  assert.ok(!rent(anita, "2027-05-29", 1));
  assert.ok(rent(anita, "2027-06-05", 1));
});
test("discount applies only to exact matching price, service, period and deadline", () => {
  const calc = (offers = deals, n = 1, format = "bareboat") =>
    quote(zeus, "2027-04-03", n, offers, format, now).rent;
  assert.equal(calc() + 500, 3050);
  assert.equal(calc(deals, 2), 6000);
  assert.equal(calc(deals, 1, "skippered"), 3000);
  for (const change of [
    { base: "12" },
    { id: "3" },
    { retail: 2900 },
    { bookBy: "2026-12-10" },
    { rent: 0 },
    { start: "2027-04-10" },
  ])
    assert.equal(calc([{ ...deals[0], ...change }]), 3000);
  assert.equal(calc([...deals, ...deals]), 3000);
});
test("scoped results and promotions respect filters", () => {
  const f = { base: "13", start: "2027-04-03", weeks: 1, type: "Catamaran" };
  const rows = find(boats, deals, f, now);
  assert.ok(
    rows.length && rows.every((x) => x.b.base === "13" && x.b.type === f.type),
  );
  assert.deepEqual(
    find(boats, deals, { ...f, deal: true }, now).map((q) => q.b.name),
    ["Dioni"],
  );
  assert.deepEqual(find(boats, deals, { ...f, start: "2027-04-04" }, now), []);
});
test("Dioni discounted rent, per booking pack, no discount for two-week request", () => {
  const b = boats.find((b) => b.id === "1070767450000102509");
  const extras = fixtureExtras.filter((x) => x[0]);
  assert.deepEqual(feesFor(extras, 2, 6), { amount: 500, unknown: false });
  assert.equal(
    quote(b, "2027-04-03", 1, deals, "bareboat", now).rent +
      feesFor(extras, 1, 2).amount,
    3540,
  );
  assert.equal(quote(b, "2027-04-03", 2, deals, "bareboat", now).rent, 7600);
  assert.equal(quote(b, "2027-04-24", 1, deals, "bareboat", now).rent, 3920);
  assert.deepEqual(
    feesFor([[true, "tax", "", ["per person/night", 133]]], 2, 4),
    { amount: 74.48, unknown: false },
  );
});
import { nauticalMiles, regions } from "../src/lib/charter/locations.mjs";
test("destination, price order and crew restrictions", () => {
  assert.ok(boats.every((b) => regions[b.base]));
  const filter = {
    start: "2027-04-03",
    weeks: 1,
    where: "Афины",
    sort: "desc",
  };
  const matches = find(boats, [], filter, now);
  assert.ok(
    matches.length > 1 &&
      matches.every(
        ({ b }, i) =>
          b.marina.startsWith("Athens") &&
          (!i || matches[i - 1].rent >= matches[i].rent),
      ),
  );
  assert.ok(
    find(boats, [], { ...filter, where: "Шибеник", start: "2027-06-05" }, now)
      .length,
  );
  assert.equal(find(boats, [], { ...filter, format: "crewed" }, now).length, 0);
  assert.ok(
    find(boats, [], { ...filter, format: "skippered" }, now).every(
      ({ b }) => b.skipper,
    ),
  );
  assert.equal(
    Math.round(nauticalMiles([23.69997, 37.91401], [23.4266, 37.7466])),
    16,
  );
});

test("every advertised price matches the published week and no gap can be quoted", () => {
  const rows = read("fleet/fleet");
  const byBase = new Map([...rows, zeus].map(b => [b.id + ":" + b.base, b]));
  const offers = read("fleet/promotions");
  for (const d of offers) {
    const b = byBase.get(d.id + ":" + d.base);
    assert.ok(b);
    assert.equal(b.rates[days.indexOf(d.start)], d.retail);
    assert.ok(d.rent > 0 && d.rent < d.retail);
    assert.equal(d.weeks, 1);
  }
  for (const b of byBase.values()) {
    for (let i=0; i<days.length; i++) {
      if (b.rates[i]) continue;
      assert.equal(quote(b, days[i], 1, offers, "bareboat", now), null);
      if (i) assert.equal(quote(b, days[i-1], 2, offers, "bareboat", now), null);
    }
  }
});
