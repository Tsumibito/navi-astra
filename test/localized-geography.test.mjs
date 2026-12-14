import { readSections } from '../scripts/section-sitemaps.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { geographyAlternates, localizedGeographyPages } from '../src/lib/localized-geography.mjs';

const origin = 'https://navi.training';
const dist = new URL('../dist/', import.meta.url);
const html = route => readFileSync(new URL(route.slice(1) + 'index.html', dist), 'utf8');

test('translated geography routes preserve published URLs and reciprocal search metadata', () => {
  const sitemap = readSections();
  const sources = new Set(localizedGeographyPages.map(page => page.source));
  const routes = new Set();
  for (const { source, locale, route } of localizedGeographyPages) {
    assert.ok(!routes.has(route), route);
    routes.add(route);
    const markup = html(route);
    assert.ok(markup.includes(`<html lang="${locale}">`), route);
    assert.ok(markup.includes(`rel="canonical" href="${origin}${route}"`), route);
    assert.ok(markup.includes(`hreflang="en" href="${origin}${source}"`), route);
    assert.ok(markup.includes(`"inLanguage":"${locale}"`), route);
    assert.ok(markup.includes('class="geo-page'), route);
    assert.ok(sitemap.includes(`<loc>${origin}${route}</loc>`), route);
  }
  assert.ok(sources.size > 0);
  for (const source of sources) {
    const original = html(source);
    const alternates = geographyAlternates(source);
    assert.ok(alternates.fr && alternates.de, source);
    for (const locale of ['fr','de']) {
      assert.ok(original.includes(`hreflang="${locale}" href="${origin}${alternates[locale]}"`), source);
      const peer = locale === 'fr' ? 'de' : 'fr';
      assert.ok(html(alternates[locale]).includes(`hreflang="${peer}" href="${origin}${alternates[peer]}"`), source);
    }
  }
});

test('Les Minimes retains the legacy translated addresses, shared marine widgets and map index', () => {
  const routes = {
    fr: '/fr/sailing-regions/port-minimes-la-rochelle/',
    de: '/de/sailing-regions/la-rochelle-les-minimes/',
  };
  assert.deepEqual(geographyAlternates('/en/sailing-regions/la-rochelle-charente-islands/la-rochelle/les-minimes/'), routes);
  for (const [locale, route] of Object.entries(routes)) {
    const markup = html(route);
    assert.match(markup, new RegExp(`data-geography-weather[^>]*data-locale="${locale}"`));
    assert.match(markup, new RegExp(`data-geography-tides[^>]*data-locale="${locale}"`));
    assert.match(markup, new RegExp(`data-nearby-url="/map-data/${locale}\\.json\\?v=2"`));
    const points = JSON.parse(readFileSync(new URL(`map-data/${locale}.json`, dist), 'utf8'));
    assert.ok(points.some(point => point.href === route));
    assert.ok(points.every(point => point.href.startsWith(`/${locale}/`)), locale);
  }
});

test('the same localized catalogue includes regions, transport and sights on marina and transport maps', () => {
  for (const locale of ['ru', 'ua', 'en', 'fr', 'de']) {
    const points = JSON.parse(readFileSync(new URL(`map-data/${locale}.json`, dist), 'utf8'));
    const byPath = new Map(points.map(point => [point.href, point]));
    const targets = {
      'basins/biscay': 'basin',
      'countries/france': 'region',
      'basins/biscay/france': 'region',
      'mallorca/cala-bona': 'harbour',
      'transport/la-rochelle-ile-de-re': 'airport',
      'transport/marseille-saint-charles': 'train',
      'transport/alimos-1st-kalamaki': 'bus',
    };
    for (const [slug, kind] of Object.entries(targets)) {
      const en = `/en/sailing-regions/${slug}/`;
      const path = geographyAlternates(en)[locale] ?? en.replace('/en/', `/${locale}/`);
      assert.equal(byPath.get(path)?.kind, kind, path);
    }
    const market = '/en/sailing-regions/la-rochelle-charente-islands/la-rochelle/marche-central/';
    assert.equal(byPath.get(geographyAlternates(market)[locale] ?? market.replace('/en/', `/${locale}/`))?.kind, 'sight');
    assert.ok(points.some(point => point.kind === 'buoy'));
    assert.ok(points.some(point => point.kind === 'anchorage'));
    assert.match(html(`/${locale}/sailing-regions/transport/la-rochelle-ile-de-re/`), new RegExp(`data-nearby-url="/map-data/${locale}\\.json\\?v=2"`));
  }
});
