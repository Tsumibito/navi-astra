// Reviewed commercial alternatives, not a physical hull identifier.
// Never merge catalogue records, dates, fees or bookings across these IDs.
const groups = [
  {
    key: "alimos-oyster-shell",
    base: "13", model: "Sun Odyssey 379", name: "oyster shell", year: 2013,
    operators: {
      "6135105990000105838": "Sightsea Yachting",
      "7827061631805249": "ARCHON Yachting",
    },
  },
];
const index = new Map(groups.flatMap(g => Object.keys(g.operators).map(id => [id, g])));
function group(b) {
  const g = index.get(b.id);
  if (g && b.base === g.base && b.model === g.model && b.year === g.year &&
      b.name?.trim().toLowerCase() === g.name) return g;
}
export const operatorName = b => group(b)?.operators[b.id];
export function sameSelection(a,b) {
  const g = group(a);
  return !!g && g === group(b);
}
export function groupQuotes(rows) {
  const out = [], seen = new Map();
  for (const q of rows) {
    const g = group(q.b);
    if (!g) {out.push(q); continue;}
    const key = [g.key,q.start,q.end,q.format].join("/");
    if (!seen.has(key)) {
      seen.set(key, out.length);
      out.push(q);
      continue;
    }
    const i = seen.get(key), first = out[i];
    const variants = [...(first.variants || [first]), q].sort((a,b)=>a.rent-b.rent);
    out[i] = {...variants[0], variants};
  }
  return out;
}
export const alternatives = id => Object.keys(index.get(id)?.operators ?? {}).filter(other=>other!==id);
