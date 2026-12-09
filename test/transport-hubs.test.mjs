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
