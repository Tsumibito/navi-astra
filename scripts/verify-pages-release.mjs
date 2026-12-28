import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';
import { photoManifest } from './geography-photo-assets.mjs';
import { mediaDirectory, photoMimeType } from '../src/lib/media-storage.mjs';

const origin = process.argv[2] || 'https://navi.training';
const marker = '/.well-known/navi-release.json';
const expected = JSON.parse(await readFile('dist' + marker, 'utf8'));
if (!expected.build || !expected.commit) throw Error('Missing prepared build marker');
const url = new URL(marker, origin);
url.searchParams.set('build', expected.build);
let confirmed = false;
for (let attempt = 0; attempt < 18; attempt++) {
  if (attempt) await setTimeout(5000);
  try {
    const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(6000) });
    if (!response.ok) continue;
    const live = await response.json();
    if (live.release === expected.release && live.commit === expected.commit && live.build === expected.build) {
      confirmed = true;
      break;
    }
  } catch (error) {
    if (!(error instanceof TypeError || error instanceof SyntaxError || error.name === 'TimeoutError')) throw error;
  }
}
if (!confirmed) throw Error('Public site has not confirmed build ' + expected.build);
console.log('Verified public build ' + expected.build + ' (' + expected.commit + ')');

const photos = JSON.parse(await readFile(photoManifest, 'utf8'));
const entries = Object.entries(photos);
const auditAll = process.argv.includes('--all-photos');
const formats = new Set(entries.map(([name]) => photoMimeType(name)));
const sample = new Set([...formats].flatMap(format => {
  const candidates = entries.filter(([name]) => photoMimeType(name) === format);
  const count = Math.min(20, candidates.length);
  return Array.from({ length: count }, (_, index) =>
    candidates[Math.floor(index * candidates.length / count)][0]);
}));
const targets = auditAll ? entries : entries.filter(([name]) => sample.has(name));

async function verifyPhoto(name, digest) {
  const asset = new URL('/' + mediaDirectory + '/' + name.split('/').map(encodeURIComponent).join('/'), origin);
  asset.searchParams.set('media-check', expected.build.slice(0, 14));
  const checkBytes = sample.has(name);
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(asset, {
        method: checkBytes ? 'GET' : 'HEAD',
        signal: AbortSignal.timeout(15000),
        redirect: 'error',
      });
      const type = photoMimeType(name);
      if (!response.ok || response.headers.get('Content-Type') !== type) {
        throw Error('Unexpected image response ' + response.status);
      }
      if (response.headers.get('X-Navi-Media') !== 'r2') throw Error('Image did not come from R2');
      if (checkBytes) {
        const bytes = Buffer.from(await response.arrayBuffer());
        if (createHash('sha256').update(bytes).digest('hex') !== digest) throw Error('Image checksum differs');
      }
      return;
    } catch (error) {
      if (attempt === 2) throw Error('Public R2 photo failed: ' + asset, { cause: error });
      await setTimeout(500 * 2 ** attempt);
    }
  }
}

for (let offset = 0; offset < targets.length; offset += 32) {
  await Promise.all(targets.slice(offset, offset + 32).map(([name, digest]) => verifyPhoto(name, digest)));
}
console.log('Verified ' + targets.length + ' public R2 photo variants, ' + sample.size + ' with checksums');

// Exercise the same public host that serves users. Never accept a static fallback
// or a soft 404 for a URL included in the deployed catalogue.
const {readdir} = await import('node:fs/promises');
if ((await readdir('dist')).includes('catalogue-index')) {
  const paths = [];
  for (const file of await readdir('dist/catalogue-index')) {
    const {entries: packed} = JSON.parse(await readFile('dist/catalogue-index/'+file,'utf8'));
    paths.push(...Object.keys(packed));
  }
  const probes = [];
  for (const locale of ['ru','ua','en','fr','de']) {
    for (const type of ['sailing-regions/locations','yacht-charter','yachts']) {
      const path = paths.find(p=>p.startsWith('/'+locale+'/'+type+'/'));
      if (path) probes.push(path);
    }
  }
  if (!probes.length) throw Error('Empty catalogue index');
  for (const path of probes) {
    const live = await fetch(new URL(path+'?utm_source=release-check',origin),{redirect:'manual',signal:AbortSignal.timeout(15000)});
    if (live.status!==200 || live.headers.get('X-Navi-Catalogue')!=='r2' ||
        !(await live.text()).includes('href="https://navi.training'+path+'"')) throw Error('Catalogue verification failed '+path);
  }
  const samplePath = probes[0];
  const short = await fetch(new URL(samplePath.slice(0,-1)+'?utm_source=release-check',origin),{redirect:'manual'});
  if (short.status!==301 || short.headers.get('location')!==new URL(samplePath+'?utm_source=release-check',origin).href)
    throw Error('Catalogue slash redirect failed');
  const absent = await fetch(new URL(samplePath+'missing-guide-check/',origin),{redirect:'manual'});
  if (absent.status!==404) throw Error('Unexpected missing guide response '+absent.status);
  console.log('Verified public R2 catalogue:',paths.length,'pages,',probes.length,'probes, redirect and 404');
}

for(const path of expected.directSamples ?? []) {
  const response=await fetch(new URL(path+'?utm_source=release-check',origin),{redirect:'manual',signal:AbortSignal.timeout(15000)});
  if(response.status!==200 || response.headers.has('X-Navi-Catalogue') ||
     !(await response.text()).includes('href="https://navi.training'+path+'"')) throw Error('Direct catalogue verification failed '+path);
}
console.log('Verified direct catalogue routes:',expected.directSamples?.length??0);

if ((await readdir('dist')).includes('_fleet')) {
  const {slot,languages}=await import('../workers/yacht-pack.mjs');
  const {gunzipSync}=await import('node:zlib');
  const id=expected.directSamples.find(p=>p.includes('/yachts/')).split('/')[3];
  const bytes=await readFile('dist/_fleet/'+id+'.bin');
  const pack=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
  const preview=new URL(origin).hostname.endsWith('.workers.dev');
  for(const lang of languages){
    const path='/'+lang+'/yachts/'+id+'/';
    const response=await fetch(new URL(path+'?weeks=1',origin),{redirect:'manual',signal:AbortSignal.timeout(15000)});
    if(response.status!==200||/noindex/i.test(response.headers.get('x-robots-tag')||'')!==preview||
      !gunzipSync(slot(pack,lang)).equals(Buffer.from(await response.arrayBuffer())))throw Error('Packed page mismatch '+path);
  }
  const folder='dist/pagefind/fragment-shards/';
  const shards=await readdir(folder);
  const samples=new Map();
  for(const shard of shards){
    for(const [key,value] of Object.entries(JSON.parse(await readFile(folder+shard,'utf8')))){
      const parts=key.split('/');
      const section=parts.length===1?'':parts[0]+'/';
      samples.set(section,[parts.at(-1),value]);
    }
    if(samples.size===5)break;
  }
  if(samples.size!==5)throw Error('Missing Pagefind sections');
  for(const [section,[file,value]] of samples){
    const response=await fetch(new URL('/pagefind/'+section+'fragment/'+file,origin),{signal:AbortSignal.timeout(15000)});
    if(!response.ok||!Buffer.from(value,'base64').equals(Buffer.from(await response.arrayBuffer())))throw Error('Search fragment mismatch '+file);
  }
  console.log('Verified localized yacht HTML, robots headers and Pagefind bytes');
}
