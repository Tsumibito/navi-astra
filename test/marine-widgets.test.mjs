import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { useStation } from '@neaps/tide-predictor';
import { localMidnight } from '../src/lib/marine/local-midnight.ts';
import { weatherDays } from '../src/lib/marine/weather-days.ts';
import { forecastCoordinate, marineForecast } from '../src/lib/marine/forecast.mjs';
import { atlasHarbourBatches } from '../src/data/geography/atlas-harbour-batches.mjs';
import { charentePlaceIds, charentePlacePath, laRochelleStopPath, sailingCoastRoutes, sailingCoastPath, worldGuideIds, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';

const locales = ['ru', 'ua', 'en'];
const htmlFor = path => readFileSync(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');

test('forecast coordinates validate and share a two-decimal cache key', () => {
  assert.equal(forecastCoordinate('46.146', 90), '46.15');
  assert.equal(forecastCoordinate('180.0000', 180), '180.00');
  for (const invalid of ['', 'NaN', ' 46.14', '1e1', '91', '1.23456', null]) {
    assert.equal(forecastCoordinate(invalid, 90), null);
  }
  const { include } = JSON.parse(readFileSync(new URL('../public/_routes.json', import.meta.url)));
  assert.ok(include.includes('/api/marine-weather/forecast'));
  assert.ok(include.includes('/api/marine-weather/alimos'));
});

test('weather uses the port day, samples each day every three hours, and aggregates all future readings', () => {
  const now = Date.parse('2026-12-08T19:11:00Z');
  const points = [18, 19, 20, 21, 22, 23, 24, 25].map((hour, index) => ({
    time: new Date(Date.UTC(2026, 11, 8, hour)).toISOString(),
    direction: 20, wind: index, temperature: index, pressure: 1000 + index,
  }));
  const [today, tomorrow] = weatherDays(points, 'Europe/Paris', now);
  assert.deepEqual(today.intervals.map(point => point.time), ['2026-12-08T19:00:00.000Z', '2026-12-08T22:00:00.000Z']);
  assert.deepEqual(tomorrow.intervals.map(p=>p.wind), [5]);
  assert.ok(today.today && !tomorrow.today);
  assert.deepEqual([tomorrow.windMin, tomorrow.windMax, tomorrow.temperatureMin, tomorrow.temperatureMax, tomorrow.pressure], [5, 7, 5, 7, 1006]);
  const next = weatherDays(points, 'Asia/Kolkata', now);
  assert.equal(next.length, 1);
  assert.equal(next[0].intervals.length, 3);
});

test('the weather API adds a pressure timeline while keeping the legacy Alimos response', async (t) => {
  const h = 3_600_000;
  const start = Math.floor(Date.now() / h) * h;
  const rows = Array.from({ length: 60 }, (_, hour) => ({
    time: new Date(start + h * hour).toISOString(),
    data: { instant: { details: { wind_speed: 5, wind_from_direction: 120, air_temperature: 12, air_pressure_at_sea_level: hour === 0 ? 1016.4 : undefined } } },
  }));
  t.mock.method(globalThis, 'fetch', async () => Response.json({ properties: { meta: { updated_at: rows[0].time }, timeseries: rows } }));
  const request = new Request('https://navi.training/api/marine-weather/forecast?lat=37.91&lon=23.70');
  const generic = await (await marineForecast({ request }, '37.91', '23.70')).json();
  const legacy = await (await marineForecast({ request }, '37.91', '23.70', true)).json();
  assert.equal(generic.timeline.length, 60);
  assert.equal(generic.timeline[0].pressure, 1016.4);
  assert.equal(generic.timeline[1].pressure, undefined);
  assert.deepEqual(generic.points, legacy.points);
  assert.equal(legacy.timeline, undefined);
});

test('tidal calendar days follow local midnight across time zones and clock changes', () => {
  const format = timeZone => new Intl.DateTimeFormat('sv-SE', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const paris = format('Europe/Paris');
  const duration = (date, after) => (localMidnight(after, paris) - localMidnight(date, paris)) / 3_600_000;
  assert.equal(duration('2026-03-29', '2026-03-30'), 23);
  assert.equal(duration('2026-10-25', '2026-10-26'), 25);
  assert.equal(new Date(localMidnight('2026-12-08', format('Asia/Kolkata'))).toISOString(), '2026-12-07T18:30:00.000Z');
  assert.equal(new Date(localMidnight('2026-12-08', format('Pacific/Kiritimati'))).toISOString(), '2026-12-07T10:00:00.000Z');
});

test('each local guide separates weather from local tide or lake-level information', () => {
  for (const locale of locales) {
    for (const route of [
      ...charentePlaceIds.map(id => charentePlacePath(locale, id)),
      laRochelleStopPath(locale, 'les-minimes'),
      ...worldGuideIds.map(id => worldSailingPath(locale, id)),
      ...sailingCoastRoutes.map(({ basin, country }) => sailingCoastPath(locale, basin, country)),
      `/${locale}/greece-sailing/north-ionian/`,
      `/${locale}/yacht-charter/greece/athens/alimos-marina/`,
      `/${locale}/yacht-charter/greece/saronic-gulf/`,
      `/${locale}/yacht-routes/greece/saronic-gulf/alimos-aegina-poros-hydra/`,
    ]) {
      const html = htmlFor(route);
      assert.match(html, /data-geography-weather/, route);
      const ijsselmeer = route.includes('/sailing-regions/ijsselmeer/');
      const greatLakes = /\/(?:lake-ontario-thousand-islands|georgian-bay-north-channel|great-lakes\/canada)\/$/.test(route);
      const region = route.match(/^\/[^/]+\/sailing-regions\/([^/]+)\/$/)?.[1];
      const levelsUrl = atlasHarbourBatches[region]?.guide?.waterLevel?.[1];
      const showsLevels = ijsselmeer || greatLakes || Boolean(levelsUrl);
      const hydrologyId = showsLevels ? 'water-levels' : 'marine-tides';
      if (levelsUrl && !greatLakes && !ijsselmeer) {
        assert.ok(html.includes('href="' + levelsUrl.replaceAll('&', '&amp;') + '"'), route);
        assert.doesNotMatch(html, /id="marine-tides"/, route);
      } else if (greatLakes || ijsselmeer) {
        assert.match(html, ijsselmeer ? /rijkswaterstaat\.nl\/water\/waterbericht/ : /canada\.ca\/.*great-lakes-levels-related-data/, route);
        assert.doesNotMatch(html, /id="marine-tides"/, route);
      } else {
        assert.doesNotMatch(html, /data-tide-unavailable/, route);
        if (!/data-tide-station|data-noaa-id/.test(html)) {
          assert.doesNotMatch(html, /(?:id="marine-tides"|href="#marine-tides")/, route);
          continue;
        }
      }
      const weatherEnd = html.indexOf('</section>', html.indexOf('data-geography-weather'));
      const tidesStart = html.indexOf(`id="${hydrologyId}"`);
      assert.ok(weatherEnd > -1 && tidesStart > weatherEnd, route);
      const betweenWidgets = html.slice(weatherEnd + '</section>'.length, tidesStart);
      assert.match(betweenWidgets, /<h2[\s>][\s\S]*?<p[\s>]/, route);
    }
  }
});

test('La Rochelle renders published model data and distinct harbour contacts', () => {
  const html = htmlFor(charentePlacePath('ru', 'la-rochelle'));
  const [, payload] = html.match(/<script type="application\/json" data-tide-station>(.*?)<\/script>/);
  const station = JSON.parse(payload);
  assert.match(station.id, /la_rochelle_la_pallice.*-refmar$/);
  assert.equal(station.timezone, 'Europe/Paris');
  assert.equal(station.chart_datum, 'LAT');
  const start = new Date('2026-12-08T00:00:00Z');
  const end = new Date('2026-12-09T00:00:00Z');
  const predictor = useStation(station);
  const { timeline } = predictor.getTimelinePrediction({ start, end, datum: station.chart_datum, timeFidelity: 600 });
  const { extremes } = predictor.getExtremesPrediction({ start, end, datum: station.chart_datum });
  assert.equal(timeline.length, 145);
  assert.deepEqual(extremes.map(event => event.high), [true, false, true, false]);
  assert.ok(extremes[0].level - extremes[1].level > 3);
  assert.match(html, /id="marina-les-minimes"[\s\S]*?Capitainerie des Minimes/);
  assert.match(html, /id="marina-vieux-port"[\s\S]*?Bassin des Yachts/);
  assert.match(html, /id="marina-port-neuf"/);
  assert.match(html, /VHF 12/);
  assert.match(html, /href="tel:\+33546444120"/);
});

test('the Spanish Biscay coast and Phuket give forecasts for named stations', () => {
  const cases = [
    [sailingCoastPath('en', 'biscay', 'spain'), /ticon\/santander-/],
    [worldSailingPath('en', 'phuket-phang-nga'), /ticon\/ko_taphao_noi-/],
  ];
  for (const [path, expected] of cases) {
    const [, payload] = htmlFor(path).match(/<script type="application\/json" data-tide-station>(.*?)<\/script>/);
    assert.match(JSON.parse(payload).id, expected);
  }
});

import { nearestSeries, subset, oceanForecast } from '../src/lib/marine/ocean.mjs';

test('ocean data stays on a single wet cell, uses UTC, and never treats land as calm water', () => {
  const now=Date.parse('2026-12-20T06:01:00Z');
  const csv=['time,depth,latitude,longitude,Thgt,Tper,Tdir,shgt,sper,sdir','units',
    '2026-12-20T06:00:00Z,0,46,359,NaN,NaN,NaN,NaN,NaN,NaN',
    '2026-12-20T06:00:00Z,0,46,358.5,1.31,7.234,267,0.8,12,270',
    '2026-12-20T07:00:00Z,0,46,358.5,0,NaN,0,NaN,NaN,NaN',
    '2026-12-20T08:00:00Z,0,46,358,5,12,301,4,14,291'].join('\n');
  const grid=nearestSeries(csv,'waves',46.15,-1.17,now);
  assert.equal(grid.lon,-1.5);
  assert.equal(grid.points.length,2);
  assert.equal(grid.points[0].period,7.2);
  assert.equal(grid.points[0].swell,0.8);
  assert.deepEqual(grid.points[1],{time:'2026-12-20T07:00:00Z',value:0});
  assert.equal(nearestSeries(csv,'waves',48,-1.17,now),null);
  assert.match(subset('waves',46.15,-1.17,now),/Thgt.*358.*359/);
  assert.equal(nearestSeries('bad response','waves',46,0,now),null);
});
test('daily sea surface temperatures expire, including in the southern hemisphere', () => {
  const csv='time,latitude,longitude,CRW_SST\nunits\n2026-12-18T12:00:00Z,-30.025,151.125,22.64';
  assert.equal(nearestSeries(csv,'water',-30,151.1,Date.parse('2026-12-20')).points[0].value,22.64);
  assert.equal(nearestSeries(csv,'water',-30,151.1,Date.parse('2026-12-23')),null);
});
test('ocean outage is isolated and invalid requests never reach the provider', async t=>{
  const fetch=t.mock.method(globalThis,'fetch',async()=>new Response('error',{status:503}));
  const context={request:new Request('https://navi.training/api/marine-weather/forecast')};
  assert.equal((await oceanForecast(context,'waves',null,'0')).status,400);
  assert.equal(fetch.mock.callCount(),0);
  const failure=await oceanForecast(context,'waves','46','-1');
  assert.equal(failure.status,503);
  assert.equal(failure.headers.get('cache-control'),'private, no-store');
});
