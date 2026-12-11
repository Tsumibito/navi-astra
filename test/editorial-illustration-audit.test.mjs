import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkIllustrationCounts, editorialImages } from '../scripts/audit-editorial-illustrations.mjs';
import { localizeEncyclopediaFigures } from '../src/lib/encyclopedia-figures.mjs';

const group = counts => ({
  'post:1': Object.entries(counts).map(([locale, count]) => ({ locale, count, route: `/${locale}/blog/example/` })),
});

test('counts one image per editorial placement regardless of responsive variants and layout images', () => {
  const html = '<img src="/cover.webp"><div class="post-prose"><picture><source srcset="/fr.avif 1280w">' +
    '<img src="/fr.webp" alt="Schéma d’un winch"></picture><template><img src="/hidden"></template></div>';
  assert.deepEqual(editorialImages(html, 'post-prose'), [{ src: '/fr.webp', alt: 'Schéma d’un winch' }]);
  assert.equal(editorialImages(html, 'article-copy'), null);
});

test('blocks a loss on one or every language, including when recording changes', () => {
  const saved = { 'post:1': 2 };
  assert.match(checkIllustrationCounts(group({ en: 2, fr: 1 }), saved).problems[0], /fr\/blog/);
  assert.match(checkIllustrationCounts(group({ en: 0, fr: 0 }), saved, { record: true }).problems[0], /Lost/);
  assert.match(checkIllustrationCounts(group({ en: 2, fr: 1 }), {}, { record: true }).problems[0], /Unequal/);
});

test('records matching additions and keeps existing gaps visible without permitting new ones', () => {
  const saved = { 'post:1': { en: 2, fr: 1 } };
  assert.equal(checkIllustrationCounts(group({ en: 2, fr: 1 }), saved).legacy.length, 1);
  assert.match(checkIllustrationCounts(group({ en: 2, fr: 1, de: 1 }), saved).problems[0], /Lost/);
  assert.match(checkIllustrationCounts(group({ en: 2, fr: 2 }), saved).problems[0], /record/);
  assert.deepEqual(checkIllustrationCounts(group({ en: 2, fr: 2 }), saved, { record: true }).next, { 'post:1': 2 });
});

test('a localized encyclopedia image replaces one shared placement and retains localized copy', () => {
  const base = { src: '/diagram.webp', small: '/diagram-small.webp', width: 1200, height: 800 };
  const german = { src: '/diagram-de.webp', small: '/diagram-de-small.webp', width: 1000, height: 800 };
  const alt = { alt: 'Eine Winsch', caption: 'Die Winsch am Süll' };
  const figures = [{ ...base, copy: { en: { alt: 'Winch', caption: 'Deck winch' } }, variants: { de: german } }];
  assert.deepEqual(localizeEncyclopediaFigures(figures, 'de', { [base.src]: { de: alt } }), [{ ...german, ...alt }]);
  assert.equal(localizeEncyclopediaFigures(figures, 'en')[0].src, base.src);
});
