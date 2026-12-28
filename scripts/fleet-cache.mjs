import {mkdir,readFile,readdir,rename,rm,writeFile} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {languages,slot} from '../workers/yacht-pack.mjs';
import {encode} from './pack-yachts.mjs';

const hash = data=>createHash('sha256').update(data).digest('hex');
const folder=(root,lang)=>join(root,lang,'yachts');
const file=(root,lang,id)=>join(folder(root,lang),id,'index.html');
async function idsAt(root){
  const lists=await Promise.all(languages.map(async lang=>(await readdir(folder(root,lang))).sort()));
  if(!lists[0].length || !lists[0].every(id=>/^\d+$/.test(id)) ||
     lists.some(ids=>ids.join('/')!==lists[0].join('/')))throw Error('Yacht locales disagree');
  return lists[0];
}

// Store exactly the bytes served by the Worker. Avoid compressing all five
// languages twice and avoid a second copy of the fleet in the build cache.
export async function saveFleet(root,dir,key){
  const ids=await idsAt(root);
  const tmp=dir+'.new';
  await rm(tmp,{recursive:true,force:true});
  await mkdir(tmp,{recursive:true});
  const hashes={};
  for(const id of ids){
    const data=encode(await Promise.all(languages.map(lang=>readFile(file(root,lang,id)))));
    await writeFile(join(tmp,id+'.bin'),data);
    hashes[id]=hash(data);
  }
  await writeFile(join(tmp,'index.json'),JSON.stringify({key,ids,hashes}));
  await rm(dir,{recursive:true,force:true});
  await rename(tmp,dir);
  console.log('Saved yacht packages:',ids.length);
}

export async function restoreFleet(root,dir,{ids,hashes}){
  const controls=await idsAt(root);
  if(controls.length!==1 || !ids.includes(controls[0]) || new Set(ids).size!==ids.length ||
    !ids.every(id=>/^\d+$/.test(id)) || Object.keys(hashes).length!==ids.length)throw Error('Invalid fleet inventory');
  for(const id of ids){
    const data=await readFile(join(dir,id+'.bin'));
    if(hash(data)!==hashes[id])throw Error('Damaged yacht package');
    const buffer=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
    await Promise.all(languages.map(async lang=>{
      const output=file(root,lang,id);
      const html=gunzipSync(slot(buffer,lang));
      if(id===controls[0]){
        if(!html.equals(await readFile(output)))throw Error('Yacht control changed');
      }else{
        await mkdir(dirname(output),{recursive:true});
        await writeFile(output,html,{flag:'wx'});
      }
    }));
  }
  console.log('HTML reused:',(ids.length-1)*languages.length,'fresh controls:',languages.length);
}
