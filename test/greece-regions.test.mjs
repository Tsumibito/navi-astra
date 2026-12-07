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
    assert.equal((index.match(/data-geography-photo=/g) ?? []).length, 9);
    for (const [region, map] of Object.entries(atlas)) {
      const route = hub + region + '/';
      const html = readFileSync(new URL(route + 'index.html', dist), 'utf8');
      assert.ok(index.includes('href="/' + route + '"'), route);
      assert.match(html, /content="noindex, nofollow"/);
      assert.ok(html.match(/<path[^>]+d="([^"]+)"[^>]*data-real-coastline/)?.[1].length > 500, route);
      assert.ok(html.includes('Wikimedia Commons'));
      assert.ok(html.includes('/media/heroes/greece-' + region + '-1280.avif'));
      assert.equal((html.match(/class="map-pin-label"/g) ?? []).length, map.points.length + 2);
      assert.equal((html.match(/data-map-detail="harbour"/g) ?? []).length, 2);
      assert.equal((html.match(/data-mapped-piers/g) ?? []).length, 2);
      assert.equal((html.match(/data-region-harbour/g) ?? []).length, 2);
      assert.equal((html.match(/data-direct-distances/g) ?? []).length, 2);
      assert.ok((html.match(/data-geography-photo="greece-/g) ?? []).length >= 3);
      assert.ok(html.includes('id="seasonal-weather"'));
      assert.match(html, /<details class="geo-sources" id="references"[^>]*>.*https:\/\/www\.epest\.gr\/en\/navigation-in-greece.*?<\/details>/s);
      assert.equal((html.match(/href="https:\/\/emy\.gr\/en\/sailing"/g) ?? []).length, 1);
      assert.match(html, /<details class="ds-media-credit" [^>]+>.*?rel="license noopener nofollow"/s);
      assert.match(html, /<details class="geo-map__credit" [^>]+>\s*<summary[^>]*>[^<]+© OpenStreetMap/);
    }
  }
});
