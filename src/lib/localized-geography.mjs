import { newGuides, locationPath } from './coast-guides.mjs';
import french from '../data/i18n/geography-fr.json' with { type: 'json' };
import german from '../data/i18n/geography-de.json' with { type: 'json' };
import frenchPreviews from '../data/i18n/editorial-fr.json' with { type: 'json' };
import germanPreviews from '../data/i18n/editorial-de.json' with { type: 'json' };
import { localizeEditorialHref } from './translated-editorial.mjs';

/** @type {Record<'fr' | 'de', {pages: string[], copy: Record<string, string>, links: Record<string, string>}>} */
const editions = { fr: french, de: german };
const previews = { fr: frenchPreviews, de: germanPreviews };

export const localizedGeographyPages = Object.entries(editions).flatMap(([locale, edition]) =>
  [...edition.pages, ...['setur','istmarin','d-marin/turkiye'].map(id=>'/en/sailing-regions/marina-networks/'+id+'/'), ...newGuides.map(({ place }) => locationPath('en', place))].map(source => {
    if (!/^\/en\/(?:sailing-regions|greece-sailing|yacht-charter|yacht-routes)\/(?:[a-z0-9-]+\/)*$/.test(source)) {
      throw new Error(`Invalid sailing guide source route: ${source}`);
    }
    const preview = previews[locale].find(page => page.source === source);
    const route = preview ? `/${locale}/sailing-regions/${preview.slug}/` : source.replace(/^\/en\//, `/${locale}/`);
    return { source, locale, route, path: route.slice(4, -1) };
  })
);

const pagesByRoute = new Map(localizedGeographyPages.map(page => [page.route, page]));
const pagesBySource = new Map();
for (const page of localizedGeographyPages) {
  const versions = pagesBySource.get(page.source) ?? {};
  versions[page.locale] = page.route;
  pagesBySource.set(page.source, versions);
}
if (pagesByRoute.size !== localizedGeographyPages.length) {
  throw new Error('Duplicate translated sailing guide route');
}

export function translatedGeographyPage(route) {
  return pagesByRoute.get(route);
}

export function geographyAlternates(source) {
  return pagesBySource.get(source) ?? {};
}

export function geographyText(value, locale) {
  if (typeof value !== 'string') return value;
  const copy = editions[locale].copy;
  const key = value.trim();
  return Object.hasOwn(copy, key) ? copy[key] : value;
}

export function geographyHref(value, locale) {
  if (typeof value !== 'string') return value;
  const links = editions[locale]?.links;
  if (links && Object.hasOwn(links, value)) return links[value];
  const match = /^(https:\/\/navi\.training)?(\/en\/[^?#]*)([?#].*)?$/.exec(value);
  if (!match) return value;
  const route = match[2].replace(/\/?$/, '/');
  const localized = pagesBySource.get(route)?.[locale];
  if (localized) return (match[1] ?? '') + localized + (match[3] ?? '');
  return localizeEditorialHref(value, locale);
}
