import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readSections, section } from '../scripts/section-sitemaps.mjs';

const read = file => readFileSync(file, 'utf8');
test('the public sitemap index preserves every canonical entry including images and hreflang exactly once', () => {
  const records = xml => (xml.match(/<url>[\s\S]*?<\/url>/g) ?? []).sort();
  const expected = records(read('public/sitemap.xml'));
  assert.ok(expected.length);
  assert.deepEqual(records(readSections()), expected);
  for (const [path, name] of [
    ['/en/sailing-regions/basins/adriatic-sea/','basins'],
    ['/ru/sailing-regions/antigua-sailing-coast/','regions'],
    ['/fr/sailing-regions/antigua-sailing-coast/shirley-heights/','places'],
    ['/ua/yacht-routes/','routes'], ['/en/blog/','blog'], ['/en/encyclopedia/','encyclopedia'],
  ]) {
    assert.equal(section(path), name);
    assert.ok(read('dist/sitemap.xml').includes('/sitemap-' + name + '.xml'));
  }
});

test('island planning links and titles stay in the selected language', () => {
  for (const locale of ['ru','ua','en','fr','de']) {
    const base = '/' + locale + '/sailing-regions/';
    const page = path => read('dist' + base + path + '/index.html');
    const basin = page('basins/lesser-antilles');
    for (const path of ['antigua-sailing-coast/shirley-heights','martinique-sailing-coast/marina-le-marin',
      'grenada-carriacou-sailing/tyrell-bay-carriacou','st-vincent-grenadines-sailing/tobago-cays-marine-park']) {
      const link = 'href="' + base + path + '/"';
      assert.ok(basin.includes(link), link);
      assert.ok(page(path.split('/')[0]).includes(link), link);
      const html = page(path);
      assert.match(html, /<title>[^<]+ – [^<]+<\/title>/);
      if (locale !== 'en') assert.doesNotMatch(html, /<title>[^<]+ – (?:Berthing|Nearby|Weather|View over)/);
    }
    assert.match(page('basins/adriatic-sea'), /<title>[^<]+ – [^<]+<\/title>/);
  }
});

test('shore suggestions distinguish Carriacou from Grenada', () => {
  const path = 'dist/en/sailing-regions/grenada-carriacou-sailing/';
  const tyrell = read(path + 'tyrell-bay-carriacou/index.html');
  assert.match(tyrell, /href="[^"]+hillsborough-carriacou\/"/);
  assert.match(tyrell, /href="[^"]+sandy-island-carriacou\/"/);
  assert.doesNotMatch(tyrell, /href="[^"]+grand-anse-grenada\/"/);
});
