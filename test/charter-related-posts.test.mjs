import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { sailingBasinIds, sailingBasinPath } from '../src/lib/world-sailing-paths.mjs';

const fromDist = path => new URL(`../dist${path}`, import.meta.url);
const readPage = path => readFile(fromDist(`${path}index.html`), 'utf8');
const locales = ['ru', 'ua', 'en'];

test('charter links to the Athens yacht inventory and to relevant localized reading', async () => {
  for (const locale of locales) {
    const html = await readPage(`/${locale}/charter/`);
    const athens = `/${locale}/yacht-charter/greece/athens/`;
    assert.ok(html.includes(`href="${athens}#yacht-options"`), locale);
    assert.match(await readPage(athens), /id="yacht-options"/);
    const related = html.match(/<section class="navi-rp"[\s\S]+?<\/section>/)?.[0] ?? '';
    for (const slug of ['kakie-yahtennye-prava-nuzhny-dlya-chartera', 'den-na-yahte-podrobnyy-gayd-dlya-novichkov', 'yahting-s-det-mi-kak-podgotovit-sya-k-semeynomu-otpusku-na-yahte']) {
      assert.ok(related.includes(`href="/${locale}/blog/${slug}/"`), `${locale}: ${slug}`);
    }
  }
});

test('charter makes pricing, operating bases and handover guidance reachable in every locale', async () => {
  for (const locale of locales) {
    const html = await readPage(`/${locale}/charter/`);
    for (const id of ['charter-cost', 'charter-bases', 'charter-handover']) {
      assert.ok(html.includes(`href="#${id}"`) && html.includes(`id="${id}"`), `${locale}: ${id}`);
    }
    const costs = html.match(/<table class="charter-cost-table"[\s\S]*?<\/table>/)?.[0] ?? '';
    assert.equal((costs.match(/scope="row"/g) ?? []).length, 4, locale);
    const bases = html.match(/<section id="charter-bases"[\s\S]*?<\/section>/)?.[0] ?? '';
    const links = [...bases.matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
    assert.equal(links.length, 3, locale);
    for (const href of links) {
      const [path, anchor] = href.split('#');
      const target = await readPage(path);
      if (anchor) assert.ok(target.includes(`id="${anchor}"`), href);
    }
  }
});

test('the charter and home photo grids keep canonical card links and lazy attributed photographs', async () => {
  for (const locale of locales) {
    for (const [path, count] of [[`/${locale}/charter/`, 9], [locale === 'ru' ? '/' : `/${locale}/home/`, 6]]) {
      const html = await readPage(path);
      const grid = html.match(/<sailing-destination-grid[^>]*>[\s\S]+?<\/sailing-destination-grid>/)?.[0] ?? '';
      const [initial, spare] = grid.split(/<template[^>]*>/);
      const cards = [...grid.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*class="atlas-card atlas-card--photo"[^>]*>[\s\S]*?<img ([^>]+)>/g)];
      assert.equal([...initial.matchAll(/class="atlas-card atlas-card--photo"/g)].length, count, path);
      assert.ok(spare && cards.length > count, path);
      assert.equal(new Set(cards.map(([, href]) => href)).size, cards.length, path);
      assert.equal([...grid.matchAll(/<details class="destination-credits"/g)].length, 1, path);
      assert.doesNotMatch(grid, /<details class="ds-media-credit"/);
      const creditLinks = [...grid.matchAll(/data-credit-for="([^"]+)"/g)].map(([, href]) => href);
      assert.deepEqual(creditLinks, cards.map(([, href]) => href), path);
      assert.equal([...initial.matchAll(/rel="license noopener nofollow"/g)].length, count, path);
      assert.equal([...grid.matchAll(/rel="license noopener nofollow"/g)].length, cards.length, path);
      for (const [, href, image] of cards) {
        assert.ok(href.startsWith(`/${locale}/`) && href.endsWith('/'), href);
        assert.ok(existsSync(fromDist(`${href}index.html`)), href);
        assert.match(image, /alt="[^\"]+"/);
        assert.match(image, /loading="lazy"/);
        assert.ok(existsSync(fromDist(image.match(/\bsrc="([^"]+)"/)[1])), href);
      }
      for (const basin of sailingBasinIds) assert.ok(grid.includes(`href="${sailingBasinPath(locale, basin)}"`), basin);
    }
  }
});
