// Fixed public PacIOOS grids. Cache the small regional subset, not a marina's
// choice of cell. A nearby port on another shore may select a different cell.
const base = 'https://pae-paha.pacioos.hawaii.edu/erddap/griddap/';
const hour = 3600000;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const valid = (value, max) => Number.isFinite(value) && value >= 0 && value <= max;
const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };

export function subset(kind, lat, lon, now) {
  if (kind === 'water') {
    // CoralTemp latitude axis runs north to south.
    const y = clamp(Math.round(lat * 10) / 10, -89.9, 89.9);
    const x = clamp(Math.round(lon * 10) / 10, -179.9, 179.9);
    const axis = (c, sign) =>
      [c - sign * 0.125, c + sign * 0.125].map((v) =>
        clamp(v, sign < 0 ? -89.975 : -179.975, sign < 0 ? 89.975 : 179.975).toFixed(3),
      );
    const [n, s] = axis(y, -1),
      [w, e] = axis(x, 1);
    return 'dhw_5km.csv?CRW_SST[last][(' + n + '):1:(' + s + ')][(' + w + '):1:(' + e + ')]';
  }
  const y = Math.round(lat * 2) / 2;
  const x = (Math.round(lon * 2) / 2 + 360) % 360;
  const stamp = (h) =>
    new Date(Math.floor(now / hour / 3) * 3 * hour + h * hour).toISOString().slice(0, 19) + 'Z';
  const range =
    '[(' +
    stamp(0) +
    '):1:(' +
    stamp(123) +
    ')][0][(' +
    Math.max(-77.5, y - 0.5) +
    '):1:(' +
    Math.min(77.5, y + 0.5) +
    ')][(' +
    Math.max(0, x - 0.5) +
    '):1:(' +
    Math.min(359.5, x + 0.5) +
    ')]';
  return 'ww3_global.csv?' + ['Thgt', 'Tper', 'Tdir', 'shgt', 'sper', 'sdir'].map((k) => k + range).join(',');
}

export function nearestSeries(csv, kind, lat, lon, now) {
  const water = kind === 'water';
  const [columns, , ...rows] = csv.trim().split(/\r?\n/);
  if (
    columns !==
    (water
      ? 'time,latitude,longitude,CRW_SST'
      : 'time,depth,latitude,longitude,Thgt,Tper,Tdir,shgt,sper,sdir')
  )
    return null;
  let best = null;
  for (const row of rows) {
    const [time, ...rest] = row.split(',');
    const timestamp = Date.parse(time);
    if (!Number.isFinite(timestamp)) continue;
    const [y, x, h, period, dir, swell, swellPeriod, swellDir] = rest
      .slice(water ? 0 : 1)
      .map((s) => (s.trim() ? Number(s) : NaN));
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (
      water
        ? !(h >= -2.5 && h <= 45 && timestamp <= now && now - timestamp < 96 * hour)
        : !valid(h, 40) || timestamp < Math.floor(now / hour) * hour || timestamp > now + 124 * hour
    )
      continue;
    const lng = x > 180 ? x - 360 : x;
    const dx = ((lng - lon + 540) % 360) - 180;
    const distance = Math.hypot(y - lat, dx * Math.cos((lat * Math.PI) / 180)) * 111.2;
    if (distance > (water ? 12 : 50) || (best && distance > best.distance)) continue;
    if (!best || distance < best.distance) best = { lat: y, lon: lng, distance, points: [] };
    if (best.lat !== y || best.lon !== lng) continue;
    const point = { time, value: +h.toFixed(2) };
    if (!water) {
      if (valid(period, 60) && period > 0) point.period = +period.toFixed(1);
      if (valid(dir, 360) && h > 0) point.dir = Math.round(dir);
      if (valid(swell, 40)) {
        point.swell = +swell.toFixed(2);
        if (swell > 0 && valid(swellPeriod, 60) && swellPeriod > 0)
          point.swellPeriod = +swellPeriod.toFixed(1);
        if (swell > 0 && valid(swellDir, 360)) point.swellDir = Math.round(swellDir);
      }
    }
    best.points.push(point);
  }
  if (best) best.distance = +best.distance.toFixed(1);
  return best;
}

export async function oceanForecast({ request, waitUntil }, kind, lat, lon) {
  const reply = (data, status = 200) => Response.json(data, { headers, status });
  if (lat === null || lon === null || !['waves', 'water'].includes(kind)) return reply(null, 400);
  const y = Number(lat),
    x = Number(lon),
    now = Date.now();
  if (kind === 'waves' && Math.abs(y) > 77.5) return reply(null);
  const query = subset(kind, y, x, now);
  const cache = globalThis.caches?.default;
  const key = new Request(
    new URL('/api/marine-weather/forecast?grid=' + encodeURIComponent(query), request.url),
  );
  try {
    let source = await cache?.match(key);
    if (!source) {
      source = await fetch(base + query.replaceAll('[', '%5B').replaceAll(']', '%5D'), {
        headers: { 'User-Agent': 'NaviTraining/1.0 (https://navi.training)' },
        signal: AbortSignal.timeout(14000),
      });
      if (!source.ok) throw Error('Ocean subset unavailable');
      const body = await source.text();
      if (!body.startsWith('time,')) return reply(null, 503);
      source = new Response(body, {
        headers: { 'Cache-Control': 'public, max-age=' + (kind === 'water' ? 10800 : 1800) },
      });
      if (cache) waitUntil(cache.put(key, source.clone()));
    }
    return reply(nearestSeries(await source.text(), kind, y, x, now));
  } catch {
    return reply(null, 503);
  }
}
