import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newGuides } from '../src/lib/coast-guides.mjs';
import batches from '../src/data/geography/atlas-harbour-batches.json' with {type:'json'};
import context from '../src/data/geography/place-context.json' with {type:'json'};
import evidence from '../src/data/geography/coast-evidence.json' with {type:'json'};

test('coastal descriptions are unique in each language and retain a specific local fact',()=>{
  const seen=new Set();
  for(const {place} of newGuides){
    place.copy.forEach((text,i)=>{
      const key=i+':'+text.normalize('NFC').replace(/\s+/gu,' ').trim().toLowerCase();
      assert.ok(!seen.has(key),place.slug+' duplicate in language '+i);
      seen.add(key);
      assert.doesNotMatch(text,/Для сравнения приливов поблизости есть пункт прогноза|The nearby NOAA prediction point is|Время и высота воды у причала могут отличаться|На карті поблизу є пункт прогнозу NOAA/u,place.slug);
      const lead=text.split(/[.!?]\s/u)[0].toLowerCase();
      const title=place.name.toLowerCase();
      if(lead.startsWith(title+' находится в районе ')){
        const area=lead.slice((title+' находится в районе ').length);
        assert.ok(area.length>=3&&!title.includes(area),place.slug+' repeats its name as the entire lead');
      }
    });
  }
  for(const {ports} of Object.values(batches))for(const [id,p] of Object.entries(ports)){
    assert.doesNotMatch(p.lead[2],/is a recreational boating stop .*The Finistère port register lists/,id);
  }
});

test('place evidence matches its page and separates station averages from sailing distances',()=>{
  const all=new Map(newGuides.map(({place})=>[place.slug,place]));
  for(const [slug,info] of Object.entries(context)){
    const p=all.get(slug);
    assert.ok(p,slug);
    assert.ok(info.source || info.gnis,slug);
    if(info.source)assert.equal(new URL(info.source).protocol,'https:');
    if(info.range){
      const r=info.range;
      assert.equal(r.id,evidence.contacts[p.id.slice(4)].noaa,slug);
      assert.ok(r.m>0&&r.m<10&&r.km>=0&&r.km<=12.1,slug);
      assert.match(r.epoch,/^\d{4}-\d{4}$/);
    }
    if(info.heritage)assert.ok(info.heritage.km>0&&info.heritage.km<=5);
    for(const a of info.airports??[]){
      assert.match(a.code,/^[A-Z]{3}$/);
      assert.ok(a.km>0&&a.km<=110,slug);
    }
  }
});

test('published local context is visible in all five versions',()=>{
  for(const lang of ['ru','ua','en','fr','de']){
    for(const slug of ['fan-pier-marina','back-cove-marina','marina-badalona','anse-georgette','hoarafushi-harbour-haa-alif']){
      const page=readFileSync('dist/'+lang+'/sailing-regions/locations/'+slug+'/index.html','utf8');
      const info=context[slug];
      assert.ok(page.includes('id="location-overview"'));
      if(info.range)assert.ok(page.includes('datums.html?id='+info.range.id),slug);
      if(info.source)assert.ok(page.includes(new URL(info.source).hostname),slug);
      for(const a of info.airports??[])assert.ok(page.includes('/airports/'+a.id+'/'),slug);
      assert.doesNotMatch(page,/The nearby NOAA prediction point is|Для сравнения приливов поблизости/);
    }
  }
});
