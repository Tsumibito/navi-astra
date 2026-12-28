import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { registered, photos, sizes } from "../scripts/media-index.mjs";
import { zeus } from "../src/data/charter/zeus.ts";

test("Zeus photo collection and responsive cover are complete", async () => {
  assert.equal(zeus.photos.length, 16);
  await Promise.all(
    zeus.photos.map((_, i) => access("public/charter/zeus/" + i + ".webp")),
  );
  for (const entry of zeus.preload.srcset.split(", ")) {
    const path = entry.split(" ")[0];
    for (const url of [path, path.replace(".avif", ".webp")]) {
      assert.ok(registered(url), url);
      const key = url.slice("/media/".length);
      assert.match(photos[key], /^[a-f0-9]{64}$/);
      assert.ok(Number.isSafeInteger(sizes[key]) && sizes[key] > 0);
    }
  }
});

test("Russian Zeus profile uses the right hull and requests a quote without a live offer", async () => {
  const html = await readFile(
    (process.env.ZEUS_DIST || "dist") +
      "/ru/yacht-charter/greece/bali-41-zeus/index.html",
    "utf8",
  );
  assert.match(html, /data-zeus/);
  assert.match(html, /name="yacht_id" value="9842421430902509"/);
  assert.match(html, /Кто где спит/);
  assert.match(html, /Выбрать даты/);
  assert.ok(!html.includes("Нет активного предложения"));
  assert.ok(!html.includes('"@type":"Offer"'));
  assert.equal(html.match(/<img[^>]*fetchpriority="high"/g)?.length, 1);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.ok(!html.includes("commission_amount"));
});

import { estimate, readCalendar } from "../src/lib/charter/zeus-quote.mjs";
const rentEUR = {
  "2027-04-03": 3000,
  "2027-04-10": 3000,
  "2027-04-17": 3000,
  "2027-04-24": "booked",
  "2027-05-01": 3700,
  "2027-05-08": 4100,
};
test("Calendar keeps dated snapshots but rejects invalid dates and other yachts or bases", () => {
  const data = {
    checked: "2026-12-12T18:44:00Z",
    yacht: zeus.id,
    base: "13",
    rentEUR,
  };
  const now = Date.parse(data.checked);
  assert.deepEqual(readCalendar(data, zeus.id, "13", now), rentEUR);
  const older = readCalendar(
    { ...data, sheetChecked: "2026-12-11T18:44:00Z" },
    zeus.id,
    "13",
    now,
  );
  assert.equal(older["2027-04-24"], "booked");
  assert.equal(older["2027-04-10"], 3000);
  for (const days of [1, 7, 30])
    assert.deepEqual(
      readCalendar(data, zeus.id, "13", now + days * 86400000),
      rentEUR,
    );
  assert.deepEqual(
    readCalendar({ ...data, checked: "bad" }, zeus.id, "13", now),
    {},
  );
  for (const args of [
    ["other", "13", now],
    [zeus.id, "14", now],
    [zeus.id, "13", now - 1],
  ])
    assert.deepEqual(readCalendar(data, ...args), {});
});
test("Zeus separates a one-off pack, weekly skipper and refundable deposit", () => {
  assert.equal(estimate(rentEUR, "2027-04-03", 1, false, zeus).amount, 3500);
  assert.equal(estimate(rentEUR, "2027-04-03", 1, true, zeus).amount, 5270);
  const two = estimate(rentEUR, "2027-04-03", 2, true, zeus);
  assert.equal(two.returnDate, "2027-04-17");
  assert.equal(two.amount, 10040);
  assert.equal(estimate(rentEUR, "2027-05-01", 2, false, zeus).amount, 8300);
});
test("Never sum a partial or unavailable charter", () => {
  for (const [day, status] of [
    ["2027-04-17", "booked"],
    ["2027-05-22", "unknown"],
    ["2027-09-11", "unknown"],
  ]) {
    const q = estimate(rentEUR, day, 2, true, zeus);
    assert.equal(q.amount, null);
    assert.equal(q.status, status);
  }
});

import { selectedExtras } from "../src/lib/charter/zeus-quote.mjs";
test("Zeus bills weekly, per charter and per unit services separately", () => {
  const counts = [1, 0, 1, 0, 0, 0, 0, 3, 2, 1];
  assert.deepEqual(
    selectedExtras(zeus.extras, counts, 2).map((x) => x.amount),
    [150, 200, 75, 20, 10],
  );
});

import { paymentPlan } from "../src/lib/charter/zeus-quote.mjs";
test("Payment plan uses rent alone and credits a hold only once", () => {
  const trip = {
    today: "2027-02-03",
    start: "2027-04-03",
    rent: 3000,
    terms: zeus.terms,
  };
  assert.deepEqual(paymentPlan(trip), {
    first: 1500,
    advance: 1500,
    balance: 1500,
    due: "2027-02-27",
    afterHold: null,
  });
  assert.equal(paymentPlan({ ...trip, today: "2027-02-04" }).first, 3000);
  assert.equal(
    paymentPlan({ ...trip, today: "2026-12-31", start: "2027-02-28" }).first,
    1500,
  );
  assert.equal(paymentPlan({ ...trip, terms: undefined }).first, null);
  assert.equal(paymentPlan({ ...trip, rent: null }).first, null);
  assert.equal(
    paymentPlan({ ...trip, terms: { advancePercent: 30, balanceDays: 35 } })
      .first,
    900,
  );
  assert.equal(paymentPlan({ ...trip, hold: true }).afterHold, 1480);
  assert.equal(paymentPlan({ ...trip, hold: true }).first, 20);
});

import { saturdays, seasonState } from "../src/lib/charter/season.mjs";
test("Every Saturday belongs to its start year even across month and year boundaries", () => {
  const weeks = saturdays(2027);
  assert.equal(weeks.length, 52);
  assert.equal(weeks[0], "2027-01-02");
  assert.equal(weeks.at(-1), "2027-12-25");
  assert.equal(saturdays(2028).length, 53);
  assert.ok(weeks.every((k) => new Date(k).getUTCDay() === 6));
  assert.equal(seasonState("booked", true), "booked");
  assert.equal(seasonState(3100, true), "free");
  assert.equal(seasonState(3100, false), "past");
  for (const v of [0, null, "under_option", undefined])
    assert.equal(seasonState(v, true), "unknown");
});

test("Closed departures block the entire charter without claiming a reservation", () => {
  const checked = "2026-12-12T18:44:00Z";
  const data = {
    yacht: zeus.id,
    base: "13",
    checked,
    rentEUR: { "2027-10-30": 3800, "2027-11-06": "closed" },
  };
  const now = Date.parse(checked);
  assert.equal(readCalendar(data, zeus.id, "13", now)["2027-11-06"], undefined);
  const grid = readCalendar(
    { ...data, calendarChecked: checked },
    zeus.id,
    "13",
    now,
  );
  const quote = estimate(grid, "2027-10-30", 2, false, { pack: 500 });
  assert.equal(quote.status, "closed");
  assert.equal(quote.amount, null);
});
