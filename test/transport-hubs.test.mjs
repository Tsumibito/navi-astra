import { registered } from '../scripts/media-index.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { collectAstroRoutes, isNoindex, LOCALES } from '../scripts/catalog-routes.mjs';
import { transportHubs, transportHubPath, transportHubPlaces } from '../src/data/geography/transport-hubs.mjs';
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
          assert.ok(registered(`/media/heroes/${photo.base}-${width}.${format}`), `${id} ${width} ${format}`);
        }
      }
    }
  }
});

test('every airport build includes its transfer guide and the Riviera links both ways', async () => {
  const { readFile } = await import('node:fs/promises');
  const { rivieraCoastGroups, rivieraPlacePath, sailingCoastPath } = await import('../src/lib/world-sailing-paths.mjs');
  const html = path => readFile(`dist${path}index.html`, 'utf8');
  for (const locale of LOCALES) {
    for (const [id, hub] of Object.entries(transportHubs)) {
      if (hub.kind !== 'airport') continue;
      const path = transportHubPath(locale, id);
      assert.match(await html(path), /id="onward" class="geo-chapter airport-onward/, path);
    }
    const coast = await html(sailingCoastPath(locale, 'french-riviera', 'france'));
    const airportReturns = new Set(['cannes', 'antibes', 'nice', 'beaulieu-sur-mer', 'menton', 'marseille', 'toulon', 'hyeres']);
    for (const [id, group] of Object.entries(rivieraCoastGroups)) {
      const airportPath = transportHubPath(locale, group.airport);
      const airport = await html(airportPath);
      assert.ok(coast.includes(`href="#${id}" data-map-lon=`), id);
      for (const place of group.places) {
        const path = rivieraPlacePath(locale, place);
        assert.ok(coast.includes(`href="${path}" data-map-lon=`), path);
        if (airportReturns.has(place)) assert.ok(airport.includes(`href="${path}"`), path);
        assert.ok((await html(path)).includes(`href="${airportPath}"`), path);
      }
    }
  }
});

test('British and Irish airport pages link back to the marinas served by their transfers', async () => {
  const { readFile } = await import('node:fs/promises');
  const { regionalPlacePath, worldSailingPath } = await import('../src/lib/world-sailing-paths.mjs');
  const html = path => readFile(`dist${path}index.html`, 'utf8');
  const airports = ['southampton-airport', 'cornwall-newquay-airport', 'cardiff-airport',
    'glasgow-airport', 'belfast-city-airport', 'dublin-airport', 'cork-airport'];
  for (const locale of LOCALES) {
    for (const airport of airports) {
      const airportPath = transportHubPath(locale, airport);
      const airportPage = await html(airportPath);
      const [primaryRegion] = transportHubs[airport].regions;
      for (const region of transportHubs[airport].regions) {
        const guidePath = worldSailingPath(locale, region.id);
        const guide = await html(guidePath);
        assert.ok(guide.includes(`href="${airportPath}" data-map-lon=`), guidePath);
        assert.ok(airportPage.includes(`href="${guidePath}"`), airportPath);
      }
      for (const marina of transportHubPlaces[airport].marinas) {
        const placePath = regionalPlacePath(locale, primaryRegion.id, marina);
        assert.ok(airportPage.includes(`href="${placePath}"`), placePath);
        assert.ok((await html(placePath)).includes(`href="${airportPath}"`), airportPath);
      }
    }
  }
});
