import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function section(path) {
  const [,lang,area,group,id] = path.split('/');
  if (!lang) return 'site';
  if (area === 'tags' || area === 'blog' || area === 'encyclopedia') return area;
  if (area === 'yacht-routes') return 'routes';
  if (area === 'yacht-charter' || area === 'yachts') return 'charter';
  if (area === 'greece-sailing') return 'regions';
  if (area !== 'sailing-regions') return 'site';
  if (group === 'basins') return path.split('/').filter(Boolean).length > 5 ? 'places' : 'basins';
  if (group === 'countries' || !group) return 'regions';
  if (group === 'transport' || group === 'marina-networks') return 'infrastructure';
  return id ? 'places' : 'regions';
}

const origin = 'https://navi.training/';
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

export function readSections(dir = 'dist') {
  const index = readFileSync(join(dir,'sitemap.xml'),'utf8');
  const files = locations(index);
  if (!index.includes('<sitemapindex ') || !files.length || new Set(files).size !== files.length) throw Error('Invalid sitemap index');
  return files.map(url => {
    const file = url.slice(origin.length);
    if (!url.startsWith(origin) || !/^sitemap-[a-z]+\.xml$/.test(file)) throw Error('Unexpected sitemap: ' + url);
    const xml = readFileSync(join(dir,file),'utf8');
    if (!xml.includes('<urlset ') || !locations(xml).length) throw Error('Empty sitemap: ' + file);
    return xml;
  }).join('\n');
}

// Partition the canonical build artefact without reserializing images or hreflang.
export function splitSitemap(dir) {
  const target = join(dir,'sitemap.xml');
  const source = readFileSync(target,'utf8');
  const groups = new Map();
  const records = xml => xml.match(/  <url>[\s\S]*?<\/url>/g) ?? [];
  const original = records(source);
  const urls = locations(source);
  if (!original.length || original.length !== urls.length || new Set(urls).size !== urls.length) throw Error('Invalid URL inventory');
  for (const record of original) {
    const key = section(new URL(locations(record)[0]).pathname);
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(record);
  }
  const header = source.slice(0,source.indexOf('  <url>'));
  const index = [header.slice(0,header.indexOf('<urlset')), '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
  for (const [key,items] of [...groups].sort(([a],[b]) => a.localeCompare(b))) {
    const file = 'sitemap-' + key + '.xml';
    writeFileSync(join(dir,file),header + items.join('\n') + '\n</urlset>\n');
    index.push('  <sitemap><loc>' + origin + file + '</loc></sitemap>');
    console.log(file, items.length);
  }
  writeFileSync(target,index.join('\n') + '\n</sitemapindex>\n');
  if (records(readSections(dir)).sort().join() !== original.sort().join()) throw Error('Sitemap partition mismatch');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) splitSitemap('dist');
