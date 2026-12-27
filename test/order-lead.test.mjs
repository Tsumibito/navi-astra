import test from 'node:test';
import assert from 'node:assert/strict';
import {orderLead,parseContact} from '../src/lib/charter/order-lead.mjs';
import worker from '../workers/lead-intake/src/index.ts';
test("Phone accepts the national number or a pasted international number",()=>{
  assert.equal(parseContact('06 12 34 56 78','FR').number,'+33612345678');
  assert.equal(parseContact('+33 6 12 34 56 78','GR').country,'FR');
  assert.equal(parseContact('0033612345678','GR').number,'+33612345678');
  assert.equal(parseContact('123','GR'),null);
});
for (const hold of [true,false]) test("Standard lead queue, hold="+hold,async()=>{
  const payload=orderLead({
    submissionId:crypto.randomUUID(),url:new URL("https://navi.training/ru/yachts/123/?s=2027-04-10"),
    contact:{firstName:"Test",phone:"+33612345678",email:"test@example.invalid",consent:true},
    f:{guests:4,options:[1],hired:false,start:"2027-04-10",hold},
    quote:{b:{id:"123",base:"13",name:"KAMA",model:"Sun Odyssey 35",year:2003,marina:"Athens"},
      mandatory:{amount:400},services:{amount:50},captain:{amount:0},total:1200,rent:750,retail:1000,end:"2027-04-17"},
    extras:[[true,"Pack"],[false,"SUP"]],deposit:"500 €"
  });
  const queued=[];
  const response=await worker.fetch(new Request("https://forms.navi.training/api/public/leads",{
    method:"POST",headers:{Origin:"https://navi.training","Content-Type":"application/json"},body:JSON.stringify(payload)
  }),{LEAD_QUEUE:{send:async x=>queued.push(x)}});
  assert.equal(response.status,202);
  assert.equal(queued.length,1);
  assert.equal(queued[0].context.booking_action,hold?"hold_48h":"offer");
  assert.match(queued[0].message,/KAMA · 2003/);
  assert.match(queued[0].message,/SUP/);
  assert.equal(queued[0].context.estimated_total,"1200");
});
