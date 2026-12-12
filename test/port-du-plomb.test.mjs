import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { geographyText } from '../src/lib/localized-geography.mjs';

test('Port du Plomb marker stays between the pontoons and the visitor information is localized', () => {
  const batches = JSON.parse(readFileSync('src/data/geography/atlas-harbour-batches.json', 'utf8'));
  const port = batches['la-rochelle-charente-islands'].ports['port-du-plomb'];
  // Small rectangle inside OSM marina way 519104138, away from the village.
  const [lon,lat] = port.point;
  assert.ok(lon > -1.20095 && lon < -1.2004 && lat > 46.2016 && lat < 46.2020);
  assert.ok(port.planning.evidence.sources.some(url => url.endsWith('le-plomb-tarifs-plaisance_2026.pdf')));
  for (const text of port.lead) assert.match(text, /70.*20/);
  for (const lang of ['fr','de']) assert.notEqual(geographyText(port.arrival[2], lang), port.arrival[2]);
});
