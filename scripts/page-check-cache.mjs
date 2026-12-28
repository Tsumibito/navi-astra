import {gzipSync,gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
const sha = value => createHash('sha256').update(value).digest('hex');
const folder = 'node_modules/.astro/navi-checks';
const sources = ['scripts/page-check-cache.mjs','scripts/audit-seo-routes.mjs','scripts/validate-build.mjs',
  'scripts/media-index.mjs','scripts/catalog-routes.mjs','src/data/geography/r2-photos.json','src/lib/site-locales.mjs','package-lock.json'];

// Only cache page-local results. Current sitemap, redirect and link targets
// are checked against the complete current route set on every build.
export async function pageChecks(name) {
  const key = sha(JSON.stringify([process.version,...await Promise.all(sources.map(async file=>sha(await readFile(file))))]));
  const file = folder+'/'+name+'.json.gz';
  let previous = {};
  if(process.env.NAVI_FULL_BUILD !== '1'){
    try {
      const raw = gunzipSync(await readFile(file)).toString('utf8');
      if(raw.slice(0,64)===sha(raw.slice(64))){
        const saved=JSON.parse(raw.slice(64));
        if(saved.key===key) previous=saved.entries;
      }
    } catch { /* Missing or truncated caches require a fresh audit. */ }
  }
  let hits=0;
  const entries=Object.create(null);
  return {
    async run(routes,inspect,consume){
      const pairs=[...routes];
      for(let offset=0;offset<pairs.length;offset+=32){
        const batch=pairs.slice(offset,offset+32);
        const files=await Promise.all(batch.map(([,path])=>readFile(path)));
        for(const [i,[route]] of batch.entries()){
          const digest=sha(files[i]);
          const old=previous[route];
          const hit=old?.[0]===digest;
          const result=hit ? old[1] : inspect(files[i].toString('utf8'),route,files[i].length);
          if(hit) hits++;
          entries[route]=[digest,result];
          consume(result,route);
        }
      }
      console.log('Page checks reused',name,hits,'of',pairs.length);
    },
    async save(){
      const raw=JSON.stringify({key,entries});
      await mkdir(folder,{recursive:true});
      const tmp=file+'.'+process.pid;
      await writeFile(tmp,gzipSync(sha(raw)+raw,{level:1}));
      await rename(tmp,file);
    },
  };
}
