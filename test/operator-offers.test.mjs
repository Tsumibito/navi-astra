import test from "node:test";
import assert from "node:assert/strict";
import { find, days } from "../src/lib/charter/fleet.mjs";
import { operatorName } from "../src/lib/charter/operator-offers.mjs";
const a={id:"6135105990000105838",base:"13",name:"OYSTER SHELL",year:2013,model:"Sun Odyssey 379",marina:"Athens / Alimos Marina, Greece",rates:days.map(()=>1001),berths:6,cabins:3};
const b={...a,id:"7827061631805249",name:"Oyster Shell",rates:days.map(()=>1031)};
const search=(boats,params={})=>find(boats,[],{start:"2027-04-03",weeks:1,...params},"2026-12-24");
test("group reviewed offers before pagination, keeping each quote intact",()=>{
 const [result,...tail]=search([b,a],{sort:"desc"});
 assert.equal(tail.length,0);
 assert.equal(result.rent,1001);
 assert.deepEqual(result.variants.map(q=>[operatorName(q.b),q.rent]),[["Sightsea Yachting",1001],["ARCHON Yachting",1031]]);
});
test("never combine weeks across operators or revive excluded offers",()=>{
 const gap=(boat,d)=>({...boat,rates:days.map((day,i)=>day===d?null:boat.rates[i])});
 const boats=[gap(a,"2027-04-03"),gap(b,"2027-04-10")];
 assert.equal(search(boats)[0].b.id,b.id);
 assert.equal(search(boats,{weeks:2}).length,0);
 assert.equal(search([a,b],{max:1010})[0].variants,undefined);
});
test("similar names, changed year and other bases remain separate",()=>{
 for (const change of [{id:"999"},{base:"40"},{year:2014},{name:"Other"}])
  assert.equal(search([a,{...b,...change}]).length,2);
});
