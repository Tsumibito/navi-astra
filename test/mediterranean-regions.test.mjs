import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const maps = JSON.parse(readFileSync(new URL('../src/data/geography/mediterranean-region-maps.json', import.meta.url), 'utf8'));
const page = path => readFileSync(new URL(path + 'index.html', dist), 'utf8');

test('Mediterranean guide drafts keep their routes private from indexing and include harbour references', () => {
  const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  assert.doesNotMatch(sitemap, /\/draft\/[^/]+\/mediterranean-sailing\//);
  assert.equal(Object.keys(maps).length, 8);
  for (const locale of ['ru', 'ua', 'en']) {
    const directory = `draft/${locale}/mediterranean-sailing/`;
    const index = page(directory);
    assert.match(index, /content="noindex, nofollow"/);
    for (const country of ['turkey', 'croatia', 'montenegro', 'albania']) assert.ok(index.includes(`id="${country}"`));
    for (const region of Object.keys(maps)) {
      const route = directory + region + '/';
      const html = page(route);
      assert.ok(index.includes(`href="/${route}"`), route);
      assert.match(html, /content="noindex, nofollow"/, route);
      assert.equal((html.match(/data-mapped-piers/g) ?? []).length, 2, route);
      assert.equal((html.match(/data-direct-distances/g) ?? []).length, 2, route);
      assert.equal((html.match(/data-geography-photo="med-/g) ?? []).length, 3, route);
      assert.ok(html.includes('id="seasonal-weather"'), route);
      assert.match(html, /<details class="geo-sources" id="references"/, route);
    }
  }
});
