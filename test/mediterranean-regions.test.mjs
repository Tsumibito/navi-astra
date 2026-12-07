import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const previewOrigin = 'https://codex-navi-mediterranean-dra.navi-training.pages.dev/';
const dist = new URL('../dist/', import.meta.url);
const maps = JSON.parse(readFileSync(new URL('../src/data/geography/mediterranean-region-maps.json', import.meta.url), 'utf8'));
const page = path => readFileSync(new URL(path + 'index.html', dist), 'utf8');
const schema = html => JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];


test('Mediterranean guide drafts keep their routes private from indexing and include harbour references', () => {
  const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  assert.doesNotMatch(sitemap, /\/draft\/[^/]+\/mediterranean-sailing\//);
  assert.equal(Object.keys(maps).length, 14);
  for (const locale of ['ru', 'ua', 'en']) {
    const directory = `draft/${locale}/mediterranean-sailing/`;
    const index = page(directory);
    assert.equal((index.match(/data-sailing-planned/g) ?? []).length, 9);
    const [collection, list] = schema(index);
    assert.equal(collection['@type'], 'CollectionPage');
    assert.equal(list.numberOfItems, 14);
    assert.equal(collection.inLanguage, locale === 'ua' ? 'uk' : locale);
    assert.match(index, /content="noindex, nofollow"/);
    for (const country of ['greece', 'turkey', 'croatia', 'montenegro', 'albania']) assert.ok(index.includes(`id="${country}"`));
    for (const region of Object.keys(maps)) {
      const route = directory + region + '/';
      const html = page(route);
      assert.ok(index.includes(`href="/${route}"`), route);
      assert.match(html, /content="noindex, nofollow"/, route);
      const [guide, breadcrumbs] = schema(html);
      assert.equal(guide.url, previewOrigin + route);
      assert.equal(guide.inLanguage, locale === 'ua' ? 'uk' : locale);
      assert.equal(guide.about['@type'], 'Place');
      assert.equal(breadcrumbs.itemListElement[0].item, previewOrigin + directory);
      assert.equal((html.match(/data-mapped-piers/g) ?? []).length, 2, route);
      assert.equal((html.match(/data-direct-distances/g) ?? []).length, 2, route);
      assert.equal((html.match(/data-geography-photo="med-/g) ?? []).length, 3, route);
      assert.ok(html.includes('id="seasonal-weather"'), route);
      assert.match(html, /<details class="geo-sources" id="references"/, route);
    }
  }
});

test('the world plan groups editorial briefs on one preview-only page', () => {
  const route = 'draft/ru/sailing-plan/';
  const html = page(route);
  const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  assert.match(html, /content="noindex, nofollow"/);
  assert.equal(schema(html)[0].url, previewOrigin + route);
  assert.ok(page('draft/ru/mediterranean-sailing/').includes(`href="/${route}"`));
  assert.ok(!sitemap.includes(route));
  for (const group of ['greece', 'italy', 'france', 'spain', 'portugal', 'britain', 'ireland', 'belgium', 'netherlands', 'denmark', 'norway', 'caribbean', 'indian-ocean', 'pacific']) {
    assert.ok(html.includes(`id="${group}"`), group);
  }
  assert.ok((html.match(/data-sailing-planned/g) ?? []).length > 100);
});
