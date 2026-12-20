import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mediaImagePaths, photoManifest } from './geography-photo-assets.mjs';
import { mediaDirectory } from '../src/lib/media-storage.mjs';

const dist = 'dist';
const controls = new Set(['_headers', '_redirects', '_routes.json', '_worker.js']);
const maximumFiles = 20_000;
const maximumSize = 25 * 1024 * 1024;
const media = JSON.parse(await readFile(photoManifest, 'utf8'));
const photoNames = await mediaImagePaths(dist);
const expectedPhotos = new Set(photoNames);
const missing = photoNames.filter(name => !Object.hasOwn(media, name));
const stale = Object.keys(media).filter(name => !expectedPhotos.has(name));
if (missing.length || stale.length) {
  throw Error('Run npm run stage:media. Unstaged: ' + missing.length + '; stale: ' + stale.length +
    '. Examples: ' + [...missing, ...stale].slice(0, 6).join(', '));
}
const mediaPaths = photoNames.map(name => mediaDirectory + '/' + name);
const { release } = JSON.parse(await readFile(join(dist, '.well-known/navi-release.json'), 'utf8'));
const commit = process.env.CF_PAGES_COMMIT_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (!/^[0-9a-f]{40,64}$/.test(commit)) throw Error('Could not determine release commit');

for (const name of photoNames) {
  const bytes = await readFile(join(dist, mediaDirectory, name));
  if (createHash('sha256').update(bytes).digest('hex') !== media[name]) {
    throw Error('Stage updated photo in R2 before releasing: ' + name);
  }
}

if (process.env.NAVI_CATALOGUE_R2 === '1') {
  const {stageCatalogue} = await import('./catalogue-packs.mjs');
  await stageCatalogue(dist, await readdir(dist,{recursive:true}));
}

const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile())
  .map(entry => join(entry.parentPath, entry.name).slice(dist.length + 1))
  .filter(file => !controls.has(file) && !file.startsWith('_worker.js/'));
const external = new Set(mediaPaths);
const uploaded = files.filter(file => !external.has(file));
const counts = {};
const tooLarge = [];
for (const file of uploaded) {
  const size = (await stat(join(dist, file))).size;
  if (size > maximumSize) tooLarge.push(file);
  const category = file.startsWith('pagefind/') ? 'search' : file.startsWith('media/') ? 'media' : file.endsWith('.html') ? 'html' : 'other';
  counts[category] = (counts[category] ?? 0) + 1;
}
console.log('Cloudflare Pages assets:', { total: uploaded.length, maximum: maximumFiles, externalMedia: mediaPaths.length, ...counts });
if (uploaded.length > maximumFiles || tooLarge.length) {
  throw Error('Cloudflare Pages asset limit exceeded' + (tooLarge.length ? ': ' + tooLarge.join(', ') : ''));
}
if (uploaded.length >= maximumFiles * 0.8) console.warn('Cloudflare Pages asset usage is at least 80%');

const hash = createHash('sha256').update(commit);
for (const file of ['src/data/payload-content.json', 'src/data/payload-certificates.json', ...files.filter(name => /^sitemap(-[a-z]+)?\.xml$/.test(name)).sort().map(name => join(dist, name))]) {
  hash.update(createHash('sha256').update(await readFile(file)).digest());
}
await writeFile(join(dist, '.well-known/navi-release.json'), JSON.stringify({ release, commit, build: hash.digest('hex') }) + '\n');
for (const file of mediaPaths) await unlink(join(dist, file));
