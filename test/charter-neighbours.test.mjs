import test from "node:test";
import assert from "node:assert/strict";
import {
  neighbours,
  portIndex,
  searchHref,
} from "../src/lib/charter/neighbours.mjs";
const home = {
  base: "13",
  marina: "Athens / Alimos Marina, Greece",
  id: "a",
  type: "Sailing boat",
  cabins: 5,
  berths: 10,
  cover: "x",
};
const same = { ...home, id: "b" },
  cat = { ...home, id: "c", type: "Catamaran" };
const other = {
  ...home,
  id: "d",
  base: "1055942990000100000",
  marina: "Other, Greece",
};
test("same marina and comparable cabins first, only matching region next", () => {
  const list = [other, cat, home, { ...home, id: "e", base: "1" }, same];
  assert.deepEqual(neighbours(home, list), [same, cat, other]);
  assert.deepEqual(
    neighbours(home, list, (b) => b.id === "d"),
    [other],
  );
});
test("no guessed marina for ambiguous unpriced yachts", () => {
  const index = portIndex([same, other]);
  assert.equal(index(home, []).base, "13");
  assert.deepEqual(
    portIndex([same, { ...other, marina: home.marina }])(home, []).picks,
    [],
  );
});
test("search carries dates, region and group but only pins a marina on request", () => {
  const params = (exact) =>
    new URL(
      searchHref(home, "2027-04-10", 2, 6, exact),
      "https://navi.training",
    ).searchParams;
  assert.deepEqual(Object.fromEntries(params(true)), {
    where: "Афины и Саронический залив",
    weeks: "2",
    start: "2027-04-10",
    guests: "6",
    base: "13",
  });
  assert.equal(params(false).has("base"), false);
});
