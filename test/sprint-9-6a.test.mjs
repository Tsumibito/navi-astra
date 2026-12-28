import { readSections } from '../scripts/section-sitemaps.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = decodeURIComponent(new URL('../dist/', import.meta.url).pathname.replace(/\/$/, ''));
const locales = ['ru', 'ua', 'en'];
const publicPages = [
  'yacht-charter/greece/saronic-gulf',
  'yacht-charter/greece/athens/alimos-marina',
  'yacht-routes/greece/saronic-gulf/alimos-aegina-poros-hydra',
];

const gulf = 'yacht-charter/greece/saronic-gulf';
const athens = 'yacht-charter/greece/athens';
const newGuides = [
  athens,
  `${athens}/athens-international-airport`,
  ...['aegina', 'poros', 'hydra', 'sights', 'restaurants'].map(place => `${gulf}/${place}`),
];

const page = (locale, route) => readFileSync(join(dist, locale, route, 'index.html'), 'utf8');

test('approved Saronic pages expose canonical, indexable language routes', () => {
  for (const locale of locales) {
    for (const route of publicPages) {
      const html = page(locale, route);
      assert.match(html, /<meta[^>]+name="robots"[^>]+content="index, follow"/i, `${locale}/${route} should be open for search`);
      assert.match(html, /data-geography-map/, `${locale}/${route} has no geography map`);
      if (!route.startsWith('yacht-routes/')) {
        assert.match(html, /aria-pressed="false" data-map-view="satellite"/, `${locale}/${route} has no satellite view`);
      }
      assert.match(html, new RegExp(`https://navi\.training/${locale}/${route}/`), `${locale}/${route} canonical missing`);
      assert.match(html, /hreflang="(?:ru|uk|en|x-default)"/, `${locale}/${route} hreflang missing`);
    }
  }
});

test('the guide links to every new localized page and puts travel information before the charter tools', () => {
  for (const locale of locales) {
    const html = page(locale, gulf);
    for (const route of newGuides) {
      assert.ok(html.includes(`href="/${locale}/${route}/"`), `Missing link to ${locale}/${route}`);
      const guide = page(locale, route);
      assert.match(guide, /<meta[^>]+name="robots"[^>]+content="index, follow"/i);
      assert.match(guide, /href="#guide-1"/);
    }
    const weather = html.indexOf('data-geography-weather');
    assert.ok(weather > 0 && weather < html.indexOf(locale==='ru'?'data-yacht-search':'data-regional-yachts="saronic-gulf"'));
    assert.match(html, /data-weather-content/);
    assert.match(html, /id="alimos-forecast"/);
    assert.doesNotMatch(html, /windfinder\.com\/widget/);
    const sights = page(locale, `${gulf}/sights`);
    for (const id of ['poros-clock', 'hydra-harbour', 'aphaia', 'acropolis', 'epidavros-little', 'epidavros-theatre']) {
      assert.ok(sights.includes(`data-geography-photo="${id}"`));
    }
  }
});

test('published guides keep credits and editorial sources in collapsed disclosures', () => {
  for (const locale of locales) {
    for (const route of [...publicPages, ...newGuides]) {
      const html = page(locale, route);
      assert.match(html, /<details class="geo-sources" id="references"[^>]*>\s*<summary/, route);
      assert.doesNotMatch(html, /<details class="geo-sources"[^>]+\bopen[\s=>]/, route);
    }
    const html = page(locale, gulf);
    assert.match(html, /<details class="ds-media-credit" [^>]+>.*?rel="license noopener nofollow"/s);
    assert.match(html, /<details class="geo-map__credit" [^>]+>\s*<summary[^>]*>[^<]+© OpenStreetMap/);
    assert.match(html, /href="https:\/\/www\.openstreetmap\.org\/copyright" rel="license nofollow"/);
  }
});

test('short guide chapters share a continuous section and major destinations have photos', () => {
  for (const locale of locales) {
    for (const [route, count] of [[gulf, 3], [publicPages[2], 2], ...newGuides.map(route => [route, 1])]) {
      const html = page(locale, route);
      const features = html.match(/<section[^>]*class="ds-section ds-section--(?:mist|paper) ds-section--radius-feature ds-section--stacked"/g) ?? [];
      assert.equal(features.length, count, `${locale}/${route}`);
    }
    const html = page(locale, gulf);
    for (const id of ['aegina-port', 'poros-town', 'hydra-harbour']) {
      assert.ok(html.includes(`data-geography-photo="${id}"`));
    }
  }
});

test('maps render a detailed coast and only the itinerary draws its four passages', () => {
  for (const locale of locales) {
    for (const route of publicPages) {
      const html = page(locale, route);
      assert.ok(html.match(/<path[^>]+d="([^"]+)"[^>]*data-real-coastline/)?.[1].length > 500);
      const legs = html.match(/<path[^>]+data-route-leg/g) || [];
      assert.equal(legs.length, route === publicPages[2] ? 4 : 0);
    }
  }
});

test('overview maps name their features and the itinerary pairs its map with passage data', () => {
  for (const locale of locales) {
    for (const route of [gulf, ...newGuides.filter(route => !/sights|restaurants/.test(route)), publicPages[1]]) {
      const html = page(locale, route);
      assert.match(html, /class="map-pin-label"[^>]*>[^<]+/);
      assert.match(html, /class="scale"[^>]*>[\s\S]*? NM<\/text>/);
      assert.match(html, /class="geo-map__points"/);
    }
    const itinerary = page(locale, publicPages[2]);
    assert.match(itinerary, /id="legs" class="geo-map__aside"/);
    assert.equal((itinerary.match(/class="route-distance"/g) ?? []).length, 4);
    assert.equal((itinerary.match(/data-route-select="/g) ?? []).length, 4);
    const total = locale === 'en' ? '95.3' : '95,3';
    assert.match(itinerary, new RegExp(`<strong[^>]*>${total.replace('.', '[.]')} NM</strong>`));
    assert.match(itinerary, /class="np-btn" data-open-service-form data-service="yacht-route-request"/);
  }
});

test('region and marina expose yacht search and real R2-backed yacht cards', () => {
  for (const locale of locales) {
    for (const route of publicPages.slice(0, 2)) {
      const html = page(locale, route);
      assert.match(html, locale==="ru"?/data-yacht-search/:/data-regional-yachts="saronic-gulf"[^]*?data-choose[^]*?data-browse-area/, `${locale}/${route} search missing`);
      assert.match(html, locale==="ru"?/data-yacht-card/:new RegExp('data-cards[^>]*><a href="/'+locale+'/yachts/[0-9]+/'), `${locale}/${route} yacht cards missing`);
      assert.match(html, /pub-c14094474319495887321b74b5186100\.r2\.dev/, `${locale}/${route} R2 media missing`);
    }
  }
});

test('approved geography enters sitemap while drafts and query search stay out', () => {
  const sitemap = readSections();
  for (const locale of locales) {
    for (const route of [...publicPages, ...newGuides]) assert.match(sitemap, new RegExp(`<loc>https://navi[.]training/${locale}/${route}/</loc>`));
    for (const draft of ['athens', 'alimos-marina']) {
      const html = readFileSync(join(dist, 'draft', locale, draft, 'index.html'), 'utf8');
      assert.match(html, /name="robots"[^>]+content="noindex, nofollow"/i);
      assert.doesNotMatch(sitemap, new RegExp(`/draft/${locale}/${draft}/`));
    }
    assert.doesNotMatch(sitemap, new RegExp(`/${locale}/yacht-search/`));
  }
});

test('encyclopedia entries render FAQPage structured data and visible questions', () => {
  const html = readFileSync(join(dist, 'ru', 'encyclopedia', 'ais-avtomaticheskaya-identifikatsionnaya-sistema', 'index.html'), 'utf8');
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /<section class="entry-faq"[^>]*>/);
  assert.match(html, /<details(?:\s|>)/);
  assert.match(html, /class="faq-links"/);
  assert.match(html, /class="faq-links"[^>]*>.*href="\/ru\/encyclopedia\/morskoj-radar\//s);
});
