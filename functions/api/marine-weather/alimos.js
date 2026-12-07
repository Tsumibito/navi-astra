const upstream = 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=37.91&lon=23.70';

export async function onRequestGet({ request, waitUntil }) {
  // One fixed location, with all query variants sharing the same cached response.
  const key = new Request(new URL('/api/marine-weather/alimos', request.url));
  const cache = caches.default;
  const cached = await cache.match(key);
  if (cached) return cached;

  try {
    const response = await fetch(upstream, {
      headers: { 'User-Agent': 'NaviTraining/1.0 (https://navi.training)' },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error('MET Norway forecast unavailable');

    const { meta, timeseries } = (await response.json()).properties;
    const inHours = 60 * 60 * 1000;
    const now = Date.now();
    const points = timeseries
      .filter(({ time }) => Date.parse(time) >= now && Date.parse(time) < now + 24 * inHours)
      .filter((_, index) => index % 3 === 0)
      .flatMap(({ time, data }) => {
        const { wind_speed, wind_from_direction, air_temperature } = data.instant.details;
        if (![wind_speed, wind_from_direction, air_temperature].every(Number.isFinite)) return [];
        return [{
          time, wind: Math.round(wind_speed * 1.943844),
          direction: wind_from_direction, temperature: Math.round(air_temperature),
        }];
      });
    if (!points.length || !Number.isFinite(Date.parse(meta.updated_at))) throw new Error('Missing forecast');
    const expires = Date.parse(response.headers.get('Expires') ?? '');
    const age = Number.isFinite(expires) ? Math.max(0, Math.floor((expires - now) / 1000)) : 300;
    const result = Response.json({ updated: meta.updated_at, points }, {
      headers: {
        'Cache-Control': `public, max-age=${Math.min(age, 300)}, s-maxage=${age}`,
        'X-Robots-Tag': 'noindex',
      },
    });
    if (age > 0) waitUntil(cache.put(key, result.clone()));
    return result;
  } catch {
    return Response.json({ error: 'Forecast temporarily unavailable' }, {
      status: 503,
      headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
    });
  }
}
