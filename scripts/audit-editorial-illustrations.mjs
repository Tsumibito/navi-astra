import { registered } from './media-index.mjs';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { parse } from 'parse5';
import encyclopediaFigures from '../src/data/encyclopedia-illustrations.json' with { type: 'json' };

const origin = 'https://navi.training';
const dist = new URL('../dist/', import.meta.url);
const baselineFile = new URL('../src/data/editorial-illustration-counts.json', import.meta.url);
const attribute = (node, name) => node.attrs?.find(attr => attr.name === name)?.value;

function* descendants(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* descendants(child);
}

export function editorialImages(html, container) {
  const content = [...descendants(parse(html))].find(node => attribute(node, 'class')?.split(/\s+/).includes(container));
  if (!content) return null;
  return [...descendants(content)].filter(node => node.tagName === 'img' && attribute(node, 'role') !== 'presentation')
    .map(node => ({ src: attribute(node, 'src')?.trim(), alt: attribute(node, 'alt')?.trim() }));
}

export function checkIllustrationCounts(groups, baseline, { record = false } = {}) {
  const problems = [];
  const legacy = [];
  const next = {};
  for (const [id, editions] of Object.entries(groups).sort(([a], [b]) => a.localeCompare(b))) {
    const saved = baseline[id] ?? 0;
    const goal = typeof saved === 'number' ? saved : Math.max(...Object.values(saved));
    const actual = Object.fromEntries(editions.map(({ locale, count }) => [locale, count]).sort());
    const highest = Math.max(...Object.values(actual));
    const mismatch = Object.values(actual).some(count => count !== highest);
    const describe = editions.map(({ count, route }) => `${route} = ${count}`).join(', ');
    const previous = locale => typeof saved === 'number' ? saved : (saved[locale] ?? goal);
    const lost = editions.filter(({ locale, count }) => count < previous(locale));
    if (lost.length) {
      problems.push(`Lost editorial illustrations (${id}): ${lost.map(({ locale, count, route }) =>
        `${route} has ${count}, previously ${previous(locale)}`).join(', ')}`);
      continue;
    }
    const knownMismatch = typeof saved === 'object' && highest === goal &&
      editions.every(({ locale, count }) => count === goal || Object.hasOwn(saved, locale));
    if (mismatch && !knownMismatch) {
      problems.push(`Unequal editorial illustration counts (${id}): ${describe}`);
      continue;
    }
    const changed = editions.some(({ locale, count }) => count !== previous(locale));
    if (changed && !record) {
      problems.push(`Review and record the changed illustration counts (${id}): ${describe}`);
      continue;
    }
    if (mismatch) legacy.push(`${id}: ${describe}`);
    if (highest) next[id] = mismatch ? actual : highest;
  }
  for (const id of Object.keys(baseline)) {
    if (!Object.hasOwn(groups, id)) problems.push(`Illustrated editorial group is missing: ${id}`);
  }
  return { problems, legacy, next };
}

export async function auditEditorialIllustrations({ record = false } = {}) {
  const { editorialPayload } = await import('../src/lib/translated-editorial.mjs');
  const pages = [
    ...editorialPayload.entries.filter(row => row.kind === 'post').map(row => [`post:${row.id}`, row, 'post-prose']),
    ...editorialPayload.encyclopedia.map(row => [`term:${row.canonicalKey}`, row, 'article-copy']),
  ];
  const baseline = JSON.parse(await readFile(baselineFile, 'utf8'));
  const groups = {};
  const problems = [];
  const checkedAssets = new Map();
  for (const [id, { route, locale }, container] of pages) {
    const html = await readFile(new URL(route.slice(1) + 'index.html', dist), 'utf8');
    const images = editorialImages(html, container);
    if (!images) {
      problems.push(`Cannot find editorial body: ${route}`);
      continue;
    }
    (groups[id] ??= []).push({ route, locale, count: images.length });
    for (const [index, { src, alt }] of images.entries()) {
      if (!alt) problems.push(`Missing illustration alt text: ${route} #${index + 1}`);
      if (!src) {
        problems.push(`Missing illustration src: ${route} #${index + 1}`);
        continue;
      }
      const url = new URL(src, origin + route);
      if (url.origin !== origin) continue;
      if (!checkedAssets.has(url.pathname)) {
        const asset = new URL('.' + url.pathname, dist);
        checkedAssets.set(url.pathname, registered(url.pathname) || await stat(asset).then(info => info.isFile() && info.size > 0, () => false));
      }
      if (!checkedAssets.get(url.pathname)) problems.push(`Missing local illustration: ${route} → ${url.pathname}`);
    }
  }
  for (const [concept, figures] of Object.entries(encyclopediaFigures)) {
    const id = `term:${concept}`;
    if (groups[id] && baseline[id] === undefined) baseline[id] = figures.length;
  }
  const audit = checkIllustrationCounts(groups, baseline, { record });
  problems.push(...audit.problems);
  if (record && !problems.length) await writeFile(baselineFile, JSON.stringify(audit.next, null, 2) + '\n');
  return { problems, legacy: audit.legacy, pages: pages.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { problems, legacy, pages } = await auditEditorialIllustrations({ record: process.argv.includes('--record') });
  if (legacy.length) console.log(`Existing illustration gaps to review (${legacy.length}):\n${legacy.join('\n')}`);
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exitCode = 1;
  } else console.log(`Verified editorial illustrations on ${pages} pages.`);
}
