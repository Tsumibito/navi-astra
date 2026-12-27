import test from "node:test";
import assert from "node:assert/strict";
import { guestLimit, fitsGuests } from "../src/lib/charter/guest-limit.mjs";
import { orderLead } from "../src/lib/charter/order-lead.mjs";
import { rentalTitle } from "../src/lib/charter/neighbours.mjs";

test("only an additional skipper takes a berth",()=>{
  for (const n of [1,4,8,10,12]) {
    assert.equal(guestLimit(n,true),n-1);
    assert.ok(fitsGuests(n,false,n));
    assert.ok(!fitsGuests(n,true,n));
    assert.equal(fitsGuests(n,true,n-1),n>1);
  }
  for(const n of [0,null,undefined,NaN]) assert.ok(!fitsGuests(n,false,1));
  assert.ok(!fitsGuests(10,true,2.5));
});
test("manual enquiry carries dates and guests without promising price or hold",()=>{
  const payload=orderLead({f:{crew:"hire",guests:9,weeks:2,start:"2027-04-10",hold:true},
    enquiry:{id:"216",model:"Bali 4.1",name:"MEMORIES",year:2020,marina:"Paros port, Greece"},
    end:"2027-04-24",url:new URL("https://navi.training/ru/yachts/216/")});
  assert.equal(payload.context.charter_format,"skippered");
  assert.equal(payload.context.adults,"9");
  assert.equal(payload.context.requested_end,"2027-04-24");
  assert.equal(payload.context.booking_action,"offer");
  assert.ok(!("final_price" in payload.context));
  assert.equal(payload.service,"charter");
});
test("rental headings use the sailing region",()=>{
  assert.equal(rentalTitle({base:"216"}),"Аренда яхты на Кикладах");
  assert.equal(rentalTitle({base:"1106090350000100000"}),"Аренда яхты на островах Додеканеса");
});
