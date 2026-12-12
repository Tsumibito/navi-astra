import type { APIRoute, GetStaticPaths } from 'astro';
import { geographyHref, geographyText } from '~/lib/localized-geography.mjs';
import { isTranslatedLocale, siteLocales, type SiteLocale } from '~/lib/site-locales.mjs';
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
} from '~/lib/world-sailing-paths.mjs';

export const getStaticPaths = (() => siteLocales.map(locale => ({ params: { locale }, props: { locale } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ locale: SiteLocale }> = ({ props: { locale: edition } }) => {
  const locale: PilotLocale = isTranslatedLocale(edition) ? 'en' : edition;
  const language = locales.indexOf(locale);
  const items: Pick<SailingMapPoint, 'title' | 'lon' | 'lat' | 'href' | 'kind'>[] = [];
  const add = ({ name, point: [lon, lat], kind }: { name: readonly string[]; point: readonly number[]; kind?: SailingMapPoint['kind'] }, href: string) =>
    items.push({ title: name[language], lon, lat, href, kind });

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
    if (stop) add({ name: guide.name, point: stop.point }, id === 'la-rochelle' ? laRochelleStopPath(locale, 'les-minimes') : charentePlacePath(locale, id));
  }
  for (const id of ['alimos', 'aegina', 'poros', 'hydra'] as const) {
    const [lon, lat] = mapData.locations[id];
    items.push({ title: labelFor(id, locale), lon, lat, href: hrefFor(id, locale) });
  }
  return Response.json(isTranslatedLocale(edition) ? items.map(point => ({
    ...point,
    title: geographyText(point.title, edition),
    href: geographyHref(point.href, edition),
  })) : items);
};
