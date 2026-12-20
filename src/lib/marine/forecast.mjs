const hour = 3600000;
const metresPerSecondToKnots = 1.943844;
const responseHeaders = { 'X-Robots-Tag': 'noindex' };

export function forecastCoordinate(value, maximum) {
  if (value === null || !/^-?\d{1,3}(?:\.\d{1,4})?$/.test(value)) return null;
  const number = Number(value);
  return Math.abs(number) <= maximum ? (number === 0 ? 0 : number).toFixed(2) : null;
}

export async function marineForecast({ request, waitUntil }, lat, lon, legacy = false) {
  if (lat === null || lon === null) {
    return Response.json({ error: 'Invalid forecast coordinates' }, { status: 400, headers: responseHeaders });
  }
  const query = new URLSearchParams({ lat, lon });
  const path = legacy ? '/api/marine-weather/alimos' : `/api/marine-weather/forecast?${query}`;
  const key = new Request(new URL(legacy ? path : `${path}&v=3`, request.url));
  const cache = globalThis.caches?.default;

  const send = response => {
    const copy = new Response(response.body, response);
    copy.headers.set('Cache-Control', 'private, no-store');
    return copy;
  };
  try {
    const cached = await cache?.match(key);
    if (cached) return send(cached);
    const upstream = new URL(`https://api.met.no/weatherapi/locationforecast/2.0/${legacy ? 'compact' : 'complete'}?${query}`);
    const response = await fetch(upstream, {
      headers: { 'User-Agent': 'NaviTraining/1.0 (https://navi.training)' },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) throw new Error('MET Norway forecast unavailable');

    const { meta, timeseries } = (await response.json()).properties;
    const now = Date.now();
    const normalize = ({ time, data }, includeDetails = false) => {
      const { wind_speed, wind_speed_of_gust, wind_from_direction, air_temperature, air_pressure_at_sea_level } = data.instant.details;
      if (![wind_speed, wind_from_direction, air_temperature].every(Number.isFinite)) return [];
      const wind = Math.round(wind_speed * metresPerSecondToKnots);
      const point = { time, wind, direction: wind_from_direction, temperature: Math.round(air_temperature) };
      if (Number.isFinite(wind_speed_of_gust) && wind_speed_of_gust >= wind_speed) {
        point.gust = Math.round(wind_speed_of_gust * metresPerSecondToKnots);
      }
      if (includeDetails) {
        if (Number.isFinite(air_pressure_at_sea_level)) point.pressure = air_pressure_at_sea_level;
        const rain = data.next_1_hours?.details?.precipitation_amount;
        if (Number.isFinite(rain)) point.rain = rain;
      }
      return [point];
    };
    const points = timeseries
      .filter(({ time }) => Date.parse(time) >= now && Date.parse(time) < now + 24 * hour)
      .filter((_, index) => index % 3 === 0)
      .flatMap(row => normalize(row));
    const timeline = legacy ? undefined : timeseries
      .filter(({ time }) => Date.parse(time) >= Math.floor(now / hour) * hour && Date.parse(time) < now + 5 * 24 * hour)
      .flatMap(row => normalize(row, true));
    if (!points.length || !Number.isFinite(Date.parse(meta.updated_at))) throw new Error('Missing forecast');
    const expires = Date.parse(response.headers.get('Expires') ?? '');
    const age = Number.isFinite(expires) ? Math.max(0, Math.floor((expires - now) / 1000)) : 300;
    const result = Response.json({ updated: meta.updated_at, points, timeline }, {
      headers: { ...responseHeaders, 'Cache-Control': `public, max-age=${Math.min(age, 300)}, s-maxage=${age}` },
    });
    if (cache && age > 0) waitUntil(cache.put(key, result.clone()));
    return send(result);
  } catch {
    return Response.json({ error: 'Forecast temporarily unavailable' }, {
      status: 503,
      headers: { ...responseHeaders, 'Cache-Control': 'no-store' },
    });
  }
}
