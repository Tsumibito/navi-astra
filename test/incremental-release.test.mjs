import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, rm, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {languages} from '../workers/yacht-pack.mjs';
import {encode} from '../scripts/pack-yachts.mjs';
import site from '../workers/site.mjs';
import {renderBatch} from '../src/lib/static-batch.mjs';
import {save,restore} from '../scripts/incremental-html.mjs';

test('packed responses preserve localized HTML, queries, validators and unknown paths', async()=>{
  const html=languages.map(lang=>Buffer.from('<html lang="'+lang+'">Парус ⛵</html>'));
  const pack=encode(html);
  const env={ASSETS:{fetch:async req=>new URL(req.url??req).pathname==='/_fleet/7621691290000108736.bin'?
    new Response(pack,{headers:{etag:'"123"'}}):new Response('missing',{status:404})}};
  const run=(path,init={},host='navi.training')=>site.fetch(new Request('https://'+host+path,init),env,{});
  for(const [index,lang] of languages.entries()){
    const path='/'+lang+'/yachts/7621691290000108736/';
    const r=await run(path+'?weeks=1');
    assert.equal(r.status,200);
    assert.equal(r.headers.has('x-robots-tag'),false);
    assert.ok(html[index].equals(Buffer.from(await r.arrayBuffer())));
    assert.equal((await run(path,{method:'HEAD'})).body,null);
    assert.equal((await run(path,{headers:{'if-none-match':r.headers.get('etag')}})).status,304);
    assert.equal((await run(path,{},'test.workers.dev')).headers.get('x-robots-tag'),'noindex');
    assert.equal((await run(path.slice(0,-1)+'?weeks=2')).headers.get('location'),'https://navi.training'+path+'?weeks=2');
  }
  for(const path of ['/en/yachts/1/','/_fleet/7621691290000108736.bin','/pagefind/fragment-shards/00.json'])assert.equal((await run(path)).status,404);
});

test('both automated and manual builds render through the same gate',async()=>{
  const {scripts}=JSON.parse(await readFile('package.json'));
  assert.match(scripts.build,/incremental-html.*section-sitemaps.*check-built-site/);
  for(const text of [scripts['release:production'],await readFile('scripts/studio-worker-ci.sh','utf8')]){
    assert.match(text,/sync:studio.*npm run build.*npm test.*npm run check.*prepare-pages-release.*wrangler deploy/s);
  }
  const paths=['ru','ru','ua','ua'].map(locale=>({params:{locale}}));
  assert.equal(renderBatch(paths,'yachts').length,4);
  process.env.NAVI_REUSE_HTML='yachts';
  assert.equal(renderBatch(paths,'locations').length,4);
  try{assert.deepEqual(renderBatch(paths,'yachts'),[paths[0],paths[2]]);}finally{delete process.env.NAVI_REUSE_HTML;}
});

test('restore rejects changed samples and corrupt bytes',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'navi-html-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const output=join(dir,'dist'),cache=join(dir,'cache');
  for(const lang of languages)for(const family of ['yachts','sailing-regions/locations']){
    const target=join(output,lang,family,'1');
    await mkdir(target,{recursive:true});
    await writeFile(join(target,'index.html'),lang);
  }
  await save(output,cache,'x');
  const index=JSON.parse(await readFile(join(cache,'index.json')));
  await restore(output,cache,index);
  await writeFile(join(output,'ru/yachts/1/index.html'),'changed');
  await assert.rejects(restore(output,cache,index),/control changed/);
  await writeFile(join(cache,'0.block'),'damaged');
  await assert.rejects(restore(output,cache,index),/Damaged/);
});

test('Pages receives only the redirect shim after the Worker has passed live checks',async()=>{
  const ci=await readFile('scripts/studio-worker-ci.sh','utf8');
  assert.match(ci,/node scripts\/verify-pages-release\.mjs\n[\s\S]*mv dist \.worker-output[\s\S]*mv functions \.worker-output\/\.worker-functions/);
});

test('fleet cache preserves all language bytes and rejects damaged packages',async t=>{
  const {saveFleet,restoreFleet}=await import('../scripts/fleet-cache.mjs');
  const dir=await mkdtemp(join(tmpdir(),'navi-fleet-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const output=join(dir,'dist'),cache=join(dir,'cache');
  for(const lang of languages)for(const id of ['1','2']){
    const path=join(output,lang,'yachts',id);
    await mkdir(path,{recursive:true});
    await writeFile(join(path,'index.html'),lang+id);
  }
  await saveFleet(output,cache,'x');
  const manifest=JSON.parse(await readFile(join(cache,'index.json')));
  const clear=()=>Promise.all(languages.map(lang=>rm(join(output,lang,'yachts','2'),{recursive:true})));
  await clear();
  await restoreFleet(output,cache,manifest);
  for(const lang of languages)assert.equal(await readFile(join(output,lang,'yachts','2/index.html'),'utf8'),lang+'2');
  await clear();
  await writeFile(join(cache,'1.bin'),'damaged');
  await assert.rejects(restoreFleet(output,cache,manifest),/Damaged/);
});

test('same fragment names in different indexes resolve independently',async()=>{
  const file='ru_0f01abc.pf_fragment';
  const env={ASSETS:{fetch:async()=>Response.json({[file]:btoa('guide'),['blog/'+file]:btoa('blog')})}};
  for(const prefix of ['', 'blog/']){
    const response=await site.fetch(new Request('https://navi.training/pagefind/'+prefix+'fragment/'+file),env,{});
    assert.equal(await response.text(),prefix?'blog':'guide');
  }
});
