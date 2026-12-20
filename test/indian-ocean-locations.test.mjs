import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newGuides, coastCountry, locationPath } from '../src/lib/coast-guides.mjs';
import evidence from '../src/data/geography/coast-evidence.json' with { type:'json' };

for (const country of ['maldives','seychelles']) {
  test(country+' charts link each guide to its island or atoll and use the correct hemisphere',()=>{
    const guides=newGuides.filter(({group})=>coastCountry(group)===country);
    assert.ok(guides.length>=60);
    assert.ok(new Set(guides.map(({group})=>group.title)).size>=20);
    const zone=country==='seychelles'?'Indian/Mahe':'Indian/Maldives';
    for (const locale of ['ru','ua','en','fr','de']) {
      const index=readFileSync('dist/'+locale+'/sailing-regions/countries/'+country+'/index.html','utf8');
      for (const {place,group} of guides) {
        const path=locationPath(locale,place);
        assert.ok(index.includes('href="'+path+'"'),path);
        assert.ok(index.includes('id="area-'+group.id+'"'),path);
        const html=readFileSync('dist'+path+'index.html','utf8');
        assert.ok(html.includes('data-zone="'+zone+'"'),path);
        assert.ok(html.includes(Math.abs(place.lat).toFixed(5)+'° '+(place.lat<0?'S':'N')),path);
        assert.ok(!html.includes('TUDES ·'),path);
        assert.match(evidence.contacts[place.id.slice(4)].source,/^https?:\/\//);
      }
    }
  });
}
