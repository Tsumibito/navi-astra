import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { studioEncyclopediaTranslations } from '../src/lib/studio-encyclopedia-translations.mjs';

const original = {
  id: 100,
  locale: 'en',
  canonicalKey: 'sample',
  route: '/en/encyclopedia/sample/',
  term: 'Sample',
  definition: 'A definition',
  content: 'Reviewed explanation',
  seoTitle: 'Sample term',
  seoDescription: 'A reviewed explanation.',
  usageNotes: '',
  faqs: [],
};
const { term, definition, content, seoTitle, seoDescription, usageNotes } = original;
const translatedFields = { term, definition, content, seoTitle, seoDescription, usageNotes };
const sourceVersion = createHash('sha256')
  .update(JSON.stringify([term, definition, content, seoTitle, seoDescription, usageNotes]))
  .digest('hex');
const released = {
  ...original,
  reviewedTranslations: {
    sourceVersion,
    editions: {
      fr: { ...translatedFields, route: '/fr/encyclopedia/exemple/' },
      de: { ...translatedFields, route: '/de/encyclopedia/beispiel/' },
    },
  },
};

test('a reviewed pair travels with its released English revision and retains any existing public URLs', () => {
  assert.deepEqual(studioEncyclopediaTranslations([original], []), []);
  const legacy = { canonicalKey: 'sample', locale: 'fr', route: '/fr/encyclopedia/exemple/', content: 'old' };
  const rendered = studioEncyclopediaTranslations([released], [legacy]);
  assert.deepEqual(rendered.map(row => [row.locale, row.route, row.sourceRoute]), [
    ['fr', '/fr/encyclopedia/exemple/', original.route],
    ['de', '/de/encyclopedia/beispiel/', original.route],
  ]);
  assert.equal(rendered[0].content, content);
  assert.equal(rendered[0].reviewedTranslations, undefined);
});

test('rejects a stale source, incomplete pair and URL changes or collisions', () => {
  assert.throws(() => studioEncyclopediaTranslations([{ ...released, content: 'Changed' }], []), /stale/);
  const { fr } = released.reviewedTranslations.editions;
  assert.throws(() => studioEncyclopediaTranslations([
    { ...released, reviewedTranslations: { sourceVersion, editions: { fr } } },
  ], []), /Invalid/);
  for (const legacy of [
    { ...fr, canonicalKey: 'someone else', locale: 'fr' },
    { ...fr, canonicalKey: 'sample', locale: 'fr', route: '/fr/encyclopedia/ancienne-page/' },
  ]) assert.throws(() => studioEncyclopediaTranslations([released], [legacy]), /Invalid/);
});
