import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { localizedLanguageHrefs, localizedPages } from '../src/lib/localized-pages.mjs';
import { htmlLanguage } from '../src/lib/site-locales.mjs';

const origin = 'https://navi.training';
const dist = new URL('../dist/', import.meta.url);
const html = path => readFileSync(new URL(path.slice(1) + 'index.html', dist), 'utf8');
const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');

test('published French and German routes use localized metadata and reciprocal canonical language links', () => {
  const routes = new Set(localizedPages.map(page => page.route));
  assert.equal(routes.size, localizedPages.length);
  for (const page of localizedPages) {
    const markup = html(page.route);
    assert.ok(markup.includes(`<html lang="${page.locale}">`), page.route);
    assert.ok(markup.includes(`rel="canonical" href="${origin}${page.route}"`), page.route);
    assert.ok(markup.includes(`"inLanguage":"${page.locale}"`), page.route);
    assert.ok(sitemap.includes(`<loc>${origin}${page.route}</loc>`), page.route);
    for (const [locale, peer] of Object.entries(localizedLanguageHrefs(page.route))) {
      assert.ok(markup.includes(`hreflang="${htmlLanguage(locale)}" href="${origin}${peer}"`), page.route);
      assert.ok(html(peer).includes(`hreflang="${page.locale}" href="${origin}${page.route}"`), peer);
    }
    assert.ok(markup.includes('data-service-lead') && markup.includes('data-newsletter-form'), page.route);
  }
});

test('full translated editorials preserve identifiers, media and reciprocal language metadata', async () => {
  const { editorialPayload, translatedPosts, translatedTags, translatedTerms, restoreManoeuvresImages } = await import('../src/lib/translated-editorial.mjs');
  const originals = new Map([...editorialPayload.entries, ...editorialPayload.encyclopedia]
    .filter(row => row.locale === 'en').map(row => [row.route, row]));
  const translations = [...translatedPosts, ...translatedTags, ...translatedTerms];
  const bySource = new Map();
  for (const row of translations) {
    const source = originals.get(row.sourceRoute);
    assert.ok(source, row.sourceRoute);
    assert.equal(row.canonicalKey ?? row.id, source.canonicalKey ?? source.id);
    assert.equal(row.faqs?.length ?? 0, source.faqs?.length ?? 0, row.route);
    const peers = bySource.get(row.sourceRoute) ?? {};
    assert.ok(!peers[row.locale], row.route);
    peers[row.locale] = row.route;
    bySource.set(row.sourceRoute, peers);
    if (row.content?.filtered && source.content?.filtered) {
      const images = content => [...content.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
      assert.deepEqual(images(row.content.filtered), images(restoreManoeuvresImages(source).content.filtered), row.route);
    }
    const markup = html(row.route);
    assert.ok(markup.includes(`<html lang="${row.locale}">`), row.route);
    assert.ok(markup.includes(`"inLanguage":"${row.locale}"`), row.route);
    assert.ok(markup.includes(`rel="canonical" href="${origin}${row.route}"`), row.route);
    assert.ok(markup.includes(`hreflang="en" href="${origin}${row.sourceRoute}"`), row.route);
    assert.ok(sitemap.includes(`<loc>${origin}${row.route}</loc>`) || /name="robots" content="noindex/.test(markup), row.route);
  }
  assert.ok(bySource.size > 0);
  for (const [source, peers] of bySource) {
    assert.ok(peers.fr && peers.de, source);
    const sourceMarkup = html(source);
    for (const [language, peer] of Object.entries(peers)) {
      assert.ok(sourceMarkup.includes(`hreflang="${language}" href="${origin}${peer}"`), source);
    }
    assert.ok(html(peers.fr).includes(`hreflang="de" href="${origin}${peers.de}"`), peers.fr);
    assert.ok(html(peers.de).includes(`hreflang="fr" href="${origin}${peers.fr}"`), peers.de);
  }
});

test('the sailing manoeuvres article keeps the restored images in the public English body', async () => {
  const { editorialPayload, restoreManoeuvresImages } = await import('../src/lib/translated-editorial.mjs');
  const route = '/en/blog/osnovnye-parusnye-manevry-dlya-novichkov-overshtag-i-fordevind-prostymi-slovami/';
  const article = editorialPayload.entries.find(entry => entry.route === route);
  const images = content => [...content.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(match => match[1]);
  const body = html(route).match(/<div class="post-prose"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? '';
  assert.equal(images(body).length, 8);
  assert.deepEqual(images(body), images(restoreManoeuvresImages(article).content.filtered));
});
