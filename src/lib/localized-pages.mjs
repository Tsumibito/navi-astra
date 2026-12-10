import french from '../data/i18n/core-fr.json' with { type: 'json' };
import german from '../data/i18n/core-de.json' with { type: 'json' };
import frenchEditorial from '../data/i18n/editorial-fr.json' with { type: 'json' };
import { editorialPayload as payload, editorialSections } from './translated-editorial.mjs';
import germanEditorial from '../data/i18n/editorial-de.json' with { type: 'json' };

/** @typedef {{label: string, href: string}} LocalizedLink */
/** @typedef {{title: string, paragraphs: string[], links?: LocalizedLink[]}} LocalizedSection */
/** @typedef {{title: string, description: string, eyebrow: string, sections: LocalizedSection[], cta?: string}} LocalizedCopy */
/** @typedef {LocalizedCopy & {source: string, slug: string}} EditorialCopy */
/** @typedef {LocalizedCopy & {locale: 'fr' | 'de', source: string, section: string, path: string, route: string}} LocalizedPage */

const core = { fr: french, de: german };
const editorial = /** @type {Record<'fr'|'de', EditorialCopy[]>} */ ({ fr: frenchEditorial, de: germanEditorial });

/** @type {LocalizedPage[]} */
export const localizedPages = [];

for (const locale of /** @type {const} */ (['fr', 'de'])) {
  for (const [section, copy] of Object.entries(core[locale])) {
    localizedPages.push({ ...copy, locale, section, source: `/en/${section}/`, path: section, route: `/${locale}/${section}/` });
  }
  for (const copy of editorial[locale]) {
    const [, , section] = copy.source.split('/');
    const path = `${section}/${copy.slug}`;
    localizedPages.push({ ...copy, locale, section, path, route: `/${locale}/${path}/` });
  }
}

const replacedRoutes = new Set(payload.entries.filter(entry => entry.locale === 'fr' || entry.locale === 'de').map(entry => entry.route));
export const localizedLandingPages = localizedPages.filter(page =>
  page.path === page.section ? !editorialSections.has(page.section) : !replacedRoutes.has(page.route)
);

const ownRoutes = new Map(localizedPages.map(page => [page.route, page]));
const bySource = new Map();
const publishedEntries = new Map(payload.entries.map(entry => [entry.route, entry]));
for (const page of localizedPages) {
  const versions = bySource.get(page.source) ?? {};
  versions[page.locale] = page.route;
  bySource.set(page.source, versions);
}

/** @param {string} route */
export function localizedLanguageHrefs(route, hrefs = {}) {
  const page = ownRoutes.get(route);
  const candidates = [page?.source, hrefs.en, route.replace(/^\/(ru|ua)\//, '/en/')].filter(Boolean);
  const sourceRoute = candidates.map(path => path.endsWith('/') ? path : path + '/').find(path => bySource.has(path));
  if (!sourceRoute) return hrefs;

  const source = publishedEntries.get(sourceRoute);
  const original = source
    ? Object.fromEntries(payload.entries.filter(entry => entry.kind === source.kind && entry.id === source.id)
        .map(entry => [entry.locale === 'uk' ? 'ua' : entry.locale, entry.route]))
    : {
        ru: sourceRoute === '/en/home/' ? '/' : sourceRoute.replace(/^\/en\//, '/ru/'),
        ua: sourceRoute.replace(/^\/en\//, '/ua/'),
        en: sourceRoute,
      };
  return { ...original, ...hrefs, ...bySource.get(sourceRoute) };
}
