import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('uses the ISO uk language code for Ukrainian documents', async () => {
  const layout = await read('src/layouts/BaseLayout.astro');
  const validator = await read('scripts/validate-build.mjs');
  const localePolicy = await read('src/lib/site-locales.mjs');
  assert.match(localePolicy, /htmlLanguage = .*locale === 'ua' \? 'uk' : locale/);
  assert.match(layout, /const htmlLang = htmlLanguage\(locale\)/);
  assert.match(layout, /<html lang=\{htmlLang\}>/);
  assert.match(validator, /htmlLanguage\(locale\)/);
});

test('publishes reciprocal encyclopedia hreflang links', async () => {
  const page = await read('src/pages/[locale]/encyclopedia/[slug].astro');
  const validator = await read('scripts/validate-build.mjs');
  assert.match(page, /canonicalKey === term\.canonicalKey/);
  assert.match(page, /languageHrefs=\{languageHrefs\}/);
  assert.match(validator, /encyclopedia hreflang/);
});

test('redirects retired Search Console URLs to current canonical routes', async () => {
  const redirects = await read('public/_redirects');
  for (const legacy of [
    '/ru/tags/yahtennaya-shkola ',
    '/en/team/aleksej-burlakov ',
    '/ru/team/undefined ',
    '/ua/post/vidy-parusnyh-yaht---raznovidnosti-i-otlichiya ',
    '/en/yachting-for-everyone ',
    '/ru/home ',
  ]) {
    assert.ok(redirects.includes(legacy), `missing redirect for ${legacy.trim()}`);
  }
});

test('shared navigation links point directly to trailing-slash canonical routes', async () => {
  const shell = await read('src/lib/site-shell.mjs');
  const lexical = await read('src/lib/render-lexical.mjs');
  for (const section of ['blog', 'encyclopedia', 'charter']) {
    assert.ok(shell.includes('`${prefix}/' + section + '/`'));
  }
  assert.match(lexical, /url\.pathname \+= '\/'/);
});

test('redirects migrated tag and article slugs directly to their equivalents', async () => {
  const redirects = new Set((await read('public/_redirects')).split('\n'));
  const replacements = [
    ['/ru/tags/arenda-yaht', '/ru/tags/yacht-charter/'],
    ['/ua/tags/zhizn-na-bortu', '/ua/tags/life-onboard/'],
    ['/en/blog/catamaran-speed-myth-or-reality-for-cruising-catamarans', '/en/blog/skorost-katamarana-mif-ili-realnost-dlya-kruiznyh-katamaranov/'],
    ['/en/blog/a-day-on-the-boat-a-detailed-guide-for-beginners', '/en/blog/den-na-yahte-podrobnyy-gayd-dlya-novichkov/'],
  ];
  for (const [source, target] of replacements) {
    assert.ok(redirects.has(`${source} ${target} 301`), source);
    assert.ok(redirects.has(`${source}/ ${target} 301`), source);
  }
});

test('each study guide links to its own articles in all supported languages', async () => {
  const { tagStudyGuides } = await import('../src/data/tag-study-guides.mjs');
  const { entries } = JSON.parse(await read('src/data/payload-content.json'));
  const routes = new Set(entries.map(({ route }) => route));
  const theory = new Set(tagStudyGuides['sailing-theory'].posts);
  const training = tagStudyGuides['sailing-training'].posts;
  assert.ok(training.every((slug) => !theory.has(slug)));
  for (const locale of ['ru', 'ua', 'en']) {
    for (const slug of [...theory, ...training]) {
      assert.ok(routes.has(`/${locale}/blog/${slug}/`), `${locale}/${slug}`);
    }
  }
});
