import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import {searchSections} from '../src/lib/site-search.mjs';
const byShard = new Map();
let total=0;
const shards = 'dist/pagefind/fragment-shards';
for(const section of searchSections){
const fragments = join('dist/pagefind',section==='guides'?'':section,'fragment');
const files = (await readdir(fragments)).sort();
if (!files.length) throw new Error('No Pagefind fragments to package');

for (const file of files) {
  const match = file.match(/^[a-z]{2,3}_([a-f0-9]{2})[a-f0-9]+\.pf_fragment$/);
  if (!match) throw new Error('Unexpected Pagefind fragment name: ' + file);
  const [, prefix] = match;
  const contents = byShard.get(prefix) ?? {};
  contents[section==='guides'?file:section+'/'+file] = (await readFile(join(fragments, file))).toString('base64');
  byShard.set(prefix, contents);
}

total+=files.length;
}

await mkdir(shards, { recursive: true });
for (const [prefix, contents] of byShard) {
  await writeFile(join(shards, prefix + '.json'), JSON.stringify(contents));
}

for(const section of searchSections)await rm(join('dist/pagefind',section==='guides'?'':section,'fragment'), { recursive: true });
console.log('Packaged ' + total + ' Pagefind fragments in ' + byShard.size + ' assets for Cloudflare.');
