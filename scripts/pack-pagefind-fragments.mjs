import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const fragments = 'dist/pagefind/fragment';
const shards = 'dist/pagefind/fragment-shards';
const files = (await readdir(fragments)).sort();
if (!files.length) throw new Error('No Pagefind fragments to package');

const byShard = new Map();
for (const file of files) {
  const match = file.match(/^[a-z]{2,3}_([a-f0-9]{2})[a-f0-9]+\.pf_fragment$/);
  if (!match) throw new Error('Unexpected Pagefind fragment name: ' + file);
  const [, prefix] = match;
  const contents = byShard.get(prefix) ?? {};
  contents[file] = (await readFile(join(fragments, file))).toString('base64');
  byShard.set(prefix, contents);
}

await mkdir(shards, { recursive: true });
for (const [prefix, contents] of byShard) {
  await writeFile(join(shards, prefix + '.json'), JSON.stringify(contents));
}

await rm(fragments, { recursive: true });
console.log('Packaged ' + files.length + ' Pagefind fragments in ' + byShard.size + ' assets for Cloudflare Pages.');
