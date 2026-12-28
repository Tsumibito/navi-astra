import {restoreIndex, saveIndex, searchKey} from './search-cache.mjs';
import {standardDocument} from './search-document.mjs';
import { readSections } from '../scripts/section-sitemaps.mjs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse, serialize } from 'parse5';
import * as pagefind from 'pagefind';
import { searchSection } from '../src/lib/site-search.mjs';

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const sitemap = readSections();
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, href]) => new URL(href).pathname)
  .filter(searchSection);
const key = await searchKey(routes);
if (process.env.NAVI_FULL_BUILD !== '1' && await restoreIndex(key)) {
  console.log('Search index reused:', routes.length);
} else {
  await rebuild();
  await saveIndex(key);
}

async function rebuild() {
  const { index, errors } = await pagefind.createIndex({
    excludeSelectors: ['nav', 'footer', '.site-header', '#mobileDrawer', '.astro-photo-strip', 'form', 'dialog', '[hidden]', 'script', 'style', '.geo-related', '.yacht-rail'],
  });
  if (!index) throw Error(errors.join('\n'));

  const counts = {};
  let fastCount = 0;
  try {
    for (const route of routes) {
      const html = await readFile(join('dist', route, 'index.html'), 'utf8');
      const fast = standardDocument(html, route, searchSection(route));
      if (fast) fastCount++;
      const document = fast ?? legacy(html,route);
      if (!document) continue;
      const {language, content} = document;
      const result = await index.addHTMLFile({ url: route, content });
      if (result.errors.length) throw Error(route + ': ' + result.errors.join('\n'));
      if (!result.file || result.file.uniqueWords < 2) throw Error('Empty site search document: ' + route);
      counts[language] = (counts[language] ?? 0) + 1;
    }
    for (const language of ['ru', 'uk', 'en', 'fr', 'de']) {
      if (!counts[language]) throw Error('Empty site search index for ' + language);
    }
    const output = await index.writeFiles({ outputPath: 'dist/pagefind' });
    if (output.errors.length) throw Error(output.errors.join('\n'));
    const manifest = JSON.parse(await readFile('dist/pagefind/pagefind-entry.json', 'utf8'));
    for (const [language, count] of Object.entries(counts)) {
      if (manifest.languages[language]?.page_count !== count) throw Error('Incomplete site search index for ' + language);
    }
    console.log('Site search index:', counts, fastCount);
  } finally {
    await pagefind.close();
  }
}

function legacy(html,route) {
    const page = parse(html);
    const nodes = [...elements(page)];
    const robots = nodes.find((node) => node.tagName === 'meta' && attr(node, 'name') === 'robots');
    if (/\bnoindex\b/i.test(attr(robots ?? {}, 'content') ?? '')) return;
    const canonical = nodes.find((node) => node.tagName === 'link' && attr(node, 'rel') === 'canonical');
    if (attr(canonical ?? {}, 'href') !== 'https://navi.training' + route) return;
    const main = nodes.find((node) => node.tagName === 'main')
      ?? nodes.find((node) => node.tagName === 'body' && attr(node, 'data-navi-evolution'));
    const languageTag = nodes[0]?.attrs.find(({ name }) => name === 'lang');
    const language = languageTag?.value.split('-')[0].toLowerCase();
    if (!main || !language || !languageTag) throw Error('Missing main content or language on ' + route);
    const headings = [...elements(main)];
    const title = headings.find((node) => node.tagName === 'h1');
    title?.attrs.push({ name: 'data-pagefind-weight', value: '6' });
    languageTag.value = language;
    main.attrs.push({ name: 'data-pagefind-body', value: '' },
      { name: 'data-pagefind-filter', value: 'section:' + searchSection(route) });
    return {language, content:serialize(page)};
}
