import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findPlaces, preparePlaces } from '../src/lib/place-search.mjs';
const read = (file) => JSON.parse(readFileSync('dist/' + file + '.json', 'utf8'));
const rows = read('place-index/ru');
function search(scope, q) {
  return findPlaces(preparePlaces(rows, '/ru/sailing-regions/' + scope), q).map((g) => g.map((p) => p.href));
}
test('Split belongs to Dalmatia, Croatia, the Adriatic and the Med, outside Atlantic cruising grounds', () => {
  const marina = '/ru/sailing-regions/central-dalmatia/aci-split/';
  const airport = '/ru/sailing-regions/transport/split-airport/';
  for (const scope of [
    'central-dalmatia/',
    'countries/croatia/',
    'basins/mediterranean/',
    'basins/adriatic-sea/',
  ]) {
    const [inside, outside] = search(scope, 'сплит');
    assert.ok(inside.includes(marina) && inside.includes(airport));
    assert.ok(!outside.includes(marina));
  }
  const [inside, outside] = search('basins/atlantic-ocean/', 'Split');
  assert.equal(inside.length, 0);
  assert.ok(outside.includes(marina));
});
test('Spanish membership does not leak across coasts and the search ignores accents', () => {
  const harbour = '/ru/sailing-regions/locations/puerto-de-camarinas/';
  assert.ok(search('countries/spain/', 'camarinas')[0].includes(harbour));
  assert.ok(search('basins/atlantic-ocean/', 'Камариньяс')[0].includes(harbour));
  assert.ok(search('basins/mediterranean/', 'Camariñas')[1].includes(harbour));
  assert.ok(search('basins/atlantic-ocean/', 'alimos')[1].some((p) => p.endsWith('/alimos-marina/')));
});
test('all map locations have one published, language-specific search result; resources stay out of sitemap', () => {
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  const urls = new Set(Array.from(sitemap.matchAll(/<loc>https:\/\/navi\.training([^<]+)</g), (m) => m[1]));
  assert.ok(!sitemap.includes('/place-index/'));
  for (const l of ['ru', 'ua', 'en', 'fr', 'de']) {
    const index = read('place-index/' + l);
    const paths = new Set(index.map((p) => p.href));
    assert.equal(paths.size, index.length);
    for (const p of read('map-data/' + l)) assert.ok(paths.has(p.href), p.href);
    for (const p of index) {
      assert.ok(p.href.startsWith('/' + l + '/') && urls.has(p.href), p.href);
      assert.ok(p.in.every((i) => index[i] && index[i].href !== p.href));
    }
  }
});

test('network views distinguish operator and country without changing geographic scope', () => {
  const operator='/ru/sailing-regions/marina-networks/d-marin/';
  const sample=['croatia','italy'].map(c=>({
    href:'/ru/sailing-regions/'+c+'/port/',title:'Marina '+c,aliases:[],in:[],network:operator+c+'/',
  }));
  assert.equal(findPlaces(preparePlaces(sample,operator),'marina')[0].length,2);
  assert.deepEqual(findPlaces(preparePlaces(sample,operator+'italy/'),'marina').map(g=>g.length),[1,1]);
});

test('Spanish mainland ports inherit their district without leaking into the Balearics', () => {
  const name = 'Marina Port Vell';
  const port = '/ru/sailing-regions/locations/marina-port-vell/';
  for (const scope of ['barcelona-costa-dorada/', 'basins/mediterranean/', 'countries/spain/']) {
    assert.ok(search(scope, name)[0].includes(port), scope);
  }
  assert.ok(search('basins/balearic-islands/', name)[1].includes(port));
});

test('US coastal guides inherit their home district and ocean only', () => {
  for (const [name, slug, district, coast, other] of [
    ['Alamitos Bay Marina', 'alamitos-bay-marina', 'southern-california-channel-islands', 'american-pacific', 'north-american-atlantic'],
    ['Boston Waterboat Marina', 'boston-waterboat-marina', 'massachusetts-cape-cod-islands', 'north-american-atlantic', 'american-pacific'],
  ]) {
    const path = '/ru/sailing-regions/locations/' + slug + '/';
    for (const scope of [district + '/', 'countries/united-states/', 'basins/' + coast + '/united-states/']) {
      assert.ok(search(scope, name)[0].includes(path), scope);
    }
    assert.ok(search('basins/' + other + '/', name)[1].includes(path));
  }
});
