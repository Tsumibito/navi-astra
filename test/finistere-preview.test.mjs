import { readSections } from '../scripts/section-sitemaps.mjs';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { atlasHarbourBatches } from '../src/data/geography/atlas-harbour-batches.mjs';
import { siteLocales } from '../src/lib/site-locales.mjs';
import { regionalPlacePath, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';

const regions = ['finistere-north-coast', 'brest-crozon-iroise', 'south-finistere-cornouaille'];
const cards = regions.flatMap((region) => Object.keys(atlasHarbourBatches[region].ports).map((id) => [region, id]));
const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), 'utf8');

test('50 Finistère locations are linked from their parent and searchable in all five languages', () => {
  assert.equal(cards.length, 50);
  assert.equal(new Set(cards.map(([, id]) => id)).size, 50);
  const sitemap = readSections();
  const fragmentFolder = new URL('pagefind/fragment/', dist);
  const index = new Set(readdirSync(fragmentFolder).filter(name => name.endsWith('.pf_fragment')).map((name) => {
    const file = gunzipSync(readFileSync(new URL(name, fragmentFolder))).toString();
    return JSON.parse(file.replace(/^pagefind_dcd/, '')).url;
  }));
  for (const locale of siteLocales) {
    const parentPages = Object.fromEntries(regions.map((region) => [region, read(worldSailingPath(locale, region).slice(1) + 'index.html')]));
    for (const [region, id] of cards) {
      const route = regionalPlacePath(locale, region, id);
      assert.ok(index.has(route), 'Missing from internal search: ' + route);
      assert.ok(sitemap.includes(`<loc>https://navi.training${route}</loc>`), 'Missing from sitemap: ' + route);
      assert.ok(parentPages[region].includes(`href="${route}"`), 'Missing from parent guide: ' + route);
      const html = read(route.slice(1) + 'index.html');
      for (const alternate of siteLocales) {
        assert.ok(html.includes(`href="https://navi.training${regionalPlacePath(alternate, region, id)}"`),
          'Missing locale variant: ' + route + ' → ' + alternate);
      }
    }
  }
});
