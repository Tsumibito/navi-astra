import { test } from 'node:test';
import assert from 'node:assert/strict';
import { candidates, medForecast, mediterranean } from '../src/lib/marine/med.mjs';
import { tideStation } from '../src/data/geography/marine-stations.ts';
const now = Date.parse('2026-12-20T08:01:00Z'),
  hour = Math.floor(now / 3600000);
const forecast = (hours, y = 41.39, x = 2.2) =>
  medForecast({ request: new Request('https://navi.training/?hours=' + hours) }, y, x, now);
test('regional predictions only use listed harbours, a specified station and a documented datum', () => {
  const tide = tideStation({ lat: 44.0155, lon: 8.1926 });
  assert.ok(tide.regional && tide.distance > 20 && tide.distance <= 30);
  assert.equal(tide.datum, 'MLWS');
  assert.match(tide.station.id, /imperia/);
  assert.equal(tideStation({ lat: 44.017, lon: 8.1926 }), null);
  assert.ok(!tideStation({ lat: 46.15, lon: -1.17 }).regional);
});
test('reject out of range requests before contacting WMTS', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => {
    throw Error();
  });
  for (const hours of [[hour, hour], [hour - 4], [hour + 126], [hour, hour + 26], ['NaN']])
    assert.equal((await forecast(hours)).status, 400);
  assert.equal((await forecast([hour], 46.15, -1.17)).status, 400);
  assert.equal(mediterranean(43, 28), false);
  assert.equal(mock.mock.callCount(), 0);
});
test('skip masked cells, validate units, keep genuine zeros, synchronize UTC hours', async (t) => {
  const [land, water] = candidates(41.39, 2.2);
  let n = 0;
  t.mock.method(globalThis, 'fetch', async (url) => {
    const params = new URL(url).searchParams;
    const layer = params.get('layer'),
      variableId = layer.split('/').pop();
    const [value, units] = {
      VHM0: [n === 0 ? null : params.get('time').includes('08:00') ? 1.57 : 0, 'm'],
      VTPK: [8.33, 's'],
      VMDR: [90, 'degree'],
      VHM0_SW1: [0.31, 'm'],
      VMDR_SW1: [11, 'degree'],
      VTM01_SW1: [4, 'm'],
    }[variableId];
    const { lat, lon } = n++ === 0 ? land : water;
    return Response.json({
      features: [
        {
          properties: {
            lat,
            lon,
            variableId,
            datasetId: layer.slice(0, layer.lastIndexOf('/')),
            value,
            units,
          },
        },
      ],
    });
  });
  const result = await (await forecast([hour, hour + 3])).json();
  assert.equal(result.lat, +water.lat.toFixed(4));
  assert.deepEqual(result.points, [
    { time: '2026-12-20T08:00:00.000Z', value: 1.57, period: 8.3, dir: 90, swell: 0.31, swellDir: 11 },
    { time: '2026-12-20T11:00:00.000Z', value: 0 },
  ]);
});
test('dry cells do not imply calm seas, Marmaris has an explicit offshore point', async (t) => {
  assert.ok(candidates(36.84, 28.27).at(-1).offshore);
  assert.ok(candidates(41.39, 2.2).every((p) => p.distance <= 10));
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  assert.equal((await forecast([hour])).status, 503);
});

import { noaaStation } from '../src/data/geography/marine-stations.ts';
import { noaaExtremes } from '../src/lib/marine/noaa.mjs';

test('NOAA station allowlist, UTC conversion, negative tides and missing readings', async (t) => {
  const match = noaaStation({lat:47.8081,lon:-122.3934});
  assert.equal(match.id,'9447427');
  assert.equal(noaaStation({lat:47.807,lon:-122.39}), undefined);
  const context = {request:new Request('https://navi.training/')};
  const mock = t.mock.method(globalThis,'fetch',async url=>{
    assert.match(url,/datum=MLLW.*time_zone=gmt.*interval=hilo/);
    return Response.json({predictions:[
      {t:'2026-12-20 03:05',v:'-0.18',type:'L'},
      {t:'2026-12-20 10:27',v:'2.736',type:'H'},
      {t:'2026-12-20 15:06',v:null,type:'L'}
    ]});
  });
  assert.equal((await noaaExtremes(context,'invalid',now)).status,400);
  assert.equal(mock.mock.callCount(),0);
  assert.deepEqual(await (await noaaExtremes(context,match.id,now)).json(),[
    {at:Date.parse('2026-12-20T03:05Z'),height:-0.18,high:false},
    {at:Date.parse('2026-12-20T10:27Z'),height:2.736,high:true}
  ]);
});
