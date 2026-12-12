import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { harbourReading } from '../src/data/geography/harbour-reading.ts';
import { geographyHref, geographyText } from '../src/lib/localized-geography.mjs';

test('SeaVenture harbour reading is curated and language matched', () => {
  const batches = JSON.parse(readFileSync('src/data/geography/atlas-harbour-batches.json', 'utf8'));
  const selected = new Set();
  for (const batch of Object.values(batches)) for (const port of Object.values(batch.ports)) {
    for (const [,url] of port.references) {
      if (!url.startsWith('https://seaventure.club/ru/regions/')) continue;
      const reading = harbourReading(url, 'en');
      if (!reading) continue;
      selected.add(url);
      assert.equal(harbourReading(url, 'ru').href, url);
      assert.equal(harbourReading(url, 'ua').href, url.replace('/ru/', '/'));
      assert.equal(reading.href, url.replace('/ru/', '/en/'));
      for (const lang of ['fr','de']) {
        assert.equal(geographyHref(reading.href, lang), url.replace('/ru/', '/' + lang + '/'));
        assert.notEqual(geographyText(reading.label, lang), reading.label);
      }
    }
  }
  assert.equal(selected.size, 7);
});
