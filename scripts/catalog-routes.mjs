import { newGuides, locationPath } from '../src/lib/coast-guides.mjs';
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { rivieraPlaceIds, rivieraPlacePath, regionalPlaceIds, regionalPlacePath, solentPlaceIds, solentPlacePath, naplesPlaceIds, naplesPlacePath, mallorcaPlaceIds, mallorcaPlacePath, charentePlaceIds, charentePlacePath, laRochelleStopIds, laRochelleStopPath, sailingBasinIds, sailingBasinPath, sailingCoastPath, sailingCoastRoutes, sailingCountryIds, sailingCountryPath, worldGuideIds, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';
import { localizedGeographyPages, translatedGeographyPage } from '../src/lib/localized-geography.mjs';
import { localizedLandingPages } from '../src/lib/localized-pages.mjs';
import { editorialLocales, editorialPayload } from '../src/lib/translated-editorial.mjs';
import greeceRegionMaps from '../src/data/geography/greece-region-maps.json' with { type: 'json' };

import { marinaNetworkPath, marinaNetworkRoutes } from '../src/data/geography/marina-networks.mjs';
import { transportHubIds, transportHubPath } from '../src/data/geography/transport-hubs.mjs';

const ROOT = process.cwd();
export const LOCALES = ['ru', 'ua', 'en'];

export const SEGMENT_TYPE = new Map([
  ['404.html', 'status'],
  ['blog', 'blog'],
  ['tags', 'tags'],
  ['team', 'team'],
  ['encyclopedia', 'encyclopedia'],
  ['cookie-policy', 'legal'],
  ['privacy-policy', 'legal'],
  ['refund-policy', 'legal'],
  ['payment-issue', 'status'],
  ['thank-you-page', 'status'],
  ['charter', 'service'],
  ['inshore-skipper-sail', 'service'],
  ['sailing-school', 'service'],
  ['yacht-delivery', 'service'],
  ['yacht-expertise', 'service'],
  ['yacht-search', 'status'],
  ['charter-offer', 'status'],
  ['search', 'status'],
  ['charter-for-dummies', 'campaign'],
  ['yahting-dlya-vseh', 'campaign'],
  ['home', 'campaign'],
]);

export function normalizeRoute(input) {
  let s = String(input ?? '').trim().replace(/\\/g, '/');
  if (/^https?:\/\//i.test(s)) {
    try { s = new URL(s).pathname; } catch { /* ignore */ }
  }
  s = s.replace(/\/{2,}/g, '/');
  if (!s.startsWith('/') && s.includes('/')) {
    s = s.slice(s.indexOf('/') + 1);
  }
  if (s.endsWith('/index.html') || s === 'index.html') {
    s = s.endsWith('/index.html') ? s.slice(0, -'index.html'.length) : '/';
  }
  if (!s.startsWith('/')) s = '/' + s;
  if (s.endsWith('.html')) return s;
  if (s.length > 1 && !s.endsWith('/')) s += '/';
  return s;
}

export function detectDuplicateOwners(routes) {
  const dups = [];
  for (const [url, { owners }] of Object.entries(routes)) {
    if (owners.length > 1) dups.push({ url, owners });
  }
  return dups.sort((a, b) => a.url.localeCompare(b.url));
}

export function classify(url) {
  const parts = normalizeRoute(url).split('/').filter(Boolean);
  if (parts.length === 0) return 'root';
  const second = [...LOCALES, 'fr', 'de'].includes(parts[0]) ? parts[1] : parts[0];
  return SEGMENT_TYPE.get(second) || 'other';
}

export function isNoindex(url) {
  return classify(url) === 'status';
}

export function addRoute(routes, url, owner) {
  const normalized = normalizeRoute(url);
  if (!routes[normalized]) routes[normalized] = { owners: [], type: classify(normalized) };
  const r = routes[normalized];
  if (!r.owners.includes(owner)) r.owners.push(owner);
}

export async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  const files = [];
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

export async function loadPayload() {
  return editorialPayload;
}

let legalCache = null;
export async function loadLegal() {
  if (!legalCache) {
    legalCache = JSON.parse(await readFile(join(ROOT, 'src/data/legal.json'), 'utf8'));
  }
  return legalCache;
}

export async function collectAstroRoutes(routes) {
  const pages = (await walk('src/pages')).filter((f) => f.endsWith('.astro'));
  for (const file of pages) {
    const rel = relative('src/pages', file).replace(/\\/g, '/');
    if (rel === 'ru/yachts/[id].astro' || rel === '[locale]/yachts/[id].astro') {
      const fleet = JSON.parse(await readFile(join(ROOT, 'public/charter/fleet/fleet.json'), 'utf8'));
      for (const id of new Set(fleet.map(boat => boat.id))) {
        for (const locale of rel.startsWith('ru/') ? ['ru'] : ['en','ua','fr','de']) {
          addRoute(routes, '/'+locale+'/yachts/' + id + '/', 'astro:src/pages/' + rel);
        }
      }
      continue;
    }
    if (rel === '404.astro') continue;
    if (rel === 'index.astro') {
      addRoute(routes, '/', 'astro:src/pages/index.astro');
      continue;
    }
    if (rel === '[...path].astro') continue;
    if (rel === '[locale]/[...localized].astro') {
      for (const page of localizedLandingPages) {
        if (!translatedGeographyPage(page.route)) addRoute(routes, page.route, `astro:src/pages/${rel}`);
      }
      for (const guide of localizedGeographyPages) addRoute(routes, guide.route, `astro:src/pages/${rel}`);
      continue;
    }

    const explicitMatch = rel.match(/^(ru|ua|en|fr|de)\/([^/]+)\.astro$/);
    if (explicitMatch) {
      const [, locale, name] = explicitMatch;
      addRoute(routes, `/${locale}/${name}/`, `astro:src/pages/${rel}`);
      continue;
    }

    if (rel === '[locale]/[status].astro') {
      for (const locale of editorialLocales) {
        for (const status of ['payment-issue', 'thank-you-page']) {
          addRoute(routes, `/${locale}/${status}/`, `astro:src/pages/${rel}`);
        }
      }
      continue;
    }

    if (rel === '[locale]/tools.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/tools/`, `astro:src/pages/${rel}`);
      continue;
    }

    if (rel === '[locale]/search.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/search/`, `astro:src/pages/${rel}`);
      continue;
    }

    if (rel === '[locale]/yacht-search/index.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/yacht-search/`, `astro:src/pages/${rel}`);
      continue;
    }

    if (rel === '[locale]/blog/index.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/blog/`, `astro:src/pages/${rel}`);
      continue;
    }
    if (rel === '[locale]/encyclopedia/index.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/encyclopedia/`, `astro:src/pages/${rel}`);
      continue;
    }
    if (rel === '[locale]/tags/index.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/tags/`, `astro:src/pages/${rel}`);
      continue;
    }
    if (rel === '[locale]/team/index.astro') {
      for (const locale of editorialLocales) addRoute(routes, `/${locale}/team/`, `astro:src/pages/${rel}`);
      continue;
    }

    const localizedStaticRoutes = new Map([
      ['[locale]/yacht-charter/greece/saronic-gulf/index.astro', 'yacht-charter/greece/saronic-gulf'],
      ['[locale]/yacht-charter/greece/athens/index.astro', 'yacht-charter/greece/athens'],
      ['[locale]/yacht-charter/greece/athens/athens-international-airport/index.astro', 'yacht-charter/greece/athens/athens-international-airport'],
      ['[locale]/yacht-charter/greece/athens/alimos-marina/index.astro', 'yacht-charter/greece/athens/alimos-marina'],
      ['[locale]/yacht-routes/greece/saronic-gulf/alimos-aegina-poros-hydra/index.astro', 'yacht-routes/greece/saronic-gulf/alimos-aegina-poros-hydra'],
      ['[locale]/yacht-routes/italy/tuscany/elba-from-scarlino/index.astro', 'yacht-routes/italy/tuscany/elba-from-scarlino'],
      ['[locale]/greece-sailing/index.astro', 'greece-sailing'],
      ['[locale]/sailing-regions/index.astro', 'sailing-regions'],
    ]);
    if (localizedStaticRoutes.has(rel)) {
      const route = localizedStaticRoutes.get(rel);
      for (const locale of LOCALES) addRoute(routes, `/${locale}/${route}/`, `astro:src/pages/${rel}`);
      continue;
    }

    if (rel === '[locale]/yacht-charter/greece/saronic-gulf/[place].astro') {
      for (const locale of LOCALES) {
        for (const place of ['aegina', 'poros', 'hydra', 'sights', 'restaurants']) {
          addRoute(routes, `/${locale}/yacht-charter/greece/saronic-gulf/${place}/`, `astro:src/pages/${rel}`);
        }
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/basins/french-riviera/france/[place].astro') {
      for (const locale of LOCALES) {
        for (const place of rivieraPlaceIds) addRoute(routes, rivieraPlacePath(locale, place), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/marina-networks/[...network].astro') {
      for (const locale of LOCALES) {
        for (const [operator, country] of marinaNetworkRoutes) addRoute(routes, marinaNetworkPath(locale, operator, country), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/transport/[hub].astro') {
      for (const locale of LOCALES) {
        for (const id of transportHubIds.filter(id => id !== 'athens-international-airport')) {
          addRoute(routes, transportHubPath(locale, id), `astro:src/pages/${rel}`);
        }
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/basins/[basin].astro') {
      for (const locale of LOCALES) {
        for (const basin of sailingBasinIds) addRoute(routes, sailingBasinPath(locale, basin), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/basins/[basin]/[coast].astro') {
      for (const locale of LOCALES) {
        for (const { basin, country } of sailingCoastRoutes) {
          addRoute(routes, sailingCoastPath(locale, basin, country), `astro:src/pages/${rel}`);
        }
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/locations/[slug].astro') {
      for (const locale of LOCALES) for (const { place } of newGuides)
        addRoute(routes, locationPath(locale, place), `astro:src/pages/${rel}`);
      continue;
    }

    if (rel === '[locale]/sailing-regions/countries/[country].astro') {
      for (const locale of LOCALES) {
        for (const country of sailingCountryIds) addRoute(routes, sailingCountryPath(locale, country), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/[region]/[place].astro') {
      for (const locale of LOCALES) {
        for (const [region, places] of Object.entries(regionalPlaceIds)) {
          for (const place of places) addRoute(routes, regionalPlacePath(locale, region, place), `astro:src/pages/${rel}`);
        }
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/solent/[place].astro') {
      for (const locale of LOCALES) {
        for (const place of solentPlaceIds) addRoute(routes, solentPlacePath(locale, place), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/gulf-of-naples/[place].astro') {
      for (const locale of LOCALES) {
        for (const place of naplesPlaceIds) addRoute(routes, naplesPlacePath(locale, place), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/mallorca/[place].astro') {
      for (const locale of LOCALES) {
        for (const place of mallorcaPlaceIds) addRoute(routes, mallorcaPlacePath(locale, place), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/la-rochelle-charente-islands/[place].astro') {
      for (const locale of LOCALES) {
        for (const place of charentePlaceIds) addRoute(routes, charentePlacePath(locale, place), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/la-rochelle-charente-islands/la-rochelle/[stop].astro') {
      for (const locale of LOCALES) {
        for (const stop of laRochelleStopIds) addRoute(routes, laRochelleStopPath(locale, stop), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/sailing-regions/[region].astro') {
      for (const locale of LOCALES) {
        for (const region of worldGuideIds) addRoute(routes, worldSailingPath(locale, region), `astro:src/pages/${rel}`);
      }
      continue;
    }

    if (rel === '[locale]/greece-sailing/[region].astro') {
      for (const locale of LOCALES) {
        for (const region of Object.keys(greeceRegionMaps)) {
          addRoute(routes, `/${locale}/greece-sailing/${region}/`, `astro:src/pages/${rel}`);
        }
      }
      continue;
    }

    if (rel === '[locale]/blog/[slug].astro') {
      const payload = await loadPayload();
      for (const post of payload.entries.filter((e) => e.kind === 'post')) {
        addRoute(routes, post.route, `astro:src/pages/${rel}`);
      }
      continue;
    }
    if (rel === '[locale]/encyclopedia/[slug].astro') {
      const payload = await loadPayload();
      for (const term of payload.encyclopedia || []) {
        addRoute(routes, term.route, `astro:src/pages/${rel}`);
      }
      continue;
    }
    if (rel === '[locale]/tags/[slug].astro') {
      const payload = await loadPayload();
      for (const tag of payload.entries.filter((e) => e.kind === 'tag')) {
        addRoute(routes, tag.route, `astro:src/pages/${rel}`);
      }
      continue;
    }
    if (rel === '[locale]/team/[slug].astro') {
      const payload = await loadPayload();
      for (const author of payload.entries.filter((e) => e.kind === 'author')) {
        addRoute(routes, author.route, `astro:src/pages/${rel}`);
      }
      continue;
    }
  }
}

export async function collectLegalRoutes(routes) {
  const legal = await loadLegal();
  for (const [policy, locales] of Object.entries(legal)) {
    for (const locale of Object.keys(locales)) {
      addRoute(routes, `/${locale}/${policy}/`, 'data:src/data/legal.json');
    }
  }
}

export async function collectSitemapUrls() {
  const xml = await readFile(join(ROOT, 'public/sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => normalizeRoute(m[1]));
  return [...new Set(urls)].sort();
}
