import { near, stationsById } from '@neaps/tide-database';
import tzLookup from 'tz-lookup';

export type MarinePoint = { country?: string; title: string; lat: number; lon: number };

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

// Regional comparison only. Match both the reviewed harbour and the specific gauge.
const regionalGauges = new Map<string,string>([
  ['42.257,3.179', 'ticon/port_vendres-75-fra-refmar'], // Roses
  ['42.341,3.201', 'ticon/port_vendres-75-fra-refmar'], // Club Nàutic Port de la Selva
  ['44.016,8.193', 'ticon/imperia-imp-ita-ispra'], // Alassio
  ['44.353,8.565', 'ticon/genova-gen-ita-ispra'], // Varazze
  ['44.302,9.213', 'ticon/genova-gen-ita-ispra'], // Portofino
  ['44.329,9.216', 'ticon/genova-gen-ita-ispra'], // Santa Margherita Ligure
  ['44.345,9.225', 'ticon/genova-gen-ita-ispra'], // Rapallo
  ['44.335,9.212', 'ticon/genova-gen-ita-ispra'], // Marina di Santa Margherita Ligure
  ['40.626,14.488', 'ticon/salerno-sal-ita-ispra'], // Positano
  ['40.177,15.027', 'ticon/palinuro-pal-ita-ispra'], // Acciaroli
  ['40.172,15.112', 'ticon/palinuro-pal-ita-ispra'], // Casal Velino
  ['37.733,15.212', 'ticon/catania-cat-ita-ispra'], // Riposto
  ['40.913,8.702', 'ticon/porto_torres-por-ita-ispra'], // Castelsardo
  ['45.679,13.378', 'ticon/trieste-829-ita-uhslc_fd'], // Grado
  ['39.544,2.384', 'ticon/palma-palm-esp-ieo'], // Port d’Andratx
  ['42.131,8.597', 'ticon/ajaccio_aspretto-300-fra-refmar'], // Cargèse Harbour
  ['41.676,8.898', 'ticon/ajaccio_aspretto-300-fra-refmar'], // Propriano Marina
  ['41.712,8.800', 'ticon/ajaccio_aspretto-300-fra-refmar'], // Porto Pollo
  ['45.439,13.515', 'ticon/trieste-829-ita-uhslc_fd'], // Umag
  ['45.505,13.597', 'ticon/trieste-829-ita-uhslc_fd'], // Marina Portorož
  ['43.326,16.448', 'ticon/split-spl-hrv-eseas'], // Milna · Brač
  ['43.398,16.205', 'ticon/split-spl-hrv-eseas'], // Maslinica · Martinis Marchi
  ['43.174,5.614', 'ticon/marseille-524-fra-refmar'], // La Ciotat
  ['43.082,6.158', 'ticon/toulon-68-fra-refmar'], // Hyères
  ['43.004,6.202', 'ticon/toulon-68-fra-refmar'], // Porquerolles
  ['43.170,6.536', 'ticon/port_ferreol-847-fra-refmar'], // Cavalaire-sur-Mer
  ['40.768,14.027', 'ticon/napoli-nap-ita-ispra'], // Procida
  ['40.748,14.004', 'ticon/napoli-nap-ita-ispra'], // Chiaiolella
  ['40.746,13.937', 'ticon/napoli-nap-ita-ispra'], // Ischia Porto
  ['40.717,14.472', 'ticon/napoli-nap-ita-ispra'], // Castellammare di Stabia
  ['40.640,14.403', 'ticon/napoli-nap-ita-ispra'], // Marina di Cassano
  ['40.630,14.378', 'ticon/napoli-nap-ita-ispra'], // Sorrento
  ['40.609,14.334', 'ticon/napoli-nap-ita-ispra'], // Massa Lubrense
  ['36.600,30.573', 'ticon/antalya-ant-tur-eseas'], // G-Marina Kemer
  ['38.508,-0.218', 'ticon/alicante_i-ali-esp-da_mm'], // Villajoyosa
  ['38.109,-0.645', 'ticon/alicante_i-ali-esp-da_mm'], // Guardamar Marina de las Dunas
  ['36.542,-4.617', 'ticon/malaga-mala-esp-ieo'], // Puerto Deportivo de Fuengirola
]);

type CatalogueStation = NonNullable<ReturnType<typeof stationsById.get>>;
const supportsGraph = (station: CatalogueStation) =>
  station.type === 'reference' && station.license.commercial_use &&
  station.harmonic_constituents.length > 0 && Number.isFinite(station.datums.MSL);

export function marineTimeZone({ lat, lon, country }: MarinePoint) {
  // Coarse lookup polygons assign several Cuban cays to the Bahamas.
  if (country === 'cuba') return 'America/Havana';
  return tzLookup(lat, lon);
}

export function tideStation(point: MarinePoint, placeId?: string) {
  const preferred = placeId ? verifiedStations[placeId] : undefined;
  const nearby = near({
    lat: point.lat, lon: point.lon, maxDistance: preferred?.radius ?? 20,
    filter: station => supportsGraph(station) && (!preferred || station.id === preferred.id),
  });
  const regional = !nearby.length && !preferred ? regionalGauges.get(point.lat.toFixed(3)+','+point.lon.toFixed(3)) : undefined;
  const result = nearby[0] ?? (regional ? near({
    lat: point.lat, lon: point.lon, maxDistance: 30,
    filter: station => station.id === regional && supportsGraph(station) &&
      !!station.chart_datum && Number.isFinite(station.datums[station.chart_datum]),
  })[0] : undefined);
  if (!result) return null;
  const [station, distance] = result;
  const { id, name, timezone, latitude, longitude, continent, country, source, attribution,
    chart_datum, harmonic_constituents } = station;
  // Use the documented chart datum where one exists. Otherwise use mean sea level.
  const datum = chart_datum && Number.isFinite(station.datums[chart_datum]) ? chart_datum : 'MSL';
  const datums = Object.fromEntries([...new Set(['MSL', datum])].map(key => [key, station.datums[key]]));
  return {
    regional: Boolean(regional),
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

// Reviewed NOAA subordinate stations with verified MLLW high/low predictions.
const noaa = new Map<string,string>([
  ['47.808,-122.393', 'noaa/9447427'], // Port of Edmonds Marina
  ['34.164,-119.220', 'noaa/9411065'], // Channel Islands Harbor Guest Slips, Oxnard
  ['43.819,-70.102', 'noaa/8417801'], // Harraseeket Yacht Club, South Freeport
  ['48.063,-123.041', 'noaa/9444555'], // John Wayne Marina, Sequim Bay
  ['31.855,-116.621', 'noaa/TWC0403'], // Cruiseport Marina, Ensenada
  ['31.863,-116.662', 'noaa/TWC0403'], // Hotel Coral & Marina, Ensenada
  ['31.860,-116.627', 'noaa/TWC0403'], // Baja Naval Boatyard & Marina
  ['20.874,-156.678', 'noaa/TPT2799'], // Lāhainā Small Boat Harbor
  ['20.635,-156.496', 'noaa/1615202'], // Molokini day-use moorings
  ['20.653,-156.450', 'noaa/1615202'], // Mākena day-use moorings
  ['19.671,-156.024', 'noaa/1617846'], // Honokōhau Small Boat Harbor
  ['19.479,-155.932', 'noaa/1618021'], // Kealakekua Bay day-use moorings
  ['19.635,-155.993', 'noaa/1617846'], // Kailua Bay day-use moorings
  ['21.086,-157.249', 'noaa/1613226'], // Hale O Lono Harbor
  ['24.658,-81.506', 'noaa/8724332'], // Cudjoe Gardens Marina And Dive Center
  ['24.916,-80.640', 'noaa/8723813'], // Bayside Marina, Islamorada
  ['24.849,-80.738', 'noaa/8723862'], // Caloosa Cove Resort & Marina
  ['25.011,-80.520', 'noaa/8723747'], // Mangrove Marina
  ['38.458,-77.383', 'noaa/8634858'], // Aquia Harbour Marina
  ['34.186,-119.226', 'noaa/9411065'], // Seabridge Marina
  ['34.188,-119.231', 'noaa/9411065'], // Westport Marina, Oxnard
 ]);
export function noaaStation(point: MarinePoint) {
  const id = noaa.get(point.lat.toFixed(3)+','+point.lon.toFixed(3));
  if (!id) return;
  const match=near({lat:point.lat,lon:point.lon,maxDistance:6,filter:s=>s.id===id && s.license.commercial_use && s.chart_datum==='MLLW'})[0];
  if (!match) return;
  const [station,distance]=match;
  return {id:id.slice(5),name:station.name,distance,timezone:station.timezone};
}

export function hasTideData(point:MarinePoint,placeId?:string,alternatives:MarinePoint[]=[]){
  return Boolean(tideStation(point,placeId) || noaaStation(point) || alternatives.some(p=>tideStation(p,placeId)));
}
