import {createHash} from 'node:crypto';
import {mkdir,readFile,readdir,rename,writeFile,rm} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {serialize,deserialize} from 'node:v8';

const digest = data => createHash('sha256').update(data).digest('hex');
const cache = 'node_modules/.astro/navi-pagefind-v1';
async function batches(list,fn){
  const results=[];
  for(let i=0;i<list.length;i+=48) results.push(...await Promise.all(list.slice(i,i+48).map(fn)));
  return results;
}

export function documentHash(html){
  // Accordion groups and the certificate switcher use random technical IDs.
  // Never rewrite the page itself or ignore arbitrary user-visible UUIDs.
  return digest(html.replace(/(<details\b[^>]* name="(?:faq|program)-)[\da-f-]{36}"/g,'$1"')
    .replace(/(<div class="np-certs" id="certtabs-)[a-z0-9]{6}"/g,'$1"')
    .replace(/(const uid = "certtabs-)[a-z0-9]{6}"/g,'$1"'));
}

export async function searchKey(routes,root='dist'){
  const files=['scripts/search-cache.mjs','scripts/build-site-search.mjs','scripts/search-document.mjs','src/lib/site-search.mjs','package-lock.json'];
  const inputs=await batches(files,async file=>digest(await readFile(file)));
  const pages=await batches(routes,async route=>documentHash(await readFile(join(root,route,'index.html'),'utf8')));
  return digest(JSON.stringify([process.version,process.arch,process.platform,inputs,routes,pages]));
}

export async function saveIndex(key,root='dist/pagefind',dir=cache){
  const files=(await readdir(root,{recursive:true,withFileTypes:true})).filter(f=>f.isFile())
    .map(f=>join(f.parentPath,f.name).slice(root.length+1)).sort();
  const data=serialize(await batches(files,async file=>[file,await readFile(join(root,file))]));
  await mkdir(dir,{recursive:true});
  await writeFile(join(dir,'data.tmp'),data);
  await rename(join(dir,'data.tmp'),join(dir,'data'));
  await writeFile(join(dir,'manifest.json'),JSON.stringify({key,checksum:digest(data)}));
}

export async function restoreIndex(key,root='dist/pagefind',dir=cache){
  const staging=root+'.restoring';
  try{
    const meta=JSON.parse(await readFile(join(dir,'manifest.json'),'utf8'));
    if(meta.key!==key)return false;
    const data=await readFile(join(dir,'data'));
    if(digest(data)!==meta.checksum)throw Error('Search cache checksum failed');
    const entries=deserialize(data);
    if(!entries.some(([file])=>file==='pagefind-entry.json') ||
       entries.some(([file])=>!/^([\w-]+\/)?[\w.-]+$/.test(file)||file.includes('..')))throw Error('Invalid search cache paths');
    await rm(staging,{recursive:true,force:true});
    const dirs=new Set(entries.map(([file])=>dirname(join(staging,file))));
    for(const folder of dirs)await mkdir(folder,{recursive:true});
    await batches(entries,([file,data])=>writeFile(join(staging,file),data,{flag:'wx'}));
    await rm(root,{recursive:true,force:true});
    await rename(staging,root);
    return true;
  }catch(error){
    await rm(staging,{recursive:true,force:true});
    if(error.code!=='ENOENT')console.warn('Search cache rejected:',error.message);
    return false;
  }
}
