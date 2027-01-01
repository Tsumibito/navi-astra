import test from 'node:test';
import assert from 'node:assert/strict';
import {convert,units,force,parseNumber,calculate,duration,defaults} from '../src/lib/skipper-tools.mjs';
import {toolsCopy} from '../src/lib/skipper-copy.mjs';
import {siteLocales} from '../src/lib/site-locales.mjs';
test('conversions support decimal commas, signs, all inverse pairs and distinct gallons',()=>{
 for(const [key,factors] of Object.entries(units)){
  for(const [i,n] of convert(key,0,13.07).entries()){
   assert.ok(Math.abs(convert(key,i,n)[0]-13.07)<1e-8,key);
  }
  assert.equal(convert(key,0,13.07).length,Object.keys(factors).length);
 }
 assert.equal(parseNumber('1,5'),1.5);
 for(const s of ['','-','NaN','45x','1.2,3','Infinity'])assert.ok(Number.isNaN(parseNumber(s)));
 assert.equal(convert('volume',1,1)[0],3.785411784);
 assert.equal(convert('volume',2,1)[0],4.54609);
 assert.equal(convert('temperature',1,-40)[0],-40);
 assert.equal(convert('speed',0,-1),null);
 assert.ok(Math.abs(convert('speed',1,36)[2]-10)<1e-8);
 assert.equal(convert('depth',2,1)[0],1.8288);
 assert.deepEqual([0,1,3,4,20,64].map(force),[0,1,1,2,5,12]);
});
test('passage estimates, coordinates, cost and five locales',()=>{
 assert.equal(duration(30,6),'5 h 00 min');
 assert.equal(duration(5,0),null);
 assert.equal(calculate('budget',[1,1,0]),null);
 assert.equal(calculate('budget',[1,1,1.5]),null);
 assert.equal(calculate('fuel',[5,3,2]),'15.00 L · 30.00 €');
 assert.equal(calculate('gps',[91,1]),null);
 assert.match(calculate('gps',[-1.999999999,-1]),/2° 0.000′ S · 1° 0.000′ W/);
 for(const l of siteLocales)for(const k of Object.keys(defaults))assert.ok(toolsCopy(l)[k]);
});
