import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { useStation } from '@neaps/tide-predictor';
import { forecastCoordinate } from '../src/lib/marine/forecast.mjs';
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

test('each local guide renders separate weather and tide sections in every language', () => {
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
      assert.match(html, /id="marine-tides"/, route);
      assert.match(html, /data-tide-station|data-tide-unavailable/, route);
      const weatherEnd = html.indexOf('</section>', html.indexOf('data-geography-weather'));
      const tidesStart = html.indexOf('id="marine-tides"');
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
