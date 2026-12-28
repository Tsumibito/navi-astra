import {spawn} from 'node:child_process';

// Independent read-only checks share the immutable rendered HTML. Pagefind
// writes only dist/pagefind; sitemap partitioning must have finished first.
const tasks=['build-site-search','validate-build','audit-seo-routes'];
const statuses=await Promise.all(tasks.map(name=>new Promise((resolve,reject)=>{
  const start=Date.now();
  const child=spawn(process.execPath,['scripts/'+name+'.mjs'],{stdio:'inherit'});
  child.on('error',reject);
  child.on('close',code=>{
    console.log(name,code===0?'passed':'FAILED',Math.round((Date.now()-start)/1000)+'s');
    resolve(code);
  });
})));
if(statuses.some(code=>code!==0))process.exitCode=1;
