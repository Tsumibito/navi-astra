import { readSections } from '../scripts/section-sitemaps.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { siteLocales } from '../src/lib/site-locales.mjs';

test('site search stays outside the sitemap and has a stable noindex URL in each language', async () => {
  const sitemap = readSections();
  for (const locale of siteLocales) {
    const route = `/${locale}/search/`;
    const html = await readFile(`dist${route}index.html`, 'utf8');
    assert.match(html, /name="robots" content="noindex, follow"/);
    assert.ok(html.includes(`<link rel="canonical" href="https://navi.training${route}"`));
    assert.ok(!sitemap.includes(`<loc>https://navi.training${route}</loc>`));
  }
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.doesNotMatch(robots, /^Disallow:[^\n]*search/m);
});

test('header search retrieves localized results and applies the section filter', { timeout: 35_000 }, async () => {
  const server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 4199 } });
  const base = server.resolvedUrls.local[0];
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.route('**/*', (route) => route.request().url().startsWith(base) ? route.continue() : route.abort());
    await page.goto(base);
    const search = page.getByRole('banner').getByRole('link', { name: 'Поиск по сайту' });
    await search.click();
    assert.match(page.url(), /\/ru\/search\/$/);
    await page.waitForLoadState('load');
    await page.getByRole('searchbox').fill('шпринг');
    await page.getByRole('combobox').selectOption('encyclopedia');
    await page.locator('[data-results] a').first().waitFor();
    assert.match(page.url(), /#q=/);
    const urls = await page.locator('[data-results] a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    assert.ok(urls.length && urls.every((url) => url.startsWith('/ru/encyclopedia/')));
    await page.reload();
    await page.locator('[data-results] a').first().waitFor();
    assert.equal(await page.getByRole('searchbox').inputValue(), 'шпринг');

    const localized = [
      ['ua', 'шпринг', 'uk'],
      ['en', 'spring line', 'en'],
      ['fr', 'garde', 'fr'],
      ['de', 'Spring', 'de'],
    ];
    for (const [locale, term, language] of localized) {
      await page.goto(`${base}${locale}/search/#q=${encodeURIComponent(term)}&section=encyclopedia`);
      const result = page.locator('[data-results] a').first();
      await result.waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), language);
      assert.ok((await result.getAttribute('href')).startsWith(`/${locale}/encyclopedia/`));
    }
    for (const [section, term, prefix] of [
      ['blog', 'mooring', '/en/blog/'],
      ['guides', 'Les Minimes', '/en/sailing-regions/'],
    ]) {
      await page.goto(`${base}en/search/#q=${encodeURIComponent(term)}&section=${section}`);
      const result = page.locator('[data-results] a').first();
      await result.waitFor();
      assert.ok((await result.getAttribute('href')).startsWith(prefix));
    }
    await page.getByRole('searchbox').fill('zzznosuchnaviword');
    await page.getByRole('searchbox').press('Enter');
    await page.getByText('No results.', { exact: false }).waitFor();
    assert.equal(await page.locator('[data-results] a').count(), 0);
  } finally {
    await browser.close();
    await server.close();
  }
});
