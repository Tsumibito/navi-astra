// NOAA subordinate stations provide extrema only. No interpolation between events.
const approved = new Set([
  '1613226',
  '1615202',
  '1617846',
  '1618021',
  '8417801',
  '8634858',
  '8723747',
  '8723813',
  '8723862',
  '8724332',
  '9411065',
  '9444555',
  '9447427',
  'TPT2799',
  'TWC0403',
]);
const day = 86400000;
export async function noaaExtremes({ request, waitUntil }, station, now = Date.now()) {
  const send = (data, status = 200) =>
    Response.json(data, {
      status,
      headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' },
    });
  if (!approved.has(station)) return send(null, 400);
  const date = (n) => new Date(now + n * day).toISOString().slice(0, 10).replaceAll('-', '');
  const key = new Request(
    new URL('/api/marine-weather/forecast?noaa=' + station + '&date=' + date(0), request.url),
  );
  const cache = globalThis.caches?.default;
  try {
    const hit = await cache?.match(key);
    if (hit) return send(await hit.json());
    const url =
      'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&application=NaviTraining&begin_date=' +
      date(-1) +
      '&end_date=' +
      date(7) +
      '&datum=MLLW&station=' +
      station +
      '&time_zone=gmt&units=metric&interval=hilo&format=json';
    const response = await fetch(url, { signal: AbortSignal.timeout(8500) });
    if (!response.ok) throw Error();
    const events = (await response.json()).predictions.flatMap(({ t, v, type }) => {
      const at = Date.parse(t.replace(' ', 'T') + ':00Z');
      return (type === 'H' || type === 'L') &&
        v != null &&
        String(v).trim() !== '' &&
        Number.isFinite(+v) &&
        Number.isFinite(at)
        ? [{ at, height: +v, high: type === 'H' }]
        : [];
    });
    if (!events.length) throw Error();
    if (cache)
      waitUntil(
        cache.put(key, Response.json(events, { headers: { 'Cache-Control': 'public, max-age=21600' } })),
      );
    return send(events);
  } catch {
    return send(null, 503);
  }
}
