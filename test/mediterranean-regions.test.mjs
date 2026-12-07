import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const previewOrigin = 'https://codex-navi-mediterranean-dra.navi-training.pages.dev/';
const dist = new URL('../dist/', import.meta.url);
const maps = JSON.parse(readFileSync(new URL('../src/data/geography/mediterranean-region-maps.json', import.meta.url), 'utf8'));
const page = path => readFileSync(new URL(path + 'index.html', dist), 'utf8');
const schema = html => JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];

const countries = {
  turkey: { guides: ['cesme-sigacik', 'bodrum-gokova', 'marmaris-datca', 'gocek-fethiye', 'kas-kekova'], planned: 6 },
  croatia: { guides: ['istria', 'kvarner', 'kornati', 'sibenik-krka', 'split-islands'], planned: 3 },
  montenegro: { guides: ['boka-kotor', 'budva-bar'], planned: 0 },
  albania: { guides: ['vlore-karaburun', 'albanian-riviera'], planned: 0 },
};

test('Mediterranean guide drafts keep their routes private from indexing and include harbour references', () => {
  const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  assert.doesNotMatch(sitemap, /\/draft\/[^/]+\/mediterranean-sailing\//);
  assert.deepEqual(
    Object.values(countries).flatMap(({ guides }) => guides).sort(),
    Object.keys(maps).sort(),
  );
  for (const locale of ['ru', 'ua', 'en']) {
    const directory = `draft/${locale}/mediterranean-sailing/`;
    const index = page(directory);
    assert.equal((index.match(/data-directory-country/g) ?? []).length, 5);
    assert.equal((index.match(/data-directory-guide/g) ?? []).length, 23);
    assert.ok(index.includes(`href="/${locale}/greece-sailing/"`));
    assert.ok(index.includes('id="greece"'));
    const [collection, list] = schema(index);
    assert.equal(collection['@type'], 'CollectionPage');
    assert.equal(list.numberOfItems, 5);
    assert.equal(collection.inLanguage, locale === 'ua' ? 'uk' : locale);
    assert.match(index, /content="noindex, nofollow"/);
    for (const [country, { guides, planned }] of Object.entries(countries)) {
      const countryDirectory = `${directory}countries/${country}/`;
      const countryHtml = page(countryDirectory);
      assert.ok(index.includes(`id="${country}"`), country);
      assert.ok(index.includes(`href="/${countryDirectory}"`), country);
      assert.match(countryHtml, /content="noindex, nofollow"/, country);
      assert.ok(countryHtml.includes(`rel="canonical" href="${previewOrigin + countryDirectory}"`), country);
      assert.equal((countryHtml.match(/data-directory-guide/g) ?? []).length, guides.length, country);
      assert.equal((countryHtml.match(/data-sailing-planned/g) ?? []).length, planned, country);
      const [countryPage, countryBreadcrumbs, countryList] = schema(countryHtml);
      assert.equal(countryPage.url, previewOrigin + countryDirectory);
      assert.equal(countryBreadcrumbs.itemListElement[0].item, previewOrigin + directory);
      assert.equal(countryList.numberOfItems, guides.length);
      for (const [language, code] of [['ru', 'ru'], ['ua', 'uk'], ['en', 'en']]) {
        assert.ok(countryHtml.includes(`hreflang="${code}" href="${previewOrigin}draft/${language}/mediterranean-sailing/countries/${country}/"`), country);
      }
      for (const region of guides) {
        const route = directory + region + '/';
        const html = page(route);
        assert.ok(index.includes(`href="/${route}"`), route);
        assert.ok(countryHtml.includes(`href="/${route}"`), route);
        assert.ok(html.includes(`href="/${countryDirectory}"`), route);
        assert.match(html, /content="noindex, nofollow"/, route);
        const [guide, breadcrumbs] = schema(html);
        assert.equal(guide.url, previewOrigin + route);
        assert.equal(guide.inLanguage, locale === 'ua' ? 'uk' : locale);
        assert.equal(guide.about['@type'], 'Place');
        assert.equal(breadcrumbs.itemListElement[0].item, previewOrigin + countryDirectory);
        assert.equal((html.match(/data-mapped-piers/g) ?? []).length, 2, route);
        assert.equal((html.match(/data-direct-distances/g) ?? []).length, 2, route);
        assert.equal((html.match(/data-geography-photo="med-/g) ?? []).length, 3, route);
        assert.ok(html.includes('id="seasonal-weather"'), route);
        assert.match(html, /<details class="geo-sources" id="references"/, route);
      }
    }
  }
});

test('the sailing atlas links from basins to destinations and regional map anchors in three languages', () => {
  const sitemap = readFileSync(new URL('sitemap.xml', dist), 'utf8');
  assert.doesNotMatch(sitemap, /\/draft\/[^/]+\/sailing-regions\//);
  const pilot = { 'european-atlantic': ['france', 'la-rochelle', 12], caribbean: ['british-virgin-islands', 'tortola', 20] };
  for (const locale of ['ru', 'ua', 'en']) {
    const atlas = `draft/${locale}/sailing-regions/`;
    const atlasHtml = page(atlas);
    assert.ok(atlasHtml.includes(`href="/draft/${locale}/mediterranean-sailing/"`));
    assert.equal((atlasHtml.match(/data-directory-country/g) ?? []).length, 3);
    for (const [basin, [destination, region, minimum]] of Object.entries(pilot)) {
      const area = atlas + basin + '/';
      const landing = area + destination + '/';
      const areaHtml = page(area);
      const html = page(landing);
      assert.ok(atlasHtml.includes(`href="/${area}"`), area);
      assert.ok(areaHtml.includes(`href="/${landing}"`), landing);
      assert.ok((areaHtml.match(/data-basin-destination/g) ?? []).length >= minimum, area);
      for (const output of [atlasHtml, areaHtml, html]) {
        assert.ok(output.includes('content="noindex, nofollow"'));
        assert.ok(output.includes('data-map-lon') && output.includes('data-map-lat'));
      }
      assert.ok(html.includes(`id="${region}"`));
      assert.ok(html.includes(`href="/${landing}#${region}"`));
      assert.equal(schema(html)[1].itemListElement[0].item, previewOrigin + area);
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
