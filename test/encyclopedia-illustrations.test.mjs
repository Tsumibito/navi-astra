import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { it } from 'node:test';
import { photos } from '../scripts/media-index.mjs';
import metadata from '../src/data/geography/r2-figures.json' with { type: 'json' };

function figureMetadata(path) {
  const name = path.slice('/media/'.length);
  assert.ok(path.startsWith('/media/encyclopedia/') && metadata[name], path);
  assert.equal(metadata[name].sha256, photos[name], path);
  return metadata[name];
}
import { buildSitemapXml, generateSitemapEntries } from '../scripts/generate-sitemap.mjs';

it('provides registered responsive images and localized text for every illustrated concept', async () => {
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
      const large = figureMetadata(figure.src);
      const small = figureMetadata(figure.small);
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

it('describes every figure in the page image schema, including credited detail images', async () => {
  const { encyclopediaImageSchema } = await import('../src/lib/encyclopedia-image-schema.mjs');
  const figures = [
    { src: '/first.webp', width: 1280, height: 850, alt: 'First view', caption: 'First caption' },
    { src: '/detail.webp', width: 640, height: 480, alt: 'Detail view', caption: 'Detail caption', credit: { name: 'Author', license: 'https://example.org/license' } },
  ];
  const page = encyclopediaImageSchema('https://navi.training/en/encyclopedia/example/', figures);
  assert.equal(page.primaryImageOfPage, page.image[0]);
  assert.deepEqual(page.image.map(({ contentUrl, description, caption, width, height }) => ({ contentUrl, description, caption, width, height })), [
    { contentUrl: 'https://navi.training/first.webp', description: 'First view', caption: 'First caption', width: 1280, height: 850 },
    { contentUrl: 'https://navi.training/detail.webp', description: 'Detail view', caption: 'Detail caption', width: 640, height: 480 },
  ]);
  assert.equal(page.image[1].creditText, 'Author');
  assert.equal(page.image[1].license, 'https://example.org/license');
  assert.equal(encyclopediaImageSchema('https://navi.training/', []), null);
});

it('includes verified rights for the bowline photograph and crops only', async () => {
  const { encyclopediaImageSchema } = await import('../src/lib/encyclopedia-image-schema.mjs');
  const registry = JSON.parse(await readFile('src/data/encyclopedia-illustrations.json', 'utf8'));
  const figures = Object.values(registry).flat();
  const { image } = encyclopediaImageSchema('https://navi.training/', figures);
  const copies = image.filter(item => item.acquireLicensePage?.includes('Knot-bowline-ABoK_1010-USCG.jpg'));
  assert.equal(copies.length, 3);
  for (const item of copies) {
    assert.equal(item.creator.name, 'USCG PTC Developer');
    assert.equal(item.copyrightNotice, '© USCG PTC Developer');
    assert.equal(item.acquireLicensePage, 'https://commons.wikimedia.org/wiki/File:Knot-bowline-ABoK_1010-USCG.jpg#Licensing');
  }
  assert.ok(image.some(item => !item.creditText && !item.creator && !item.copyrightNotice && !item.acquireLicensePage));
});
