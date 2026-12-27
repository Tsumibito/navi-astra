import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  shortlist,
  priceTiers,
  premiumFor,
} from "../src/lib/charter/preview.js";
import { regions } from "../src/lib/charter/locations.mjs";
const boats = JSON.parse(
  readFileSync("public/charter/fleet/fleet.json", "utf8"),
);
const filters = { start: "2027-04-10", weeks: 1, format: "bareboat" };
test("Aegina suggests distinct regional boats for the requested week", () => {
  const { rows } = shortlist([...boats, ...boats], [], filters);
  assert.equal(new Set(rows.map((q) => q.b.id)).size, 6);
  for (const q of rows) {
    assert.equal(regions[q.b.base], "Афины и Саронический залив");
    assert.equal(q.start, filters.start);
    assert.ok(!q.b.crewed);
  }
});
test("No fallback to unsuitable boats for large groups", () => {
  assert.equal(shortlist(boats, [], { ...filters, guests: 200 }).count, 0);
});
test("Tiers use distinct quoted rents across the entire selection", () => {
  const offers = [3040, 2550, 1540, 5000, 3040, 1900, 0].map((rent) => ({
    rent,
  }));
  assert.deepEqual(
    priceTiers(offers).map(({ label, item }) => [label, item.rent]),
    [
      ["Эконом", 1540],
      ["Бизнес", 2550],
    ],
  );
  assert.equal(priceTiers([]).length, 0);
  assert.equal(priceTiers([{ rent: 120 }, { rent: 120 }]).length, 1);
  assert.equal(priceTiers([{ rent: 20 }, { rent: 10 }]).length, 2);
});

test("Premium comes from the crewed fleet and respects group size", () => {
  const crew = [
    { guests: 10, rent: 28000 },
    { guests: 6, rent: 24000 },
  ];
  assert.equal(premiumFor(crew, 6), crew[1]);
  assert.equal(premiumFor(crew, 7), crew[0]);
  assert.equal(premiumFor(crew, 11), undefined);
  assert.deepEqual(
    priceTiers([{ rent: 120 }, { rent: 121 }, { rent: 250 }]).map(
      (q) => q.item.rent,
    ),
    [120, 250],
  );
});
