import {test} from 'node:test';
import assert from 'node:assert/strict';
import {planCatalogue} from '../scripts/catalogue-routing.mjs';
const first = 'ru/yachts/10717681724605249/index.html';
const more = 'ru/yachts/10717681724605250/index.html';
const third = 'ru/yachts/7621691290000108736/index.html';
const other = 'de/yachts/10717681724605249/index.html';
const rest = Array.from({length:200},(_,i)=>'fr/yachts/'+i+'/index.html');
const files = [first,other,third,more,...rest,'en/yacht-charter/greece/athens/index.html',...Array.from({length:19833},(_,i)=>'static/'+i)];
test('the direct route never shadows a packed page and respects the deployment limit',()=>{
  const plan=planCatalogue(files,20000);
  assert.deepEqual(plan.direct,[first,more]);
  assert.deepEqual(plan.exclude,['/ru/yachts/1*']);
  assert.deepEqual(new Set(plan.packed),new Set([third,other,...rest]));
  for(const path of plan.packed) assert(!plan.exclude.some(p=>('/'+path).startsWith(p.slice(0,-1))));
  assert.equal(files.length-plan.packed.length+64+100,20000);
});
test('larger file allowance eliminates catalogue Functions and R2',()=>{
 const plan=planCatalogue(files,100000);
 assert.deepEqual(plan.direct,[first,other,third,more,...rest]);
 assert.deepEqual(plan.packed,[]);
 assert.deepEqual(plan.exclude,[]);
});
