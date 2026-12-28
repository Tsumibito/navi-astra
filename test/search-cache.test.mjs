import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, rm, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {documentHash,searchKey,saveIndex,restoreIndex} from '../scripts/search-cache.mjs';
import {standardDocument} from '../scripts/search-document.mjs';

test('route insertion, change or deletion invalidates the search index',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'navi-search-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  await mkdir(join(dir,'x'));
  await writeFile(join(dir,'x/index.html'),'old');
  const first=await searchKey(['/x/'],dir);
  assert.notEqual(first,await searchKey([],dir));
  await writeFile(join(dir,'x/index.html'),'new');
  assert.notEqual(first,await searchKey(['/x/'],dir));
  assert.notEqual(documentHash('old'),documentHash('new'));
  const root=join(dir,'pagefind'),cache=join(dir,'cache');
  await mkdir(join(root,'fragment'),{recursive:true});
  await writeFile(join(root,'pagefind-entry.json'),'{}');
  await writeFile(join(root,'fragment/test.pf_fragment'),'test');
  await saveIndex(first,root,cache);
  await rm(root,{recursive:true});
  assert.equal(await restoreIndex('other',root,cache),false);
  assert.equal(await restoreIndex(first,root,cache),true);
  assert.equal(await readFile(join(root,'fragment/test.pf_fragment'),'utf8'),'test');
  await writeFile(join(cache,'data'),'damaged');
  assert.equal(await restoreIndex(first,root,cache),false);
});

test('fast search path accepts only standard canonical guides',()=>{
  const html='<html lang="ru"><head><meta name="robots" content="index, follow"><link rel="canonical" href="https://navi.training/ru/"></head><body><main class="test"><h1>Парус</h1></main></body></html>';
  const prepare=h=>standardDocument(h,'/ru/','guides');
  assert.match(prepare(html).content,/data-pagefind-weight="6">Парус/);
  assert.equal(prepare(html.replace('index,','noindex,')),undefined);
  assert.equal(prepare(html.replace('training/ru','training/en')),undefined);
  assert.equal(standardDocument(html,'/ru/','blog'),undefined);
});
