import { registered } from '../scripts/media-index.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { sailingBasinIds, sailingBasinPath } from '../src/lib/world-sailing-paths.mjs';

const fromDist = path => new URL(`../dist${path}`, import.meta.url);
const hasImage = path => registered(path) || existsSync(fromDist(path));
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

test('charter illustrates boat types, departure bases and handover with one additional credit list', async () => {
  for (const locale of locales) {
    const html = await readPage(`/${locale}/charter/`);
    const features = html.slice(html.indexOf('id="charter-formats"'), html.indexOf('id="faq"'));
    const ids = [...features.matchAll(/data-geography-photo="([^"]+)"/g)].map(([, id]) => id);
    assert.deepEqual(ids, ['charter-monohull-jeanneau', 'charter-catamaran-aerial', 'alimos-aerial', 'la-rochelle-minimes-basins', 'maddalena-cala-gavetta', 'charter-jeanneau-cockpit']);
    const credits = features.match(/<details class="charter-photo-credits"[\s\S]*?<\/details>/)?.[0] ?? '';
    assert.equal((credits.match(/rel="license noopener nofollow"/g) ?? []).length, ids.length);
    for (const [, img] of features.matchAll(/<picture[^>]*>[^<]*<source[^>]*>[^<]*<img ([^>]+)>/g)) {
      assert.match(img, /loading="lazy"/);
      assert.match(img, /alt="[^"]+"/);
      assert.ok(hasImage(img.match(/\bsrc="([^"]+)"/)[1]));
    }
  }
});

test('the charter photo grid keep canonical card links and lazy attributed photographs', async () => {
  for (const locale of locales) {
    const path = `/${locale}/charter/`;
    const count = 9;
    const html = await readPage(path);
    const grid = html.match(/<sailing-destination-grid[^>]*>[\s\S]+?<\/sailing-destination-grid>/)?.[0] ?? '';
    const [initial, spare] = grid.split(/<template[^>]*>/);
    const cards = [...grid.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*class="atlas-card atlas-card--photo"[^>]*>[\s\S]*?<img ([^>]+)>/g)];
    assert.equal([...initial.matchAll(/class="atlas-card atlas-card--photo"/g)].length, count, path);
    assert.ok(spare && cards.length > count, path);
    assert.equal(new Set(cards.map(([, href]) => href)).size, cards.length, path);
    assert.equal([...grid.matchAll(/<details class="destination-credits"[^>]*data-photo-credit/g)].length, 1, path);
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
      assert.ok(hasImage(image.match(/\bsrc="([^"]+)"/)[1]), href);
    }
    for (const basin of sailingBasinIds) assert.ok(grid.includes(`href="${sailingBasinPath(locale, basin)}"`), basin);
  }
});

test('home features three photographed basins and links to countries and recent terms in every language', async () => {
  for (const locale of [...locales, 'fr', 'de']) {
    const home = await readPage(locale === 'ru' ? '/' : `/${locale}/home/`);
    const charter = home.match(/<section[^>]*id="home-charter"[\s\S]+?<\/section>/)?.[0] ?? '';
    assert.ok(charter.includes(`href="/${locale}/charter/"`), locale);
    assert.match(charter, /data-open-service-form data-service="charter"/);
    assert.match(charter, /<img[^>]+alt="[^"]+"/);
    const destinations = home.match(/<section[^>]*id="sailing-destinations"[\s\S]+?<\/section>/)?.[0] ?? '';
    const cards = [...destinations.matchAll(/<picture[^>]*>[\s\S]+?<img ([^>]+)>/g)];
    assert.equal(cards.length, 3, locale);
    assert.equal((destinations.match(/data-credit-position="top-right"/g) ?? []).length, 3, locale);
    assert.doesNotMatch(charter, /data-credit-position=/);
    assert.equal((destinations.match(/rel="license noopener nofollow"/g) ?? []).length, 3, locale);
    for (const [, image] of cards) {
      assert.match(image, /loading="lazy"/);
      assert.match(image, /alt="[^"]+"/);
      assert.ok(hasImage(image.match(/\bsrc="([^"]+)"/)[1]), locale);
    }
    const countries = destinations.match(/<nav class="country-picks"[\s\S]+?<\/nav>/)?.[0] ?? '';
    const countryLinks = [...countries.matchAll(/href="([^"]+)"/g)];
    assert.equal(countryLinks.length, 7, locale);
    for (const [, href] of countryLinks) {
      assert.ok(href.startsWith(`/${locale}/`), href);
      assert.ok(existsSync(fromDist(`${href}index.html`)), href);
    }

    const encyclopedia = home.match(/<section[^>]*id="home-encyclopedia"[\s\S]+?<\/section>/)?.[0] ?? '';
    assert.ok(encyclopedia.includes(`href="/${locale}/encyclopedia/"`), locale);
    const terms = new Set([...encyclopedia.matchAll(new RegExp(`href="(/${locale}/encyclopedia/[^/]+/)"`, 'g'))].map(([, href]) => href));
    assert.equal(terms.size, 3, locale);
    for (const href of terms) assert.ok(existsSync(fromDist(`${href}index.html`)), href);
  }
});
