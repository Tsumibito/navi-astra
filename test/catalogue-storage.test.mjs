import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildPacks} from '../scripts/catalogue-packs.mjs';
import {serveCatalogue, partition, indexPath, packKey} from '../src/lib/catalogue-storage.mjs';

const path = '/ru/sailing-regions/locations/test-marina/';
const boat = '/en/yacht-charter/greece/boat-one/';
const paths=[path,boat,...Array.from({length:180},(_,i)=>'/de/sailing-regions/locations/place-'+i+'/')];
const files=paths.map(p=>p.slice(1)+'index.html').concat(['ru/index.html','en/yacht-charter/greece/athens/index.html']);
const make = version=>buildPacks(files,async f=>Buffer.from('<html>Яхта '+version+f+'</html>'));
const bucket = new Map();
function handler(packs) {
  for(const p of packs.values())bucket.set(packKey(p.index.digest),p.body);
  return (route,method='GET',host='navi.training')=>serveCatalogue({
    request:new Request('https://'+host+route,{method}),
    next:()=>new Response('static',{status:404}),
    env:{
      ASSETS:{fetch:async url=>{
        const part=partition(route.split('?')[0].replace(/\/?$/,'/'));
        assert.equal(url.pathname,indexPath(part));
        return Response.json(packs.get(part)?.index??{entries:{}});
      }},
      GEOGRAPHY_MEDIA:{get:async(key,{range:{offset,length}})=>{
        const bytes=bucket.get(key);
        return bytes && new Response(bytes.subarray(offset,offset+length));
      }},
    }
  });
}
test('catalogue versioning keeps old HTML available after publishing new packs',async()=>{
  const packs=await make('one');
  const old=handler(packs), current=handler(await make('two'));
  assert.equal([...packs.values()].flatMap(p=>p.rows).length,paths.length);
  for (const p of paths) {
    const response=await current(p+'?utm_source=trial');
    assert.equal(response.status,200);
    assert.equal(await response.text(),'<html>Яхта two'+p.slice(1)+'index.html</html>');
  }
  assert.match(await (await old(path)).text(),/one/);
  assert.equal((await current(boat,'HEAD')).body,null);
  assert.equal((await current(path,'GET','preview.navi-training.pages.dev')).headers.get('X-Robots-Tag'),'noindex');
  assert.equal((await current(path.slice(0,-1)+'?q=1')).headers.get('Location'),'https://navi.training'+path+'?q=1');
  assert.equal((await current(path+'unknown/')).status,404);
  assert.equal((await current(path,'POST')).status,404);
  bucket.clear();
  assert.equal((await current(path)).status,503);
});

test('new fleet detail IDs stay exact, preserve noindex and coexist with pilot routes',async()=>{
  const ids = ['2005087300000103587','2005087300000103588'];
  const routes = ids.map(id=>'/ru/yachts/'+id+'/');
  const files = [...routes,'/ru/yachts/','/ru/yachts/athens/','/ru/yachts/123/offer/'].map(path=>path.slice(1)+'index.html');
  const packs = await buildPacks(files, async file=>Buffer.from('<html><meta name="robots" content="noindex">'+file+'</html>'));
  const serve=handler(packs);
  assert.equal([...packs.values()].flatMap(p=>p.rows).length,2);
  for (const path of routes) {
    const response=await serve(path+'?week=1');
    assert.equal(response.status,200);
    assert.equal(await response.text(),'<html><meta name="robots" content="noindex">'+path.slice(1)+'index.html</html>');
  }
  assert.equal((await serve('/ru/yachts/athens/')).status,404);
});
