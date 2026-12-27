import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildPacks, generate } from "../scripts/generate-charter-packs.mjs";
import {
  regionalInventory,
  packPath,
} from "../src/lib/charter/regional-inventory.mjs";
import { days, quote } from "../src/lib/charter/fleet.mjs";

const boat = {
  id: "123",
  base: "13",
  name: "Test",
  marina: "Athens / Alimos Marina, Greece",
  year: 2022,
  berths: 8,
  cabins: 4,
  skipper: true,
  type: "Catamaran",
  model: "Test 40",
  checked: "2026-12-10",
  rates: days.map(() => 3000),
  cover:
    "https://pub-c14094474319495887321b74b5186100.r2.dev/charter/yachts/123/" +
    "a".repeat(64),
  privateField: "private",
};
const deal = {
  id: "123",
  base: "13",
  start: days[20],
  weeks: 1,
  rent: 2400,
  retail: 3000,
  format: "bareboat",
  checked: "2026-12-10",
  bookBy: "2027-01-31",
  commission: 123,
};
const data = {
  boats: [
    boat,
    {
      ...boat,
      base: "22",
      marina: "Mykonos, Greece",
      rates: days.map(() => "booked"),
    },
  ],
  deals: [deal],
};
test("One hull can change bases, but the deal belongs to its exact departure", () => {
  const packs = buildPacks(data);
  assert.equal(packs.size, 2);
  assert.equal(packs.get("cyclades").deals.length, 0);
  const { boats, deals } = packs.get("saronic-gulf");
  assert.equal(boats.length, 1);
  assert.ok(!("privateField" in boats[0]) && !("commission" in deals[0]));
  assert.equal(
    quote(boats[0], deal.start, 1, deals, "bareboat", "2027-01-10").rent,
    2400,
  );
  assert.equal(
    quote(boats[0], deal.start, 1, deals, "bareboat", "2027-02-01").rent,
    3000,
  );
  assert.equal(
    quote(boats[0], deal.start, 2, deals, "bareboat", "2027-01-10").rent,
    6000,
  );
});
test("A malformed refresh preserves the last good files; one changed rate updates only one area", (t) => {
  const root = mkdtempSync(join(tmpdir(), "navi-packs-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "fleet"));
  const save = (k, v) =>
    writeFileSync(join(root, "fleet", k + ".json"), JSON.stringify(v));
  save("fleet", data.boats);
  save("promotions", data.deals);
  assert.equal(generate(root).changed, 2);
  assert.equal(generate(root).changed, 0);
  save("promotions", []);
  assert.equal(generate(root).changed, 1);
  const file = join(root, packPath, "saronic-gulf.json");
  const before = readFileSync(file, "utf8");
  for (const bad of [
    { rates: [] },
    { base: "unknown" },
    { cover: "https://example.org/photo" },
  ]) {
    save("fleet", [{ ...boat, ...bad }]);
    assert.throws(() => generate(root));
    assert.equal(readFileSync(file, "utf8"), before);
  }
});
test("Two blocks share one static file; no live fallback on failure", async (t) => {
  const urls = [];
  const pack = buildPacks(data).get("saronic-gulf");
  t.mock.method(globalThis, "fetch", async (path) => {
    urls.push(path);
    return path.endsWith("saronic-gulf.json")
      ? Response.json(pack)
      : new Response("", { status: 404 });
  });
  await Promise.all([
    regionalInventory(pack.region),
    regionalInventory(pack.region),
  ]);
  await assert.rejects(regionalInventory("Киклады"));
  assert.deepEqual(urls, [
    "/charter/" + packPath + "/saronic-gulf.json",
    "/charter/" + packPath + "/cyclades.json",
  ]);
});
