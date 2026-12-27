import test from "node:test";
import assert from "node:assert/strict";
import { fleetPage } from "../src/lib/charter/fleet-pages.mjs";

test("Regional preview and complete filtered search have distinct limits", () => {
  const rows = Array.from({length: 80}, (_,id)=>({id,deal:id<40}));
  for (const [full, deals, regular] of [[false,3,3],[true,16,34]]) {
    const page = fleetPage(rows,1,full);
    assert.deepEqual([page.deals.length,page.regular.length],[deals,regular]);
  }
});

test("Every offer appears once and in order within its group", () => {
  for (const limit of [50,100,200]) for (const n of [0,1,limit-1,limit,limit+1,2*limit+1]) {
    for (let d=0; d<=n; d++) {
      const rows=Array.from({length:n},(_,id)=>({id,deal:id<d}));
      const pages=fleetPage(rows,999,true,limit).page;
      assert.equal(pages, Math.max(1,Math.ceil(n/limit)));
      assert.equal(fleetPage(rows,NaN,true).page,1);
      const all=Array.from({length:pages},(_,i)=>fleetPage(rows,i+1,true,limit));
      assert.deepEqual(all.flatMap(x=>x.deals).concat(all.flatMap(x=>x.regular)),rows);
      assert.ok(all.every(x=>x.deals.length+x.regular.length<=limit));
    }
  }
});
