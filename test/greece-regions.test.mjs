import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const atlas = JSON.parse(readFileSync(new URL('../src/data/geography/greece-region-maps.json', import.meta.url), 'utf8'));
const locales = ['ru', 'ua', 'en'];

test('all eight Greek region drafts have a real map, local content and a licensed hero without joining the sitemap', () => {
  const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  assert.equal(Object.keys(atlas).length, 8);
  assert.doesNotMatch(sitemap, /\/draft\/[^/]+\/greece-sailing\//);

  for (const locale of locales) {
    const hub = 'draft/' + locale + '/greece-sailing/';
    const index = readFileSync(new URL(hub + 'index.html', dist), 'utf8');
    assert.match(index, /content="noindex, nofollow"/);
    for (const [region, map] of Object.entries(atlas)) {
      const route = hub + region + '/';
      const html = readFileSync(new URL(route + 'index.html', dist), 'utf8');
      assert.ok(index.includes('href="/' + route + '"'), route);
      assert.match(html, /content="noindex, nofollow"/);
      assert.ok(html.match(/<path[^>]+d="([^"]+)"[^>]*data-real-coastline/)?.[1].length > 500, route);
      assert.ok(html.includes('Wikimedia Commons'));
      assert.ok(html.includes('/media/heroes/greece-' + region + '-1280.avif'));
      assert.equal((html.match(/class="map-pin-label"/g) ?? []).length, map.points.length);
    }
  }
});
