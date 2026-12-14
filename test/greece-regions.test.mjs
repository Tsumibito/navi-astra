import { readSections } from '../scripts/section-sitemaps.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const atlas = JSON.parse(readFileSync(new URL('../src/data/geography/greece-region-maps.json', import.meta.url), 'utf8'));
const locales = ['ru', 'ua', 'en'];

const origin = 'https://navi.training';
const page = route => readFileSync(new URL(route.slice(1) + 'index.html', dist), 'utf8');

function assertIndexable(route, html, sitemap, redirects) {
  const [, locale, ...parts] = route.split('/');
  const suffix = parts.join('/');
  assert.match(html, /<meta name="robots" content="index, follow">/, route);
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]), [origin + route]);
  assert.ok(html.includes(`<html lang="${locale === 'ua' ? 'uk' : locale}">`), route);
  for (const [hreflang, prefix] of [['ru', 'ru'], ['uk', 'ua'], ['en', 'en'], ['x-default', 'ru']]) {
    assert.ok(html.includes(`rel="alternate" hreflang="${hreflang}" href="${origin}/${prefix}/${suffix}"`), route);
  }
  assert.ok(sitemap.includes(`<loc>${origin}${route}</loc>`), route);
  assert.ok(redirects.includes(`/draft${route} ${route} 301`), route);
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  const graph = JSON.parse(scripts[0][1])['@graph'];
  assert.equal(graph[0].url, origin + route);
  assert.equal(graph[0].inLanguage, locale === 'ua' ? 'uk' : locale);
  const isDirectory = suffix === 'greece-sailing/';
  assert.equal(graph[0]['@type'], isDirectory ? 'CollectionPage' : 'WebPage');
  const related = graph.find(node => node['@type'] === (isDirectory ? 'ItemList' : 'BreadcrumbList'));
  assert.equal(related.itemListElement.length, isDirectory ? 9 : 2);
  assert.match(html, /property="og:image" content="https:\/\/navi\.training\/media\/heroes\//);
}

test('all eight Greek region guides and their directory are indexable in three languages', () => {
  const sitemap = readSections();
  const redirects = readFileSync(new URL('_redirects', dist), 'utf8');
  assert.equal(Object.keys(atlas).length, 8);
  assert.doesNotMatch(sitemap, /\/draft\/[^/]+\/greece-sailing\//);

  for (const locale of locales) {
    const hub = `/${locale}/greece-sailing/`;
    const index = page(hub);
    assertIndexable(hub, index, sitemap, redirects);
    const regionList = index.match(/<section[^>]*id="greek-regions"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.equal((regionList.match(/loading="lazy"/g) ?? []).length, 9);
    assert.equal((regionList.match(/<a\b[^>]*class="atlas-card"[^>]*>\s*<picture\b/g) ?? []).length, 9);
    for (const linkedFrom of ['yacht-charter/greece/saronic-gulf', 'tags/sailing-regions']) {
      assert.ok(page(`/${locale}/${linkedFrom}/`).includes(`href="${hub}"`), linkedFrom);
    }
    for (const [region, map] of Object.entries(atlas)) {
      const route = hub + region + '/';
      const html = page(route);
      assert.ok(index.includes(`href="${route}"`), route);
      assertIndexable(route, html, sitemap, redirects);
      assert.ok(html.match(/<path[^>]+d="([^"]+)"[^>]*data-real-coastline/)?.[1].length > 500, route);
      assert.ok(html.includes('Wikimedia Commons'));
      assert.ok(html.includes('/media/heroes/greece-' + region + '-1280.avif'));
      assert.equal((html.match(/class="map-pin-label"/g) ?? []).length, map.points.length + 2);
      assert.equal((html.match(/data-map-detail="harbour"/g) ?? []).length, 2);
      assert.equal((html.match(/data-mapped-piers/g) ?? []).length, 2);
      assert.equal((html.match(/data-region-harbour/g) ?? []).length, 2);
      assert.equal((html.match(/data-direct-distances/g) ?? []).length, 2);
      assert.ok((html.match(/data-geography-photo="greece-/g) ?? []).length >= 3);
      assert.ok(html.includes('id="seasonal-weather"'));
      assert.match(html, /<details class="geo-sources" id="references"[^>]*>.*https:\/\/www\.epest\.gr\/en\/navigation-in-greece.*?<\/details>/s);
      assert.equal((html.match(/href="https:\/\/emy\.gr\/en\/sailing"/g) ?? []).length, 1);
      assert.match(html, /<details class="ds-media-credit" [^>]+>.*?rel="license noopener nofollow"/s);
      assert.match(html, /<details class="geo-map__credit" [^>]+>\s*<summary[^>]*>[^<]+© OpenStreetMap/);
    }
  }
});
