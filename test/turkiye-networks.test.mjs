import test from 'node:test';
import assert from 'node:assert/strict';
import {marinaNetworkMembers,marinaNetworkMemberPath,marinaNetworkPath,marinaNetworkRoutes,marinaNetworks} from '../src/data/geography/marina-networks.mjs';
import {translatedGeographyPage} from '../src/lib/localized-geography.mjs';
import evidence from '../src/data/geography/coast-evidence.json' with {type:'json'};

test('Turkish operators link to distinct localized marina guides without duplicate domestic country pages',()=>{
  const paths=marinaNetworkRoutes.map(args=>marinaNetworkPath('en',...args));
  assert.equal(new Set(paths).size,paths.length);
  for(const [id,count] of Object.entries({'d-marin':3,setur:12,istmarin:2})){
    const target=marinaNetworkPath('en',id,'turkiye');
    assert.ok(paths.includes(target));
    for(const lang of ['fr','de'])assert.equal(translatedGeographyPage(marinaNetworkPath(lang,id,'turkiye')).source,target);
    const members=marinaNetworkMembers.filter(m=>m.country==='turkiye' && m.operator===id);
    assert.equal(new Set(members.map(m=>m.id)).size,count);
    for(const m of members){
      assert.ok(new URL(evidence.contacts[m.id.slice(4)].website).hostname.endsWith(marinaNetworks[id].domain));
      assert.equal(marinaNetworkMemberPath('ru',m),'/ru/sailing-regions/locations/'+m.place.slug+'/');
    }
  }
});
