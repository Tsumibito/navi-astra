import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { collectAstroRoutes, isNoindex, LOCALES } from '../scripts/catalog-routes.mjs';
import { transportHubs, transportHubPath } from '../src/data/geography/transport-hubs.mjs';
import transportPhotos from '../src/data/geography/transport-photos.json' with { type: 'json' };
import saronicPhotos from '../src/data/geography/saronic-photos.json' with { type: 'json' };

test('transport hubs own one page per language with complete passenger information', async () => {
  const routes = {};
  await collectAstroRoutes(routes);
  for (const [id, hub] of Object.entries(transportHubs)) {
    assert.ok(hub.regions.length, id);
    for (const field of ['connections', 'transfer', 'services', 'crew']) {
      assert.equal(hub[field].filter(Boolean).length, LOCALES.length, `${id} ${field}`);
    }
    for (const locale of LOCALES) {
      const path = transportHubPath(locale, id);
      assert.equal(routes[path]?.owners.length, 1, path);
      assert.equal(isNoindex(path), false, path);
    }
    if (hub.kind === 'airport') assert.match(hub.code, /^[A-Z]{3}$/);
    if (hub.kind === 'airport' || hub.photo) {
      const photo = hub.photo === 'ath' ? saronicPhotos['athens-airport'] : transportPhotos[`transport-${hub.photo}`];
      assert.ok(photo?.credit.licenceUrl && photo.alt.every(Boolean), id);
      for (const width of photo.widths) {
        for (const format of ['webp', 'avif']) {
          assert.ok(existsSync(`public/media/heroes/${photo.base}-${width}.${format}`), `${id} ${width} ${format}`);
        }
      }
    }
  }
});

test('every airport build includes its transfer guide and the Riviera links both ways', async () => {
  const { readFile } = await import('node:fs/promises');
  const { rivieraPlacePath, sailingCoastPath } = await import('../src/lib/world-sailing-paths.mjs');
  const html = path => readFile(`dist${path}index.html`, 'utf8');
  for (const locale of LOCALES) {
    for (const [id, hub] of Object.entries(transportHubs)) {
      if (hub.kind !== 'airport') continue;
      const path = transportHubPath(locale, id);
      assert.match(await html(path), /id="onward" class="geo-chapter airport-onward/, path);
    }
    const coast = await html(sailingCoastPath(locale, 'french-riviera', 'france'));
    const airportPath = transportHubPath(locale, 'nice-cote-d-azur');
    const airport = await html(airportPath);
    for (const id of ['cannes', 'antibes', 'nice', 'villefranche', 'saint-jean-cap-ferrat']) {
      const path = rivieraPlacePath(locale, id);
      assert.ok(coast.includes(`href="${path}" data-map-lon=`), path);
      if (['cannes', 'antibes', 'nice'].includes(id)) {
        assert.ok(airport.includes(`href="${path}"`), path);
      }
      assert.ok((await html(path)).includes(`href="${airportPath}"`), path);
    }
  }
});
