import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { find } from "../src/lib/charter/fleet.mjs";
import { regions } from "../src/lib/charter/locations.mjs";
import {
  areaLabel,
  destinationIndex,
} from "../src/lib/charter/search-labels.mjs";
import { searchCopy } from "../src/lib/charter/search-copy.mjs";

const boats = JSON.parse(
  readFileSync(new URL("../public/charter/fleet/fleet.json", import.meta.url)),
);
const area = "Афины и Саронический залив";
for (const locale of ["en", "ua", "fr", "de"]) {
  test("Charter filters and region links round-trip in " + locale, () => {
    const index = destinationIndex(boats, locale);
    const copy = searchCopy(locale);
    for (const entry of Object.values(copy)) assert.ok(entry);
    for (const b of boats) assert.ok(copy.types[b.type]);
    for (const raw of new Set(
      boats
        .map((b) => b.marina.split(", ").at(-1))
        .concat(Object.values(regions)),
    )) {
      assert.equal(index.resolve(index.display(raw)), raw);
      if (locale !== "ua")
        assert.doesNotMatch(areaLabel(raw, locale), /\p{Script=Cyrillic}/u);
    }
    const selected = index.resolve(index.display(area));
    const sample = boats
      .filter((b) => regions[b.base] === area && b.rates[14] > 0)
      .slice(0, 4);
    assert.ok(sample.length);
    const results = find(
      sample,
      [],
      { where: selected, start: "2027-04-10", weeks: 1 },
      "2026-12-27",
    );
    assert.ok(results.length);
    for (const q of results) {
      assert.equal(regions[q.b.base], area);
      assert.ok(q.rent > 0);
    }
    assert.equal(index.resolve(index.display("Marmaris")), "Marmaris");
  });
}
