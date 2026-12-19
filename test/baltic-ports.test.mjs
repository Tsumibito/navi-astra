import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { atlasHarbourBatches as batches } from '../src/data/geography/atlas-harbour-batches.mjs';
import { readSections } from '../scripts/section-sitemaps.mjs';

const regions = ['gulf-of-gdansk', 'west-pomerania', 'klaipeda-curonian-lagoon', 'latvian-coast', 'west-estonian-islands', 'north-estonian-coast', 'masurian-lakes'];
const locales = ['ru', 'ua', 'en', 'fr', 'de'];
const html = path => readFileSync(new URL('../dist' + path + 'index.html', import.meta.url), 'utf8');

test('Baltic island and river pins distinguish Kihnu, Ruhnu, Pärnu and Liepāja', () => {
  const places = Object.assign({}, ...regions.map(key => batches[key].ports));
  for (const [key, x, y] of [['kihnu-lemsi', 24.021, 58.141], ['ringsu-ruhnu', 23.27, 57.78], ['parnu-jahtklubi', 24.488, 58.386], ['liepaja-marina', 21.013, 56.513]]) {
    const [lon,lat] = places[key].point;
    assert.ok(Math.abs(lon-x)<0.008 && Math.abs(lat-y)<0.006, key);
  }
  assert.ok(!batches['masurian-lakes'].basin);
  assert.match(places.roomassaare.arrival[2], /76/);
});

test('Baltic and Masurian guides connect five editions and use local water levels', () => {
  const sitemap = readSections();
  for (const region of regions) {
    for (const locale of locales) {
      const prefix = '/' + locale + '/sailing-regions/';
      const path = prefix + region + '/';
      const parent = html(path);
      assert.ok(html(prefix+'countries/'+batches[region].country+'/').includes('href="'+path+'"'), path);
      for (const id of ['', ...Object.keys(batches[region].ports)]) {
        const url = path + (id ? id + '/' : '');
        const page = id ? html(url) : parent;
        if (id) assert.ok(parent.includes('href="'+url+'"'), url);
        assert.ok(page.includes('id="water-levels"') && !page.includes('id="marine-tides"'), url);
        assert.ok(sitemap.includes('<loc>https://navi.training'+url+'</loc>'), url);
        for (const lang of locales) {
          const other = url.replace(prefix, '/'+lang+'/sailing-regions/');
          assert.ok(page.includes('hreflang="'+(lang==='ua'?'uk':lang)+'" href="https://navi.training'+other+'"'), url+' '+other);
        }
      }
    }
  }
});

test('Bytespider has a separate exclusion and ordinary search crawlers keep public access', () => {
  const rules = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');
  assert.match(rules, /User-agent: Bytespider\s+Disallow: \/\s/);
  assert.match(rules, /User-agent: \*\s+Disallow: \/api\//);
});
