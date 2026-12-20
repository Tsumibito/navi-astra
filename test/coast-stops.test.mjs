import { test } from 'node:test';
import assert from 'node:assert/strict';
import groups from '../src/data/geography/coast-stops.json' with { type: 'json' };

test('coastal stops have unique anchors, valid coordinates and a guide or five descriptions', () => {
  const anchors = new Set();
  for (const { basin, places } of groups) {
    const portugal = ['macaronesia', 'european-atlantic'].includes(basin);
    assert.ok(places.length);
    for (const p of places) {
      assert.match(p.id, /^poi-\d+$/);
      assert.ok(!anchors.has(p.id), p.id);
      anchors.add(p.id);
      assert.ok(portugal ? p.lon < -6 && p.lon > -18 && p.lat > 32 && p.lat < 43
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
