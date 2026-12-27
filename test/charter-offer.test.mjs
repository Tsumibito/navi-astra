import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { proposals } from "../src/lib/charter/preview.js";
import { calculate, emailTransport } from "../scripts/charter-offer.mjs";
const { boats, deals } = JSON.parse(
  readFileSync("dist/charter/packs/v1-2027/saronic-gulf.json"),
);
const crew = [6, 8, 10, 12].map((guests, i) => ({
  id: String(i),
  guests,
  rates: [20000 + i * 5000],
  photos: [],
}));
const f = {
  start: "2027-04-10",
  type: "",
  weeks: 1,
  guests: 6,
  name: "Test",
  email: "test@example.invalid",
  consent: true,
  plan: "Купание и бухты",
};
const tiers = proposals(boats, deals, crew, f);
test("three comparable regional options per tier, with verified dates only", () => {
  assert.deepEqual(
    tiers.map((x) => x.label),
    ["Эконом", "Бизнес", "Эксклюзив"],
  );
  for (const { label, picks } of tiers) {
    const ids = picks.map((x) => x.b?.id || x.id);
    assert.equal(new Set(ids).size, 3);
    const offer = calculate({ ...f, tier: label, ids }, crew);
    if (label === "Эксклюзив") {
      assert(
        offer.rows.every(
          (x) => x.cost.includes("€") && x.fees.includes("ориентир"),
        ),
      );
      continue;
    }
    assert.equal(new Set(picks.map((x) => x.b.type)).size, 1);
    assert.equal(new Set(picks.map((x) => x.b.model)).size, 3);
    assert(
      picks.every(
        (q) =>
          q.start === f.start &&
          q.b.berths >= f.guests &&
          Math.abs(q.rent / picks[0].rent - 1) <= 0.3,
      ),
    );
  }
});
test("no substitution for a changed period, altered boat IDs or lack of consent", () => {
  const data = {
    ...f,
    tier: tiers[1].label,
    ids: tiers[1].picks.map((q) => q.b.id),
  };
  for (const change of [
    { consent: false },
    { guests: 50 },
    { ids: ["1", "2", "3"] },
    { start: "2027-01-09" },
    { weeks: 2 },
  ]) {
    assert.throws(() => calculate({ ...data, ...change }, crew));
  }
});
test("mail adapter sends exactly the supplied attachment to the selected recipient", async (t) => {
  let request;
  t.mock.method(globalThis, "fetch", async (_, options) => {
    request = JSON.parse(options.body);
    return Response.json({ id: "mock" });
  });
  const msg = {
    to: [f.email],
    text: "test",
    subject: "test",
    attachments: [{ filename: "Navi.pdf", content: "JVBERg==" }],
  };
  await emailTransport({ key: "local-test", from: "noreply@example.invalid" })(
    msg,
  );
  assert.deepEqual(request.to, msg.to);
  assert.deepEqual(request.attachments, msg.attachments);
});

import { issue, resolveChoice } from "../scripts/offer-choice.mjs";
import { directPrice } from "../src/lib/charter/direct-price.mjs";
import { crewRate } from "../src/lib/charter/crew-rate.mjs";
test("capabilities isolate different recipients and vessels, expire and reject altered extras", (t) => {
  const tier = tiers[1];
  const data = { ...f, tier: tier.label, ids: tier.picks.map((x) => x.b.id) };
  const offer = calculate(data, crew);
  const one = issue(offer.rows[0], data, offer.dates);
  const two = issue(offer.rows[1], { ...data, name: "Other" }, offer.dates);
  assert.notEqual(one, two);
  assert.equal(resolveChoice(one, "read").title, offer.rows[0].title);
  assert.match(resolveChoice(two, "read").client, /Other/);
  assert.throws(() => resolveChoice(one + "x", "read"));
  assert.throws(() => resolveChoice(one, "quote", [0, 0]));
  assert.throws(() => resolveChoice(one, "quote", [9999]));
  assert.equal(resolveChoice(one, "request", []).done, true);
  assert.equal(resolveChoice(two, "read").done, false);
  const now = Date.now();
  t.mock.method(Date, "now", () => now + 8 * 86400000);
  assert.throws(() => resolveChoice(one, "read"));
});
test("Thalassa uses per-charter charges and limits the discount to the matched product", () => {
  const b = boats.find((b) => b.id === "10544580656201019" && b.base === "13");
  const extras = JSON.parse(
    readFileSync("dist/charter/fleet/profiles/10.json"),
  )[b.id].info.extras;
  const parameters = { ...f, hired: false, options: [], hold: false };
  const price = (p) => directPrice(b, deals, extras, { ...parameters, ...p });
  assert.equal(price({}).total, 3240);
  assert.equal(price({ hold: true }).plan.first, 20);
  assert.equal(price({ options: [2] }).total, 3340);
  assert.equal(price({ hired: true }).captain.unknown, true);
  assert.equal(price({ hired: true }).total, 3750);
  assert.ok(price({weeks:2}).total > price({}).total);
  const gap = {...b, rates:b.rates.map((rate,i)=> i===15 ? null : rate)};
  assert.equal(directPrice(gap, deals, extras, {...parameters, weeks:2}), null);
  assert.equal(price({ options: [0] }), null);
  assert.equal(price({ guests: 12, hired: true }), null);
});
test("crew prices distinguish seasonal estimates from confirmed inventory", () => {
  const y = {
    rates: [24000, 28000],
    seasons: ["С сентября по июнь", "Июль и август"],
  };
  assert.equal(crewRate(y, "2027-04-10", 1).rent, 24000);
  assert.equal(crewRate(y, "2027-07-10", 2).rent, 56000);
  assert.equal(crewRate(y, "2027-06-26", 1).mapped, false);
});

test("economy excludes optional catering and cabin crew from the personalised quote", () => {
  const ids = tiers[0].picks.map(({ b }) => b.id);
  const { rows } = calculate({ ...f, tier: "Эконом", ids }, crew);
  const extras = rows.flatMap(row => row.extras);
  assert(extras.some(x => x.name === "Шкипер"));
  for (const item of extras) {
    assert.doesNotMatch(item.name + " " + item.detail, /повар|хостес|стюар|chef|cook|hostess|steward/i);
  }
});
