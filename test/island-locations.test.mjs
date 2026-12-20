import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newGuides, coastCountry, locationPath } from '../src/lib/coast-guides.mjs';
import evidence from '../src/data/geography/coast-evidence.json' with { type:'json' };

const islands = newGuides.filter(({group}) => group.basin==='macaronesia'||group.country==='cuba');
const languages = ['ru','ua','en','fr','de'];
const get = path => readFileSync('dist'+path+'index.html','utf8');
test('island guides return to an existing catalogue card and use local marine time',()=>{
  const parents=new Map();
  for(const {group,place} of islands){
    const c=coastCountry(group);
    const zone=c==='cuba'?'America/Havana':c==='spain'?'Atlantic/Canary':c==='cabo-verde'?'Atlantic/Cape_Verde':group.id==='azores'?'Atlantic/Azores':'Atlantic/Madeira';
    for (const l of languages){
      const path=locationPath(l,place);
      const html=get(path);
      assert.ok(html.includes('data-zone="'+zone+'"'),path);
      assert.ok(!html.includes('TUDES ·'),path);
      const parent=html.match(new RegExp('class="place-nav"[^>]*>[\\s\\S]*?href="([^"]+)#'+place.id+'"'))?.[1];
      assert.ok(parent,path);
      if(!parents.has(parent))parents.set(parent,get(parent));
      assert.ok(parents.get(parent).includes('id="'+place.id+'"'),path);
      assert.ok(parents.get(parent).includes('href="'+path+'"'),path);
    }
  }
});
test('island batch has distinct URLs, five descriptions and a source per place',()=>{
 const batch=islands.filter(({place})=>/^poi-93\d{3}$/.test(place.id));
 assert.ok(batch.length>=118);
 assert.equal(new Set(batch.map(x=>x.place.slug)).size,batch.length);
 for (const {place} of batch){
   assert.equal(place.copy.length,5);
   assert.match(evidence.contacts[place.id.slice(4)].source,/^https?:\/\//);
 }
});
