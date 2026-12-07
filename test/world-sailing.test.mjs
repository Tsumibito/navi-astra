import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { renderLexical } from '../src/lib/render-lexical.mjs';
import { sailingCountryPath, worldGuideIds, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';

const read = path => readFileSync(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');
const origin = 'https://navi.training';
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const languages = { ru: 'ru', ua: 'uk', en: 'en' };

test('world sailing guides are indexable with reciprocal translations and a linked map', () => {
  for (const locale of Object.keys(languages)) {
    const directory = worldSailingPath(locale);
    const catalog = read(directory);
    assert.ok(read(`/${locale}/charter/`).includes(`href="${directory}"`), directory);
    for (const id of worldGuideIds) {
      const path = worldSailingPath(locale, id);
      const html = read(path);
      assert.ok(catalog.includes(`href="${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(html.includes('content="index, follow"'), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(html.includes('application/ld+json') && html.includes('BreadcrumbList'), path);
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${worldSailingPath(otherLocale,id)}"`), path);
      }
      for (const [, marker] of html.matchAll(/href="#([^"]+)" data-map-lon=/g)) {
        assert.ok(html.includes(`id="${marker}"`), path + marker);
      }
      assert.ok(html.includes('data-map-lon') && html.includes('id="charter-requirements"'), path);
    }
  }
});

test('country catalogues link their guides, which link back with the country as breadcrumb', () => {
  const destinations = {
    italy: ['northern-sardinia', 'gulf-of-naples'],
    france: ['southern-corsica', 'la-rochelle-charente-islands'],
  };
  for (const locale of Object.keys(languages)) {
    const atlas = read(worldSailingPath(locale));
    for (const [country, guides] of Object.entries(destinations)) {
      const path = sailingCountryPath(locale, country);
      const html = read(path);
      assert.ok(atlas.includes(`href="${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(html.includes('content="index, follow"'), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.match(html, /"@type":"CollectionPage"/);
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${sailingCountryPath(otherLocale, country)}"`), path);
      }
      for (const id of guides) {
        const guidePath = worldSailingPath(locale, id);
        assert.ok(html.includes(`href="${guidePath}"`), guidePath);
        assert.ok(read(guidePath).includes(`"item":"${origin}${path}"`), guidePath);
      }
    }
  }
});

test('exported Markdown links to translated article slugs render as stable URLs', () => {
  const links = [
    ['/en/blog/a-day-on-the-boat-a-detailed-guide-for-beginners/', '/en/blog/den-na-yahte-podrobnyy-gayd-dlya-novichkov/'],
    ['/en/blog/popular-types-of-mooring-for-safe-docking-sailing-yachts/', '/en/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
    ['/ua/blog/popular-vidy-shvartovok-dlya-bezopasnoyi-stoyanky-parusnyh-yaht/', '/ua/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
  ];
  for (const [alias, path] of links) {
    const html = `<p><a href="${alias}">Read the guide</a></p>`;
    const content = { format: 'markdown', html, filtered: html };
    assert.equal(renderLexical(content, { knownRoutes: new Set([path]) }), html.replace(alias, path));
  }
});
