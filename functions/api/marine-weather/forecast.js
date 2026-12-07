import { forecastCoordinate, marineForecast } from '../../../src/lib/marine/forecast.mjs';

export function onRequestGet(context) {
  const { searchParams } = new URL(context.request.url);
  return marineForecast(context,
    forecastCoordinate(searchParams.get('lat'), 90),
    forecastCoordinate(searchParams.get('lon'), 180));
}
