import { readSections } from '../scripts/section-sitemaps.mjs';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { generateSitemapEntries } from '../scripts/generate-sitemap.mjs';

const origin = 'https://navi.training';
const dist = new URL('../dist/', import.meta.url);

const render = (route) => readFileSync(new URL(`${route.slice(1)}index.html`, dist), 'utf8');

test('home, team, legal and course pages have reciprocal sitemap alternates', async () => {
  const entries = await generateSitemapEntries();
  const byRoute = new Map(entries.map(entry => [entry.route, entry]));
  const source = [
    '/', '/en/team/', '/en/privacy-policy/', '/en/cookie-policy/',
    '/ru/refund-policy/', '/ru/charter-for-dummies/', '/ua/charter-for-dummies/', '/ru/yahting-dlya-vseh/',
  ];
  for (const route of source) {
    const entry = byRoute.get(route);
    assert.ok(entry, route);
    for (const locale of ['fr','de']) {
      const peer = entry.alternates.find(alt => alt.locale === locale);
      assert.ok(peer, `${route} lacks ${locale} sitemap alternate`);
      assert.ok(byRoute.get(peer.route)?.alternates.some(alt => alt.route === route), `${peer.route} lacks reciprocal sitemap alternate`);
    }
  }
});

test('public search, confirmations and yacht cards remain noindex in the new languages', () => {
  const catalogue = new URL('en/yacht-charter/', dist);
  const knownBoats = readdirSync(catalogue, { recursive: true })
    .filter(file => file.endsWith('/index.html'))
    .map(file => `/en/yacht-charter/${file.replace(/index\.html$/, '')}`)
    .filter(route => /<meta name="robots" content="noindex/.test(render(route)));
  assert.ok(knownBoats.length > 0);
  const paths = [...knownBoats, '/en/yacht-search/', '/en/payment-issue/', '/en/thank-you-page/'];
  const sitemap = readSections();
  for (const source of paths) {
    for (const locale of ['fr','de']) {
      const route = source.replace('/en/', `/${locale}/`);
      const html = render(route);
      assert.ok(html.includes(`<html lang="${locale}">`), route);
      assert.ok(html.includes(`hreflang="en" href="${origin+source}"`), route);
      assert.match(html, /<meta name="robots" content="noindex\b/, route);
      assert.ok(!sitemap.includes(`<loc>${origin+route}</loc>`), route);
    }
  }
});

test('both course templates localize their search and social metadata', () => {
  for (const locale of ['fr','de']) {
    for (const slug of ['charter-for-dummies', 'yahting-dlya-vseh']) {
      const route = `/${locale}/${slug}/`;
      const html = render(route);
      const head = html.slice(0, html.indexOf('</head>'));
      const metadata = [
        head.match(/<title>([^<]+)<\/title>/)?.[1],
        head.match(/<meta name="description" content="([^"]+)"/)?.[1],
        head.match(/<meta property="og:title" content="([^"]+)"/)?.[1],
        head.match(/<meta property="og:description" content="([^"]+)"/)?.[1],
      ];
      assert.ok(metadata.every(Boolean), route);
      assert.doesNotMatch(metadata.join(' '), /\p{Script=Cyrillic}/u, route);
      assert.ok(head.includes(`"inLanguage":"${locale}"`), route);
      if (slug === 'charter-for-dummies') {
        const program = html.match(/<section class="campaign-program"[^>]*>([\s\S]*?)<\/section>/)?.[1];
        assert.ok(program, route);
        assert.equal((program.match(/<summary>/g) ?? []).length, 10, route);
        assert.doesNotMatch(program, /\p{Script=Cyrillic}/u, route);
      }
    }
  }
});
