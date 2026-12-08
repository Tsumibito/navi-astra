export type ForecastPoint = { time: string; wind: number; direction: number; temperature: number; gust?: number; pressure?: number; rain?: number };

const hour = 3_600_000;

export function weatherDays(points: ForecastPoint[], timeZone: string, now: number) {
  const localDate = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const today = localDate.format(now);
  const dates = new Map<string, ForecastPoint[]>();
  for (const point of points) {
    const time = Date.parse(point.time);
    if (!Number.isFinite(time) || time < Math.floor(now / hour) * hour) continue;
    const key = localDate.format(time);
    const day = dates.get(key);
    if (day) day.push(point);
    else dates.set(key, [point]);
  }
  const days = [...dates].slice(0, dates.has(today) ? 5 : 4).map(([key, readings]) => {
    const temperature = readings.map(point => point.temperature);
    const wind = readings.map(point => point.wind);
    const gusts = readings.flatMap(point => point.gust === undefined ? [] : [point.gust]);
    const pressure = readings.flatMap(point => point.pressure === undefined ? [] : [point.pressure]);
    const origin = Date.parse(readings[0].time);
    return {
      key,
      date: origin,
      intervals: key === today ? readings.filter(point => (Date.parse(point.time) - origin) % (3 * hour) === 0) : [],
      temperatureMin: Math.min(...temperature), temperatureMax: Math.max(...temperature),
      windMin: Math.min(...wind), windMax: Math.max(...wind),
      gust: gusts.length ? Math.max(...gusts) : undefined,
      pressure: pressure.length ? pressure.reduce((sum, value) => sum + value, 0) / pressure.length : undefined,
    };
  });
  return days;
}
