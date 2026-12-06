import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { it } from 'node:test';
import sharp from 'sharp';
import { buildSitemapXml, generateSitemapEntries } from '../scripts/generate-sitemap.mjs';

it('provides local responsive images and localized text for every illustrated concept', async () => {
  const registry = JSON.parse(await readFile('src/data/encyclopedia-illustrations.json', 'utf8'));
  const { encyclopedia } = JSON.parse(await readFile('src/data/payload-content.json', 'utf8'));
  const assets = new Set();
  for (const [concept, figures] of Object.entries(registry)) {
    assert.ok(figures.length >= 1 && figures.length <= 2, concept);
    const editions = encyclopedia.filter((term) => term.canonicalKey === concept);
    if (editions.length) {
      assert.deepEqual(new Set(editions.map((term) => term.locale)), new Set(['ru', 'uk', 'en']), concept);
    }
    for (const figure of figures) {
      for (const path of [figure.src, figure.small]) {
        assert.ok(!assets.has(path), `Image shared by separate figures: ${path}`);
        assets.add(path);
      }
      for (const locale of ['ru', 'ua', 'en']) {
        assert.ok(figure.copy[locale]?.alt.trim() && figure.copy[locale]?.caption.trim(), `${concept} / ${locale}`);
      }
      const large = await sharp(`public${figure.src}`).metadata();
      const small = await sharp(`public${figure.small}`).metadata();
      assert.equal(large.format, 'webp');
      assert.equal(small.format, 'webp');
      assert.equal(large.width, figure.width);
      assert.equal(large.height, figure.height);
      assert.equal(small.width, 640);
      assert.ok(Math.abs(small.height - large.height * 640 / large.width) <= 1);
    }
  }
});

it('lists each full-size illustration on the matching published sitemap editions', async () => {
  const registry = JSON.parse(await readFile('src/data/encyclopedia-illustrations.json', 'utf8'));
  const { encyclopedia } = JSON.parse(await readFile('src/data/payload-content.json', 'utf8'));
  const entries = await generateSitemapEntries();
  const byRoute = new Map(entries.map((entry) => [entry.route, entry]));
  for (const term of encyclopedia) {
    const expected = (registry[term.canonicalKey] || []).map((figure) => figure.src);
    assert.deepEqual(byRoute.get(term.route)?.images ?? [], expected, term.route);
  }
  const xml = buildSitemapXml(entries);
  assert.match(xml, /xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1"/);
  assert.equal([...xml.matchAll(/<image:loc>/g)].length, entries.flatMap(({ images = [] }) => images).length);
});
