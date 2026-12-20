import { newGuides, locationPath, symbols } from '~/lib/coast-guides.mjs';
import type { APIRoute, GetStaticPaths } from 'astro';
import { geographyHref, geographyText } from '~/lib/localized-geography.mjs';
import { isTranslatedLocale, siteLocales, type SiteLocale } from '~/lib/site-locales.mjs';
import { basinEntry, countryEntry, destinationInBasin, greekRegionEntries, guideEntries } from '~/data/geography/sailing-atlas';
import { greeceRegionIds } from '~/data/geography/greece-regions';
import mapInputs from '~/data/geography/greece-region-map-inputs.json';
import { laRochelleStops } from '~/data/geography/la-rochelle-stops';
import { transportHubIds } from '~/data/geography/transport-hubs.mjs';
import { transportMapPoint } from '~/data/geography/transport-guide';
import { charentePlaces } from '~/data/geography/charente-places';
import { mallorcaPlaces } from '~/data/geography/mallorca';
import { standAloneMooringKind } from '~/data/geography/marina-planning';
import { marinaPlanningById } from '~/data/geography/marina-planning-records';
import { naplesPorts } from '~/data/geography/naples-ports';
import { regionalHarbours } from '~/data/geography/regional-harbours';
import { rivieraHarbours } from '~/data/geography/riviera-harbours';
import { hrefFor, labelFor, locales, mapData, type PilotLocale } from '~/data/geography/saronic-guide';
import { solentPorts } from '~/data/geography/solent';
import type { SailingMapPoint } from '~/lib/sailing-interactive-map';
import {
  charentePlacePath, laRochelleStopPath, mallorcaPlaceIds, mallorcaPlacePath, naplesPlaceIds, naplesPlacePath,
  regionalPlaceIds, regionalPlacePath, rivieraPlaceIds, rivieraPlacePath, solentPlaceIds, solentPlacePath,
  sailingBasinIds, sailingCoastRoutes, sailingCountryIds, worldGuideIds,
} from '~/lib/world-sailing-paths.mjs';

export const getStaticPaths = (() => siteLocales.map(locale => ({ params: { locale }, props: { locale } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ locale: SiteLocale }> = ({ props: { locale: edition } }) => {
  const locale: PilotLocale = isTranslatedLocale(edition) ? 'en' : edition;
  const language = locales.indexOf(locale);
  const items: Pick<SailingMapPoint, 'title' | 'lon' | 'lat' | 'href' | 'kind'>[] = [];
  const add = ({ name, point: [lon, lat], kind }: { name: readonly string[]; point: readonly number[]; kind?: SailingMapPoint['kind'] }, href: string) =>
    items.push({ title: name[language], lon, lat, href, kind: kind ?? 'harbour' });

  for (const [region, ids] of Object.entries(regionalPlaceIds)) {
    const { places } = regionalHarbours[region as keyof typeof regionalHarbours];
    for (const id of ids) {
      const place = places[id];
      add({ ...place, kind: place.kind ?? standAloneMooringKind(marinaPlanningById[id]) }, regionalPlacePath(locale, region, id));
    }
  }
  for (const id of rivieraPlaceIds) add(rivieraHarbours[id], rivieraPlacePath(locale, id));
  for (const id of mallorcaPlaceIds) add(mallorcaPlaces[id], mallorcaPlacePath(locale, id));
  for (const id of naplesPlaceIds) add(naplesPorts[id], naplesPlacePath(locale, id));
  for (const id of solentPlaceIds) add(solentPorts[id], solentPlacePath(locale, id));
  for (const [id, guide] of Object.entries(charentePlaces)) {
    const stop = guide.stops.find(stop => stop.kind === 'harbour');
    if (stop) add({ name: guide.name, point: stop.point, kind: 'region' }, charentePlacePath(locale, id));
  }
  for (const [id, stop] of Object.entries(laRochelleStops)) {
    add({ name: stop.title, point: stop.point, kind: id === 'marche-central' ? 'sight' : 'harbour' },
      laRochelleStopPath(locale, id));
  }
  for (const id of transportHubIds) {
    const { lon, lat, title, href, kind } = transportMapPoint(locale, id);
    items.push({ lon, lat, title, href, kind });
  }
  for (const { lon, lat, title, href } of sailingBasinIds.map(id => basinEntry(locale, id))) {
    items.push({ lon, lat, title, href, kind: 'basin' });
  }
  const regions = [
    ...guideEntries(locale, worldGuideIds),
    ...sailingCountryIds.map(id => countryEntry(locale, id)),
    ...sailingCoastRoutes.map(({ basin, country }) => destinationInBasin(locale, country, basin)),
    ...greekRegionEntries(locale).map(({ title, href }, i) => {
      const [lon, lat] = i === 0 ? [23.68, 37.9] : mapInputs.regions[greeceRegionIds[i - 1]].points.find(point => point[4] === 'port')!;
      return { title, href, lon: Number(lon), lat: Number(lat) };
    }),
  ];
  for (const { lon, lat, title, href } of regions) {
    items.push({ lon, lat, title, href, kind: 'region' });
  }
  for (const id of ['alimos', 'aegina', 'poros', 'hydra'] as const) {
    const [lon, lat] = mapData.locations[id];
    items.push({ title: labelFor(id, locale), lon, lat, href: hrefFor(id, locale), kind: 'harbour' });
  }
  for (const {place} of newGuides) {
    items.push({title:place.name,lon:place.lon,lat:place.lat,kind:symbols[place.kind as keyof typeof symbols] as SailingMapPoint['kind'],href:locationPath(locale,place)});
  }
  const localized = isTranslatedLocale(edition) ? items.map(point => ({
    ...point,
    title: geographyText(point.title, edition),
    href: geographyHref(point.href, edition),
  })) : items;
  return Response.json([...new Map(localized.map(point => [point.href, point])).values()]);
};
