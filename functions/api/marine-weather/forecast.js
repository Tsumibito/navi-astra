import { noaaExtremes } from '../../../src/lib/marine/noaa.mjs';
import { medForecast } from '../../../src/lib/marine/med.mjs';
import { forecastCoordinate, marineForecast } from '../../../src/lib/marine/forecast.mjs';
import { oceanForecast } from '../../../src/lib/marine/ocean.mjs';

export function onRequestGet(context) {
  const { searchParams } = new URL(context.request.url);
  const lat = forecastCoordinate(searchParams.get('lat'), 90);
  const lon = forecastCoordinate(searchParams.get('lon'), 180);
  const sea = searchParams.get('sea');
  if (sea === 'hilo') return noaaExtremes(context, searchParams.get('station'));
  if (sea === 'med') return medForecast(context, lat, lon);
  return sea ? oceanForecast(context, sea, lat, lon) : marineForecast(context, lat, lon);
}
