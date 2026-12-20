import { test } from 'node:test';
import assert from 'node:assert/strict';
import groups from '../src/data/geography/coast-stops.json' with { type: 'json' };

test('coastal stops have unique anchors, valid coordinates and a guide or five descriptions', () => {
  const anchors = new Set();
  for (const { basin, places, country } of groups) {
    const portugal = ['macaronesia', 'european-atlantic'].includes(basin);
    assert.ok(places.length);
    for (const p of places) {
      assert.match(p.id, /^poi-\d+$/);
      assert.ok(!anchors.has(p.id), p.id);
      anchors.add(p.id);
      assert.ok(country === 'united-states' ? (basin === 'american-pacific' ? p.lon > -125 && p.lon < -116 && p.lat > 32 && p.lat < 50
        : basin === 'north-american-atlantic' && p.lon > -83 && p.lon < -66 && p.lat > 24 && p.lat < 46)
        : country === 'spain' ? p.lon > -9.6 && p.lon < 3.5 && p.lat > 35.9 && p.lat < 44
        : portugal ? p.lon < -6 && p.lon > -18 && p.lat > 32 && p.lat < 43
        : p.lon > 25 && p.lon < 42 && p.lat > 35.6 && p.lat < 42.3, p.name);
      if (p.path) assert.match(p.path, /^sailing-regions\/[a-z0-9-]+\/[a-z0-9-]+\/$/);
      else {
        assert.equal(p.copy.length, 5);
        assert.ok(p.copy.every(s => s.trim().length > 20), p.name);
        assert.ok(p.copy.slice(2).every(s => !/\p{Script=Cyrillic}/u.test(s)), p.name);
      }
    }
  }
});

import { coastCountry, surroundings } from '../src/lib/coast-guides.mjs';

test('Atlantic coast guides retain country boundaries and use nearby airports across Spanish basin boundaries', () => {
  const es = groups.find(g => g.id === 'costa-morte');
  const pt = groups.find(g => g.basin === 'european-atlantic' && coastCountry(g) === 'portugal');
  assert.equal(coastCountry(es), 'spain');
  const spanish = new Set(groups.filter(g => coastCountry(g) === 'spain').flatMap(g => g.places.map(p => p.id)));
  assert.ok(surroundings(pt, pt.places[0]).links.every(p => !spanish.has(p.id)));
  const nearby = surroundings(es, es.places.find(p => p.slug === 'puerto-de-camarinas'));
  assert.ok(nearby.links.every(p => spanish.has(p.id)));
  assert.match(nearby.terminal.name, /LCG|SCQ/);
});
