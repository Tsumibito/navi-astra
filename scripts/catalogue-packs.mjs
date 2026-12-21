import {createHash} from 'node:crypto';
import {gzipSync, gunzipSync} from 'node:zlib';
import {readFile, writeFile, mkdir, unlink, mkdtemp, rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';
import {getPlatformProxy} from 'wrangler';
import {photoBucket} from '../src/lib/media-storage.mjs';
import {cataloguePath, partition, indexPath, packKey} from '../src/lib/catalogue-storage.mjs';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export async function buildPacks(files, read) {
  const groups = new Map();
  for (const file of [...files].sort()) {
    if (!file.endsWith('/index.html')) continue;
    const path = '/' + file.slice(0,-10);
    if (!cataloguePath.test(path) || /^\/[a-z]+\/yacht-charter\/greece\/(athens|saronic-gulf)\/$/.test(path)) continue;
    const part = partition(path);
    if (!groups.has(part)) groups.set(part,[]);
    groups.get(part).push({file,path});
  }
  for (const [part,rows] of groups) {
    const chunks = [], entries = {};
    let offset = 0;
    for (const {file,path} of rows) {
      const html = await read(file);
      if (!html.includes('<html') || !html.includes('</html>')) throw Error('Invalid catalogue HTML '+path);
      const data = gzipSync(html);
      entries[path] = [offset,data.length];
      chunks.push(data);
      offset += data.length;
    }
    const body = Buffer.concat(chunks);
    for (const {file,path} of rows) {
      const [start,size] = entries[path];
      if (!gunzipSync(body.subarray(start,start+size)).equals(await read(file))) throw Error('Pack mismatch '+path);
    }
    groups.set(part,{body,rows,index:{digest:sha(body),entries}});
  }
  return groups;
}

export async function stageCatalogue(dist,files) {
  const packs = await buildPacks(files,file=>readFile(join(dist,file)));
  if (!packs.size) throw Error('Catalogue is empty');
  const temp = await mkdtemp(join(tmpdir(),'navi-catalogue-'));
  let proxy;
  try {
    const configPath = join(temp,'wrangler.json');
    await writeFile(configPath,JSON.stringify({name:'navi-catalogue-stage',compatibility_date:'2026-07-21',
      r2_buckets:[{binding:'GEOGRAPHY_MEDIA',bucket_name:photoBucket,remote:true}]}));
    proxy = await getPlatformProxy({configPath,persist:false});
    const bucket = proxy.env.GEOGRAPHY_MEDIA;
    const {verifyBucket} = await import('./media-index.mjs');
    await verifyBucket(bucket);
    const queue = [...packs.values()];
    console.log('Staging catalogue packs',queue.length);
    async function worker() {
      while (queue.length) {
        const {body,index:{digest}} = queue.pop();
        const key = packKey(digest);
        for (let attempt=0;;attempt++) {
          try {
            const previous = await bucket.head(key);
            if (!previous) await bucket.put(key,body,{httpMetadata:{contentType:'application/octet-stream'}});
            const stored = await bucket.get(key);
            if (stored?.size !== body.length || sha(Buffer.from(await stored.arrayBuffer())) !== digest)
              throw Error('R2 checksum mismatch '+key);
            if (queue.length % 10 === 0) console.log('Catalogue packs remaining',queue.length);
            break;
          } catch (error) {
            if (attempt===2) throw error;
            await delay(500*2**attempt);
          }
        }
      }
    }
    await Promise.all(Array.from({length:5},worker));
  } finally {
    await proxy?.dispose();
    await rm(temp,{recursive:true,force:true});
  }
  // The deployment owns its indexes. Old deployments retain their immutable packs.
  await mkdir(join(dist,'catalogue-index'),{recursive:true});
  const routes = JSON.parse(await readFile(join(dist,'_routes.json'),'utf8'));
  const fleetLocales = new Set();
  let count=0;
  for (const [part,{index,rows}] of packs) {
    await writeFile(join(dist,indexPath(part)),JSON.stringify(index));
    for (const {file,path} of rows) {
      const match = /^\/([a-z]+)\/yachts\//.exec(path);
      if (match) fleetLocales.add(match[1]);
      await unlink(join(dist,file));
      count++;
    }
  }
  for (const lang of ['ru','ua','en','fr','de']) {
    if (fleetLocales.has(lang)) routes.include.push('/'+lang+'/yachts/*');
    routes.include.push('/'+lang+'/sailing-regions/locations/*','/'+lang+'/yacht-charter/*');
  }
  await writeFile(join(dist,'_routes.json'),JSON.stringify(routes));
  console.log('Verified R2 catalogue:',count,'pages in',packs.size,'immutable packs');
}
