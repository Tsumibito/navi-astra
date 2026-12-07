import { readFile } from 'node:fs/promises';
import { editorialSourceForTerm } from '../src/lib/encyclopedia-links.mjs';

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/check-encyclopedia-backlinks.mjs <draft-batch.json>');

const snapshot = JSON.parse(await readFile(new URL('../src/data/payload-content.json', import.meta.url), 'utf8'));
const published = new Set([
  ...snapshot.entries.filter(({ kind }) => kind === 'post').map(({ route }) => route),
  ...snapshot.encyclopedia.map(({ route }) => route),
]);
const concepts = JSON.parse(await readFile(file, 'utf8'));
if (!Array.isArray(concepts) || !concepts.length) throw new Error('Expected a non-empty array of Studio concept drafts.');

const issues = [];
for (const { canonical_key, editions } of concepts) {
  if (!Array.isArray(editions) || editions.length !== 3 || new Set(editions.map(({ locale }) => locale)).size !== 3 ||
      editions.some(({ locale }) => !['ru', 'uk', 'en'].includes(locale))) {
    issues.push(`${canonical_key}: expected RU/UK/EN editions`);
    continue;
  }
  for (const { locale, slug, content } of editions) {
    const route = `/${locale === 'uk' ? 'ua' : locale}/encyclopedia/${slug}/`;
    const source = editorialSourceForTerm({ locale, route, content });
    if (!source || !published.has(source)) issues.push(`${route}: choose a standalone link to a published article or term in the same language`);
  }
}
if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Editorial backlink sources verified for ${concepts.length * 3} editions`);
}
