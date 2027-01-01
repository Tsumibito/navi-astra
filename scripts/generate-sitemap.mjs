import { newGuides, locationPath, coastImage } from '../src/lib/coast-guides.mjs';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { collectAstroRoutes, collectLegalRoutes, isNoindex, loadLegal, loadPayload } from './catalog-routes.mjs';
import { amalfiCilentoPlaceIds, elbaWeekPath, lazioPlaceIds, liguriaPlaceIds, naplesPlaceIds, regionalPlacePath, tuscanyPlaceIds, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';
import { localizedGeographyPages, translatedGeographyPage } from '../src/lib/localized-geography.mjs';
import { localizedPages } from '../src/lib/localized-pages.mjs';
import { siteLocales } from '../src/lib/site-locales.mjs';
import { atlasHarbourBatches } from '../src/data/geography/atlas-harbour-batches.mjs';
import worldGuidePhotos from '../src/data/geography/world-guide-photos.json' with { type: 'json' };
import { encyclopediaFigures } from '../src/lib/encyclopedia-figures.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

export async function generateSitemapUrls() {
  const routes = {};
  await collectAstroRoutes(routes);
  await collectLegalRoutes(routes);

  const urls = Object.keys(routes)
    .filter((url) => !isNoindex(url))
    .sort((a, b) => a.localeCompare(b));

  return [...new Set(urls)];
}

const routeLocale = (locale) => locale === 'uk' ? 'ua' : locale;
const hreflang = (locale) => locale === 'ua' || locale === 'uk' ? 'uk' : locale;
const xml = (value) => String(value).replace(/[<>&"']/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[character]);

export async function generateSitemapEntries() {
  const urls = await generateSitemapUrls();
  const accepted = new Set(urls);
  const metadata = new Map();
  const groups = new Map();
  const assigned = new Set();
  const add = (group, route, locale, updatedAt, images = []) => {
    if (!accepted.has(route)) return;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push({ route, locale: routeLocale(locale) });
    assigned.add(route);
    if (updatedAt || images.length) metadata.set(route, {
      lastmod: updatedAt ? String(updatedAt).slice(0, 10) : undefined,
      images,
    });
  };

  const payload = await loadPayload();
  for (const entry of payload.entries || []) add(`payload:${entry.kind}:${entry.id}`, entry.route, entry.locale, entry.updatedAt);
  for (const entry of payload.encyclopedia || []) {
    const images = encyclopediaFigures(entry.canonicalKey, entry.locale).map(figure => figure.src);
    add(`encyclopedia:${entry.canonicalKey}`, entry.route, entry.locale, entry.updatedAt, images);
  }

  add('static:home/', '/', 'ru');
  for (const locale of siteLocales) {
    add('static:tools/', `/${locale}/tools/`, locale);
    add('static:team/', `/${locale}/team/`, locale);
    add('static:charter-for-dummies/', `/${locale}/charter-for-dummies/`, locale);
    add('static:yahting-dlya-vseh/', `/${locale}/yahting-dlya-vseh/`, locale);
  }

  const legal = await loadLegal();
  for (const [policy, locales] of Object.entries(legal)) {
    for (const locale of Object.keys(locales)) add(`legal:${policy}`, `/${locale}/${policy}/`, locale, locales[locale]?.updatedAt);
  }

  // Editor-confirmed release dates. Builds and live forecast refreshes do not change them.
  const atlases = [
    { region: 'liguria', places: liguriaPlaceIds, cover: 'liguria-portofino', updatedAt: '2026-12-09' },
    { region: 'tuscany', places: tuscanyPlaceIds, cover: 'tuscany-portoferraio', updatedAt: '2026-12-09', guideUpdatedAt: '2026-12-10', placeDates: {
      'porto-santo-stefano': '2026-12-10', 'giglio-porto': '2026-12-10', 'porto-ercole': '2026-12-10',
    } },
    { region: 'lazio', places: lazioPlaceIds, cover: 'lazio-gaeta', updatedAt: '2026-12-10' },
    { region: 'amalfi-cilento', places: amalfiCilentoPlaceIds, cover: 'amalfi-cilento-amalfi', updatedAt: '2026-12-10' },
    { region: 'gulf-of-naples', places: naplesPlaceIds.filter(place => !['procida', 'pozzuoli'].includes(place)), cover: 'procida-corricella', updatedAt: '2026-12-10',
      placeCovers: { chiaiolella: 'procida-chiaiolella' }, imagePrefix: 'naples' },
  ];
  for (const { region, places, cover, updatedAt, guideUpdatedAt = updatedAt, placeDates, placeCovers, imagePrefix = region } of atlases) {
    for (const locale of ['ru', 'ua', 'en']) {
      const imagePath = (photo) => `/media/heroes/${photo.base}-${photo.widths.at(-1)}.webp`;
      add(`atlas:${region}`, worldSailingPath(locale, region), locale, guideUpdatedAt, [imagePath(worldGuidePhotos[cover])]);
      for (const place of places) {
        add(`atlas:${region}:${place}`, regionalPlacePath(locale, region, place), locale, placeDates?.[place] ?? updatedAt, [imagePath(worldGuidePhotos[placeCovers?.[place] ?? `${imagePrefix}-${place}`])]);
      }
    }
  }

  for (const {place} of newGuides) {
    for (const locale of ['ru','ua','en']) {
      add('location:'+place.id, locationPath(locale,place), locale, '2026-12-20', ['/media/heroes/'+coastImage(place)+'-960.webp']);
    }
  }

  for (const [region, batch] of Object.entries(atlasHarbourBatches)) {
    for (const [place, port] of Object.entries(batch.ports)) {
      const photo = worldGuidePhotos[port.cover];
      const image = `/media/heroes/${photo.base}-${photo.widths.at(-1)}.webp`;
      for (const locale of ['ru', 'ua', 'en']) {
        add(`atlas:${region}:${place}`, regionalPlacePath(locale, region, place), locale, port.planning?.evidence?.checkedAt, [image]);
      }
    }
  }

  for (const locale of ['ru', 'ua', 'en']) {
    const photo = worldGuidePhotos['tuscany-portoferraio'];
    add('itinerary:elba-week', elbaWeekPath(locale), locale, '2026-12-09', [`/media/heroes/${photo.base}-${photo.widths.at(-1)}.webp`]);
  }

  for (const route of urls) {
    if (assigned.has(route)) continue;
    const match = route.match(/^\/(ru|ua|en)\/(.+)$/);
    if (match) add(`static:${match[2]}`, route, match[1]);
  }

  const alternates = new Map();
  for (const members of groups.values()) {
    const unique = members.filter((member, index) => members.findIndex((candidate) => candidate.locale === member.locale) === index);
    if (unique.length < 2) continue;
    for (const member of unique) alternates.set(member.route, unique);
  }
  for (const page of [...localizedPages.filter(page => !translatedGeographyPage(page.route)), ...localizedGeographyPages]) {
    if (!accepted.has(page.source)) throw new Error(`Missing source page for ${page.route}: ${page.source}`);
    const original = alternates.get(page.source) ?? [{ route: page.source, locale: 'en' }];
    const members = [...original.filter(member => member.locale !== page.locale), { route: page.route, locale: page.locale }];
    for (const member of members) alternates.set(member.route, members);
  }
  return urls.map((route) => ({ route, ...metadata.get(route), alternates: alternates.get(route) || [] }));
}

export function buildSitemapXml(entries) {
  const body = entries.map(({ route, lastmod, alternates = [], images = [] }) => [
    '  <url>',
    `    <loc>https://navi.training${xml(route)}</loc>`,
    ...(lastmod ? [`    <lastmod>${xml(lastmod)}</lastmod>`] : []),
    ...alternates.map((alternate) => `    <xhtml:link rel="alternate" hreflang="${hreflang(alternate.locale)}" href="https://navi.training${xml(alternate.route)}" />`),
    ...images.map((image) => `    <image:image><image:loc>https://navi.training${xml(image)}</image:loc></image:image>`),
    '  </url>',
  ].join('\n')).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

export async function writeSitemap(entries) {
  const sitemap = buildSitemapXml(entries);
  await writeFile(join(root, 'public/sitemap.xml'), sitemap);
  return entries;
}

async function main() {
  const entries = await generateSitemapEntries();
  await writeSitemap(entries);
  console.log(`Generated sitemap: ${entries.length} routes`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
