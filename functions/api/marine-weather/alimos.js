import { marineForecast } from '../../../src/lib/marine/forecast.mjs';

export function onRequestGet(context) {
  return marineForecast(context, '37.91', '23.70', true);
}
