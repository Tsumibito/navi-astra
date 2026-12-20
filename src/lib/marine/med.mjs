// Copernicus Marine MEDSEA_ANALYSISFORECAST_WAV_006_017, hourly 1/24° grid.
// Query only the visible hours. All dimensions use the same wet cell and UTC instant.
const dataset = 'MEDSEA_ANALYSISFORECAST_WAV_006_017/cmems_mod_med_wav_anfc_4.2km_PT1H-i_202311';
const H = 3600000;
export function mediterranean(y, x) {
  return (
    Number.isFinite(y) &&
    Number.isFinite(x) &&
    x >= -5.6 &&
    x <= 36.3 &&
    y >= 30.2 &&
    y <= 46 &&
    !(x < 3.2 && y > 43.7) &&
    !(x > 26 && y > 40.95) &&
    !(x > 23 && y > 41.3)
  );
}
export function candidates(y, x) {
  const cells = [];
  const v = Math.round((y - 30.1875) * 24),
    u = Math.round((x + 18.125) * 24);
  for (let i = v - 2; i <= v + 2; i++)
    for (let j = u - 2; j <= u + 2; j++) {
      if (i < 0 || j < 0 || i >= 380 || j >= 1307) continue;
      const lat = 30.1875 + i / 24,
        lon = -18.125 + j / 24;
      const distance = 111.2 * Math.hypot(lat - y, (lon - x) * Math.cos((y * Math.PI) / 180));
      if (distance <= 10) cells.push({ lat, lon, distance });
    }
  const ordered = cells.sort((a, b) => a.distance - b.distance).slice(0, 10);
  // The inner bay at Marmaris is masked. Use a named offshore reference at
  // the southern approach only for this bay, never as the in-harbour wave.
  if (y >= 36.8 && y <= 36.86 && x >= 28.24 && x <= 28.34) {
    const lat = 36.6875,
      lon = 28 + 7 / 24;
    ordered.splice(5, 5, {
      lat,
      lon,
      distance: 111.2 * Math.hypot(lat - y, (lon - x) * Math.cos((y * Math.PI) / 180)),
      offshore: true,
    });
  }
  return ordered;
}
const fields = {
  VHM0: ['value', 'm', 30],
  VTPK: ['period', 's', 33],
  VMDR: ['dir', 'degree', 360],
  VHM0_SW1: ['swell', 'm', 30],
  VTM01_SW1: ['swellPeriod', 's', 33],
  VMDR_SW1: ['swellDir', 'degree', 360],
};
function url({ lat, lon }, hour, id) {
  const n = 2 ** 18;
  const x = Math.floor(((lon + 180) / 360) * n),
    y = Math.floor(((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n);
  return (
    'https://wmts.marine.copernicus.eu/teroWmts?service=WMTS&request=GetFeatureInfo&version=1.0.0&layer=' +
    dataset +
    '/' +
    id +
    '&tilematrixset=EPSG:3857&tilematrix=10&tilerow=' +
    Math.floor(y / 256) +
    '&tilecol=' +
    Math.floor(x / 256) +
    '&i=' +
    (x % 256) +
    '&j=' +
    (y % 256) +
    '&INFOFORMAT=application/json&time=' +
    new Date(hour * H).toISOString().replace('.000Z', 'Z')
  );
}
export async function medForecast({ request, waitUntil }, lat, lon, now = Date.now()) {
  const reply = (value, status = 200) =>
    Response.json(value, {
      status,
      headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' },
    });
  const y = Number(lat),
    x = Number(lon),
    start = Math.floor(now / H);
  const hours = (new URL(request.url).searchParams.get('hours') || '').split(',').map(Number);
  if (
    lat === null ||
    lon === null ||
    !mediterranean(y, x) ||
    hours.length > 9 ||
    new Set(hours).size !== hours.length ||
    hours.some((h) => !Number.isInteger(h) || h < start - 1 || h > start + 125 || Math.abs(h - hours[0]) > 25)
  )
    return reply(null, 400);
  const deadline = AbortSignal.timeout(12000);
  const cache = globalThis.caches?.default;
  async function sample(cell, h, id) {
    const endpoint = url(cell, h, id);
    const key = new Request(
      new URL('/api/marine-weather/forecast?wmts=' + encodeURIComponent(endpoint), request.url),
    );
    const hit = await cache?.match(key);
    if (hit) return hit.json();
    const r = await fetch(endpoint, {
      signal: deadline,
      headers: { 'User-Agent': 'NaviTraining/1.0 (https://navi.training)' },
    });
    if (!r.ok) throw Error('Wave model unavailable');
    const p = (await r.json()).features?.[0]?.properties;
    const [, unit, max] = fields[id];
    if (
      !p ||
      p.datasetId !== dataset ||
      p.variableId !== id ||
      p.units !== unit ||
      !Number.isFinite(p.lat) ||
      !Number.isFinite(p.lon) ||
      Math.abs(p.lat - cell.lat) > 0.001 ||
      Math.abs(p.lon - cell.lon) > 0.001
    )
      throw Error('Unexpected marine cell');
    const value = Number.isFinite(p.value) && p.value >= 0 && p.value <= max ? p.value : null;
    if (cache)
      waitUntil(
        cache.put(key, Response.json(value, { headers: { 'Cache-Control': 'public, max-age=1800' } })),
      );
    return value;
  }
  try {
    let cell, height;
    for (const c of candidates(y, x)) {
      height = await sample(c, hours[0], 'VHM0');
      if (height !== null) {
        cell = c;
        break;
      }
    }
    if (!cell) return reply(null);
    const first = { time: new Date(hours[0] * H).toISOString(), value: +height.toFixed(2) };
    const points = [first];
    const tasks = [
      ...Object.keys(fields)
        .slice(1)
        .map((id) => [id, hours[0]]),
      ...hours.slice(1).map((h) => ['VHM0', h]),
    ];
    async function run() {
      while (tasks.length) {
        const [id, h] = tasks.shift();
        const v = await sample(cell, h, id).catch(() => null);
        if (v === null) continue;
        if (id === 'VHM0') points.push({ time: new Date(h * H).toISOString(), value: +v.toFixed(2) });
        else first[fields[id][0]] = +v.toFixed(id.startsWith('VMDR') ? 0 : id === 'VHM0_SW1' ? 2 : 1);
      }
    }
    await Promise.all(Array.from({ length: 4 }, run));
    if (!first.swell) {
      delete first.swellPeriod;
      delete first.swellDir;
    }
    if (!first.value) {
      delete first.period;
      delete first.dir;
    }
    return reply({
      offshore: !!cell.offshore,
      lat: +cell.lat.toFixed(4),
      lon: +cell.lon.toFixed(4),
      distance: +cell.distance.toFixed(1),
      points,
    });
  } catch {
    return reply(null, 503);
  }
}
