// Offline only. Accept the approved public export, never a private database dump.
import {
  readFileSync,
  existsSync,
  mkdirSync,
  renameSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strict as assert } from "node:assert";
import { combineInventory, days, zeusId } from "../src/lib/charter/fleet.mjs";
import { regionKeys, regions } from "../src/lib/charter/locations.mjs";
import { packPath } from "../src/lib/charter/regional-inventory.mjs";
const date = /^\d{4}-\d\d-\d\d$/;
const positive = (v) => Number.isFinite(v) && v > 0;
const text = (v) => typeof v === "string" && v.trim() && v.length < 280;
const id = (v) => typeof v === "string" && /^\d+$/.test(v);

export function buildPacks({ boats, deals }) {
  assert(
    Array.isArray(boats) && boats.length > 0 && Array.isArray(deals),
    "Missing inventory",
  );
  const packs = new Map(),
    seen = new Set();
  for (const b of boats) {
    const {
      base,
      marina,
      model,
      year,
      cabins,
      berths,
      type,
      id: uid,
      skipper,
      name,
      rates,
      cover,
      checked,
    } = b;
    assert(
      id(base) && id(uid),
      "Unmapped charter base or invalid ID",
    );
    // Unmapped bases stay searchable by country. Never infer their sailing region.
    if(!regions[base])continue;
    const pair = uid + ":" + base;
    assert(!seen.has(pair), "Duplicate yacht at the same base");
    seen.add(pair);
    assert(
      [marina, model, type, name].every(text) &&
        [year, cabins, berths].every(positive) &&
        typeof skipper === "boolean" &&
        date.test(checked),
      "Invalid card",
    );
    assert(
      rates.length === days.length &&
        Array.isArray(rates) &&
        rates.every(
          (x) => x == null || positive(x) || x === "booked" || x === "closed",
        ),
      "Invalid calendar",
    );
    const prefix =
      "https://pub-c14094474319495887321b74b5186100.r2.dev/charter/yachts/" +
      uid +
      "/";
    assert(
      (cover.startsWith(prefix) &&
        /^[a-f0-9]{64}$/.test(cover.slice(prefix.length))) ||
        (uid === zeusId && cover === "/charter/zeus/4.webp"),
      "Unverified cover",
    );
    const region = regions[base],
      key = regionKeys[region];
    if (!packs.has(key))
      packs.set(key, {
        region,
        first: days[0],
        weeks: days.length,
        boats: [],
        deals: [],
      });
    // Explicit projection prevents internal fields from being propagated.
    packs
      .get(key)
      .boats.push({
        base,
        marina,
        model,
        year,
        cabins,
        berths,
        type,
        id: uid,
        skipper,
        name,
        rates,
        cover,
        checked,
      });
  }
  for (const {
    id: uid,
    base,
    start,
    weeks,
    retail,
    rent,
    format,
    checked,
    bookBy,
  } of deals) {
    if (!seen.has(uid + ":" + base)) continue;
    assert(
      id(uid) &&
        id(base) &&
        days.includes(start) &&
        Number.isInteger(weeks) &&
        weeks >= 1 &&
        weeks <= 4 &&
        positive(rent) &&
        positive(retail) &&
        rent < retail &&
        ["bareboat", "skippered", "crewed"].includes(format) &&
        date.test(checked) &&
        (bookBy === null || date.test(bookBy)),
      "Invalid promotion",
    );
    packs
      .get(regionKeys[regions[base]])
      .deals.push({
        id: uid,
        base,
        start,
        weeks,
        retail,
        rent,
        format,
        checked,
        bookBy,
      });
  }
  return packs;
}
export function generate(root) {
  const read = (name) =>
    JSON.parse(readFileSync(join(root, name + ".json"), "utf8"));
  const source = read("fleet/fleet");
  const z = existsSync(join(root, "weeks/13/" + zeusId + ".json"))
    ? read("weeks/13/" + zeusId)
    : null;
  const data = combineInventory(source, z, read("fleet/promotions"));
  if (z)
    assert(
      data.boats.some((b) => b.id === zeusId && b.base === "13"),
      "Invalid Zeus calendar",
    );
  const packs = buildPacks(data);
  const dir = join(root, packPath);
  mkdirSync(dir, { recursive: true });
  let changed = 0,
    bytes = 0;
  for (const [key, pack] of packs) {
    const file = join(dir, key + ".json"),
      content = JSON.stringify(pack);
    bytes += Buffer.byteLength(content);
    if (existsSync(file) && readFileSync(file, "utf8") === content) continue;
    const tmp = file + "." + process.pid + ".tmp";
    try {
      writeFileSync(tmp, content);
      renameSync(tmp, file);
      changed++;
    } finally {
      rmSync(tmp, { force: true });
    }
  }
  // Drop only generator-owned regions absent from a complete, validated export.
  for (const key of Object.values(regionKeys)) {
    const file = join(dir, key + ".json");
    if (!packs.has(key) && existsSync(file)) {
      rmSync(file);
      changed++;
    }
  }
  return { boats: data.boats.length, regions: packs.size, changed, bytes };
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const root = fileURLToPath(new URL("../public/charter/", import.meta.url));
  if (
    process.argv.includes("--if-present") &&
    !existsSync(join(root, "fleet/fleet.json")) &&
    !existsSync(join(root, packPath))
  ) {
    console.log("No public charter snapshot in this checkout");
  } else console.log(generate(root));
}
