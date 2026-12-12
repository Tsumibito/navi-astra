import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const source = 'public/media/heroes';
const manifest = 'src/data/geography/r2-photos.json';
const current = JSON.parse(await readFile(manifest, 'utf8'));
const names = (await readdir(source)).filter(name => /^pacific-us-guide-[a-z0-9-]+-(480|960|1280)\.(avif|webp)$/.test(name)).sort();
if (names.length === 0) throw Error('No Pacific Coast photos to stage');

const next = {};
const pending = [];
for (const name of names) {
  const file = join(source, name);
  const bytes = await readFile(file);
  const digest = createHash('sha256').update(bytes).digest('hex');
  next[name] = digest;
  if (current[name] !== digest) pending.push({ name, file, digest });
}
for (let offset = 0; offset < pending.length; offset += 8) {
  const results = await Promise.allSettled(pending.slice(offset, offset + 8).map(async ({ name, file, digest }) => {
    const extension = name.split('.').at(-1);
    const object = 'navi-site/astro-geography/' + digest + '.' + extension;
    await run('node_modules/.bin/wrangler', [
      'r2', 'object', 'put', object, '--remote', '--force', '--file', file, '--content-type', 'image/' + extension,
    ], { timeout: 45000 });
  }));
  const failed = results.filter(result => result.status === 'rejected');
  if (failed.length) throw Error('Could not stage R2 photos: ' + failed.map(result => result.reason.message).join('\n'));
  console.log('Staged R2 photos: ' + Math.min(offset + 8, pending.length) + ' / ' + pending.length);
}
await writeFile(manifest + '.tmp', JSON.stringify(next, null, 2) + '\n');
await rename(manifest + '.tmp', manifest);
console.log('Photo manifest contains ' + names.length + ' variants');
