import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { checkLocal, photos } from './media-index.mjs';
import { mediaDirectory } from '../src/lib/media-storage.mjs';

const dist = 'dist';
const controls = new Set(['_headers', '_redirects', '_routes.json', '_worker.js']);
const worker = process.env.NAVI_STATIC_WORKER === "1";
const maximumFiles = worker || process.env.NAVI_PAGES_LIMIT === '100000' ? 100_000 : 20_000;
const maximumSize = 25 * 1024 * 1024;
const photoNames = await checkLocal(dist);
const mediaPaths = photoNames.map(name => mediaDirectory + '/' + name);
const { release } = JSON.parse(await readFile(join(dist, '.well-known/navi-release.json'), 'utf8'));
const commit = process.env.CF_PAGES_COMMIT_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (!/^[0-9a-f]{40,64}$/.test(commit)) throw Error('Could not determine release commit');

if(worker){
  const {packYachts}=await import('./pack-yachts.mjs');
  await Promise.all([packYachts(dist),import('./pack-pagefind-fragments.mjs')]);
}
const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile())
  .map(entry => join(entry.parentPath, entry.name).slice(dist.length + 1))
  .filter(file => !controls.has(file) && !file.startsWith('_worker.js/'));
const external = new Set(mediaPaths);
let uploaded = files.filter(file => !external.has(file));
let directSamples=[];
if (worker) {
  const {planCatalogue} = await import('./catalogue-routing.mjs');
  const {direct,packed}=planCatalogue(uploaded,maximumFiles);
  if(packed.length) throw Error('Static asset budget exceeded');
  for(const lang of ['ru','en','ua','de','fr']) {
    const first=uploaded.find(file=>file.startsWith('_fleet/'));
    directSamples.push('/'+lang+'/yachts/'+first.slice(7,-4)+'/');
    for(const group of ['sailing-regions/locations','yacht-charter']){
      const sample=direct.find(path=>path.startsWith(lang+'/'+group+'/'));
      if(!sample) throw Error('Missing static catalogue '+lang+'/'+group);
      directSamples.push('/'+sample.slice(0,-10));
    }
  }
  await unlink(join(dist,'_routes.json'));
  const headers=join(dist,'_headers');
  await writeFile(headers,(await readFile(headers,'utf8'))+'\nhttps://:worker.alex-mon-navi.workers.dev/*\n  X-Robots-Tag: noindex\n');
  console.log('Direct static catalogue pages excluding bundled yachts:',direct.length);
} else if (process.env.NAVI_CATALOGUE_R2 === '1') {
  const {planCatalogue} = await import('./catalogue-routing.mjs');
  const {stageCatalogue} = await import('./catalogue-packs.mjs');
  const {direct,packed,exclude} = planCatalogue(uploaded,maximumFiles);
  const samples=new Map();
  for(const file of direct.sort()) {
    const group=file.split('/').slice(0,2).join('/')+(file.startsWith('ru/yachts/')?file[10]:'');
    if(!samples.has(group)) samples.set(group,'/'+file.slice(0,-10));
  }
  directSamples=[...samples.values()];
  console.log('Direct static catalogue pages excluding bundled yachts:',direct.length,'packed:',packed.length);
  if(packed.length) {
    await stageCatalogue(dist,packed,exclude);
    const removed = new Set(packed);
    uploaded = uploaded.filter(file=>!removed.has(file));
    uploaded.push(...(await readdir(join(dist,'catalogue-index'))).map(name=>'catalogue-index/'+name));
  }
}
const counts = {};
const tooLarge = [];
for (const file of uploaded) {
  const size = (await stat(join(dist, file))).size;
  if (size > maximumSize) tooLarge.push(file);
  const category = file.startsWith('pagefind/') ? 'search' : file.startsWith('media/') ? 'media' : file.endsWith('.html') ? 'html' : 'other';
  counts[category] = (counts[category] ?? 0) + 1;
}
console.log('Cloudflare assets:', { total: uploaded.length, maximum: maximumFiles, externalMedia: Object.keys(photos).length, ...counts });
if (uploaded.length > maximumFiles || tooLarge.length) {
  throw Error('Cloudflare Pages asset limit exceeded' + (tooLarge.length ? ': ' + tooLarge.join(', ') : ''));
}
if (uploaded.length >= maximumFiles * 0.8) console.warn('Cloudflare Pages asset usage is at least 80%');

const hash = createHash('sha256').update(commit);
for (const file of ['src/data/payload-content.json', 'src/data/payload-certificates.json', ...files.filter(name => /^sitemap(-[a-z]+)?\.xml$/.test(name)).sort().map(name => join(dist, name))]) {
  hash.update(createHash('sha256').update(await readFile(file)).digest());
}
await writeFile(join(dist, '.well-known/navi-release.json'), JSON.stringify({ release, commit, directSamples, build: hash.digest('hex') }) + '\n');
for (const file of mediaPaths) await unlink(join(dist, file));
