import test from 'node:test';
import assert from 'node:assert/strict';
import {locations, locationPath, guideBySlug} from '../src/lib/coast-guides.mjs';
import {locationIntent} from '../src/lib/location-intent.mjs';
import evidence from '../src/data/geography/coast-evidence.json' with {type:'json'};

for (const locale of ['ru','ua','en','fr','de']) test('Coastal guides and search intent · '+locale,()=>{
  const titles = new Set(), descriptions = new Set();
  for (const {place,group} of locations) {
    const path = locationPath(locale,place);
    assert.ok(path.startsWith('/'+locale+'/sailing-regions/') && !/[#?]/.test(path),path);
    if (place.path) {
      assert.equal(path,'/'+locale+'/'+place.path);
      continue;
    }
    assert.equal(guideBySlug.get(place.slug).place,place);
    const c = evidence.contacts[place.id.slice(4)];
    const {title,description,lead,task} = locationIntent(path,place,group.title,Boolean(c?.website || c?.phone || c?.email));
    assert.ok(task && lead && title && description && title!==place.name,path);
    assert.ok(!titles.has(title), title);
    assert.ok(!descriptions.has(description), description);
    titles.add(title);
    descriptions.add(description);
  }
});

test('contact details do not imply visitor berths or known approach depths',()=>{
  const path='/en/sailing-regions/locations/test-marina/';
  const place={name:'Test Marina',kind:'marina',copy:Array(5).fill('Test Marina lies on the east shore.')};
  for(const present of [true,false]){
    const {title,description}=locationIntent(path,place,'East shore',present);
    assert.equal(title.includes('contacts'),present);
    assert.doesNotMatch(title+description,/visitor berths|depths/i);
    assert.match(title,/weather/);
  }
});
