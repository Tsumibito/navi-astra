import { near, stationsById } from '@neaps/tide-database';
import tzLookup from 'tz-lookup';

export type MarinePoint = { title: string; lat: number; lon: number };

const naplesStation = { id: 'ticon/napoli-nap-ita-ispra', radius: 25 };

const verifiedStations: Record<string, { id: string; radius?: number }> = {
  'la-rochelle': { id: 'ticon/la_rochelle_la_pallice-34-fra-refmar' },
  'ile-de-re': { id: 'ticon/la_rochelle_la_pallice-34-fra-refmar' },
  'ile-d-aix': { id: 'ticon/ile_d_aix-189-fra-refmar' },
  'ile-d-oleron': { id: 'ticon/ile_d_aix-189-fra-refmar' },
  'phuket-phang-nga': { id: 'ticon/ko_taphao_noi-148-tha-uhslc_fd', radius: 32 },
  'gulf-of-naples': naplesStation,
  procida: naplesStation,
  pozzuoli: naplesStation,
};

type CatalogueStation = NonNullable<ReturnType<typeof stationsById.get>>;
const supportsGraph = (station: CatalogueStation) =>
  station.type === 'reference' && station.license.commercial_use &&
  station.harmonic_constituents.length > 0 && Number.isFinite(station.datums.MSL);

export function marineTimeZone({ lat, lon }: MarinePoint) {
  return tzLookup(lat, lon);
}

export function tideStation(point: MarinePoint, placeId?: string) {
  const preferred = placeId ? verifiedStations[placeId] : undefined;
  const nearby = near({
    lat: point.lat, lon: point.lon, maxDistance: preferred?.radius ?? 20,
    filter: station => supportsGraph(station) && (!preferred || station.id === preferred.id),
  });
  const result = nearby[0];
  if (!result) return null;
  const [station, distance] = result;
  const { id, name, timezone, latitude, longitude, continent, country, source, attribution,
    chart_datum, harmonic_constituents } = station;
  // Use the documented chart datum where one exists. Otherwise use mean sea level.
  const datum = chart_datum && Number.isFinite(station.datums[chart_datum]) ? chart_datum : 'MSL';
  const datums = Object.fromEntries([...new Set(['MSL', datum])].map(key => [key, station.datums[key]]));
  return {
    notice: attribution,
    distance,
    datum,
    station: { id, name, timezone, latitude, longitude, continent, country, source, chart_datum: datum,
      harmonic_constituents, datums, type: 'reference' as const, disclaimers: '' },
  };
}

export const charenteForecast = ['Météo-France', 'https://meteofrance.com/meteo-marine'] as const;
export const charenteTides = ['Port de La Rochelle', 'https://www.portlarochelle.com/hauteur-deau/'] as const;
export const frenchTides = ['Shom', 'https://maree.shom.fr/'] as const;
export const greekForecast = ['HNMS', 'https://emy.gr/en/sailing'] as const;
export const alimosPoint = {
  lat: 37.91401, lon: 23.69997,
  titles: ['Марина Алимос', 'Марина Алімос', 'Alimos Marina'],
} as const;
export const phuketTides = ['Ao Po Grand Marina · Royal Thai Navy', 'https://aopograndmarina.com/'] as const;
export const spanishTides = ['Puertos del Estado · PORTUS', 'https://portus.puertos.es/'] as const;
export const italianTides = ['ISPRA · Rete Mareografica Nazionale', 'https://www.mareografico.it/'] as const;
export const ukTides = ['UK Hydrographic Office · EasyTide', 'https://easytide.admiralty.co.uk/'] as const;
export const greekSeaLevel = ['HNHS', 'https://hnhs.gr/en/online-services/national-tide-gauge-network/'] as const;
