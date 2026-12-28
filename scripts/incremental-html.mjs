import {saveFleet,restoreFleet} from './fleet-cache.mjs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {readFile, writeFile, readdir, mkdir, rename, rm} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import * as zlib from 'node:zlib';
// Repeated templates span more than gzip's 32 KiB dictionary. Prefer Zstd
// for private HTML batches when supported by the build runtime.
const compress=zlib.zstdCompressSync ?? (data=>zlib.gzipSync(data,{level:1}));
const decompress=zlib.zstdDecompressSync ?? zlib.gunzipSync;
import {pathToFileURL} from 'node:url';
import {recommendedBlogPosts} from '../src/lib/blog-recommendations.ts';

// Pages persists node_modules/.astro across builds. Never trust a partial restore.
const cache = 'node_modules/.astro/navi-html-v2';
const digest = data => createHash('sha256').update(data).digest('hex');
const locales = ['de','en','fr','ru','ua'];
const families = ['yachts','sailing-regions/locations'];
const groups = locales.flatMap(l => families.map(f => l+'/'+f));
const blockSize=64;
const blocks = paths => Array.from({length:Math.ceil(paths.length/blockSize)}, (_,i)=>paths.slice(i*blockSize,(i+1)*blockSize));

export async function dependencies() {
  const hash=createHash('sha256');
  hash.update(JSON.stringify([process.version, process.platform, process.arch, blockSize]));
  for (const root of ['src','public/charter','scripts','.']) {
    const names = root==='.' ? ['astro.config.mjs','package.json','package-lock.json','tsconfig.json'] :
      (await readdir(root,{recursive:true,withFileTypes:true})).filter(f=>f.isFile()).map(f=>join(f.parentPath,f.name)).sort();
    for (const name of names) {
      // Only the curated rental recommendations are embedded on these routes.
      if (name==='src/data/payload-content.json') continue;
      hash.update(JSON.stringify([name,digest(await readFile(name))]));
    }
  }

  return hash.digest('hex');
}

async function inventory(root, selected=groups) {
  const result=[];
  for(const group of selected){
    const slugs=(await readdir(join(root,group))).sort();
    if(!slugs.length)throw Error('Missing HTML group '+group);
    for(const slug of slugs)result.push(group+'/'+slug+'/index.html');
  }
  return result;
}

export async function save(root, dir, key, selected=groups) {
  const paths=await inventory(root,selected);
  const chunks=[];
  const tmp=dir+'.new';
  await mkdir(tmp,{recursive:true});
  for(const batch of blocks(paths)){
    const pages=await Promise.all(batch.map(file=>readFile(join(root,file),'utf8')));
    const bytes=compress(Buffer.from(JSON.stringify(pages)));
    await writeFile(join(tmp,chunks.length+'.block'),bytes);
    chunks.push(digest(bytes));
  }
  await writeFile(join(tmp,'index.json'),JSON.stringify({key,paths,chunks}));
  await rm(dir,{recursive:true,force:true});
  await rename(tmp,dir);
  console.log('HTML cache saved:',paths.length);
}

export async function restore(root,dir,manifest,selected=groups){
  const {paths,chunks}=manifest;
  const samples=new Set(await inventory(root,selected));
  const pending=new Set(samples);
  let i=0;
  for(const batch of blocks(paths)){
    const bytes=await readFile(join(dir,i+'.block'));
    if(digest(bytes)!==chunks[i++])throw Error('Damaged HTML cache block');
    const pages=JSON.parse(decompress(bytes));
    if(pages.length!==batch.length)throw Error('Incomplete HTML cache block');
    await Promise.all(batch.map(async (file,index)=>{
      if(!/^(ru|en|de|fr|ua)\/(yachts\/\d+|sailing-regions\/locations\/[a-zA-Z0-9_-]+)\/index\.html$/.test(file))throw Error('Unexpected cache path');
      const output=join(root,file);
      if(samples.has(file)){
        if(await readFile(output,'utf8')!==pages[index])throw Error('Rendered control changed: '+file);
        pending.delete(file);
      }else{
        await mkdir(dirname(output),{recursive:true});
        await writeFile(output,pages[index],{flag:'wx'});
      }
    }));
  }
  if(pending.size||i!==chunks.length||samples.size!==selected.length)throw Error('Incomplete cache controls');
  console.log('HTML reused:',paths.length-samples.size,'fresh controls:',samples.size);
}

function build(reuse){
  const env={...process.env};
  delete env.NAVI_REUSE_HTML;
  if(reuse.length)env.NAVI_REUSE_HTML=reuse.join(',');
  const result=spawnSync('node_modules/.bin/astro',['build','--silent'],{env,stdio:'inherit'});
  if(result.status!==0)throw Error('Astro build failed');
}

async function main(){
  const common=await dependencies();
  // Retire only superseded caches created by this build.
  for(const old of ['navi-pagefind-v1','navi-html-v1'])await rm(join('node_modules/.astro',old),{recursive:true,force:true});
  const batches=[];
  for(const family of families){
    const name=family.split('/').at(-1);
    const dir=join(cache,name);
    const recommendations=name==='yachts' ? recommendedBlogPosts('ru','rental')
      : locales.flatMap(locale=>['harbour','cruising','crewed','rental'].flatMap(topic=>
          recommendedBlogPosts(locale,topic,[],['yahting-na-korsike-luchshie-marshruty-lokatsii-i-sekrety-otdyha'])
            .concat(recommendedBlogPosts(locale,topic))));
    const key=digest(JSON.stringify([common,family,recommendations]));
    const manifest=await readFile(join(dir,'index.json'),'utf8').then(JSON.parse).catch(()=>null);
    batches.push({name,dir,key,selected:locales.map(lang=>lang+'/'+family),
      manifest:process.env.NAVI_FULL_BUILD!=='1' && manifest?.key===key ? manifest : null});
  }
  const reuse=batches.filter(b=>b.manifest);
  console.log('HTML families reused:',reuse.map(b=>b.name));
  build(reuse.map(b=>b.name));
  try{
    for(const b of reuse)await (b.name==='yachts'?restoreFleet:restore)('dist',b.dir,b.manifest,b.selected);
  }catch(error){
    console.warn('Rebuilding after cache rejection:',error.message);
    build([]);
    for(const b of batches)b.manifest=null;
  }
  for(const b of batches)if(!b.manifest)await (b.name==='yachts'?saveFleet:save)('dist',b.dir,b.key,b.selected);
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)await main();
