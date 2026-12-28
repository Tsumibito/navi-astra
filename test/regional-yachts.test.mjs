import test from 'node:test';
import assert from 'node:assert/strict';
import {scopeFor,packs,preview} from '../src/lib/charter/widget-data.mjs';
import {matchesLocation} from '../src/lib/charter/locations.mjs';
import {widgetCopy} from '../src/lib/charter/widget-copy.mjs';

test('Local offers never borrow a foreign port or a price from a different week',()=>{
  assert.equal(scopeFor('turkiye','marmara','marmaris-yacht-marina').where,'Marmaris');
  assert.equal(scopeFor('croatia','central-dalmatia').where,'Средняя Далмация');
  assert.equal(scopeFor('greece','cyclades').where,'Киклады');
  assert.equal(scopeFor('albania','unknown'),undefined);
  for(const scope of packs.values()){
    const keys=new Set(scope.boats.map(b=>b.id+':'+b.base));
    for(const boat of scope.boats)assert(matchesLocation(boat,scope.where));
    for(const d of scope.deals)assert(keys.has(d.id+':'+d.base));
    const {date,picks}=preview(scope);
    assert(picks.length<=6);
    for(const q of picks)assert(q.start===date&&q.rent>0&&q.rent<=q.retail);
  }
});
test('Every offer block has three localized price tiers and a localized contact action',()=>{
  for(const locale of ['ru','ua','en','fr','de']){
    const t=widgetCopy(locale);
    assert.equal(t.tier.length,3);
    for(const v of Object.values(t))assert(v?.length);
  }
});
