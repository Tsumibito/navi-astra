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
