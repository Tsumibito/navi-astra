import {mkdir,readFile,readdir,rm,writeFile} from 'node:fs/promises';
import {gzipSync,gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {languages,slot} from '../workers/yacht-pack.mjs';

export function encode(pages){
  const header=Buffer.alloc(24);
  let offset=header.length;
  const chunks=pages.map((html,i)=>{
    const bytes=gzipSync(html,{level:1});
    header.writeUInt32BE(offset,4*i);
    offset+=bytes.length;
    return bytes;
  });
  header.writeUInt32BE(offset,20);
  return Buffer.concat([header,...chunks]);
}

export async function packYachts(dist){
  const folders=languages.map(lang=>join(dist,lang,'yachts'));
  const ids=(await readdir(folders[0])).sort();
  if(!ids.length||ids.some(id=>!/^\d+$/.test(id)))throw Error('Unexpected yacht directory');
  for(const folder of folders){
    if((await readdir(folder)).sort().join('/')!==ids.join('/'))throw Error('Incomplete yacht translations');
  }
  const destination=join(dist,'_fleet');
  await mkdir(destination);
  let total=0, reused=0;
  for(const id of ids){
    const pages=await Promise.all(folders.map(dir=>readFile(join(dir,id,'index.html'))));
    const matches=data=>{
      if(!data)return false;
      const buffer=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
      try{return languages.every((lang,i)=>gunzipSync(slot(buffer,lang)).equals(pages[i]));}
      catch{return false;}
    };
    let data=await readFile(join('node_modules/.astro/navi-html-v2/yachts',id+'.bin')).catch(()=>null);
    if(matches(data))reused++;
    else{
      data=encode(pages);
      if(!matches(data))throw Error('Yacht round-trip failure '+id);
    }
    await writeFile(join(destination,id+'.bin'),data);
    total+=data.length;
  }
  console.log('Reused verified yacht packages:',reused);
  console.log('Verified yacht HTML byte-for-byte:',ids.length*languages.length,'in',ids.length,'files;',total,'bytes');
  for(const folder of folders)await rm(folder,{recursive:true});
}
