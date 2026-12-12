import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';

const origin = process.argv[2] || 'https://navi.training';
const marker = '/.well-known/navi-release.json';
const expected = JSON.parse(await readFile('dist' + marker, 'utf8'));
if (!expected.build || !expected.commit) throw Error('Missing prepared build marker');
const url = new URL(marker, origin);
url.searchParams.set('build', expected.build);
let confirmed = false;
for (let attempt = 0; attempt < 18; attempt++) {
  if (attempt) await setTimeout(5000);
  try {
    const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(6000) });
    if (!response.ok) continue;
    const live = await response.json();
    if (live.release === expected.release && live.commit === expected.commit && live.build === expected.build) {
      confirmed = true;
      break;
    }
  } catch (error) {
    if (!(error instanceof TypeError || error instanceof SyntaxError || error.name === 'TimeoutError')) throw error;
  }
}
if (!confirmed) throw Error('Public site has not confirmed build ' + expected.build);
console.log('Verified public build ' + expected.build + ' (' + expected.commit + ')');

const photos = JSON.parse(await readFile('src/data/geography/r2-photos.json', 'utf8'));
const entries = Object.entries(photos);
for (let offset = 0; offset < entries.length; offset += 10) {
  await Promise.all(entries.slice(offset, offset + 10).map(async ([name, digest]) => {
    const asset = new URL('/media/heroes/' + name, origin);
    const response = await fetch(asset, { signal: AbortSignal.timeout(12000), redirect: 'error' });
    const type = 'image/' + name.split('.').at(-1);
    if (!response.ok || response.headers.get('Content-Type') !== type) {
      throw Error('Public R2 photo failed: ' + asset + ' (' + response.status + ')');
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (createHash('sha256').update(bytes).digest('hex') !== digest) {
      throw Error('Public R2 photo checksum differs: ' + asset);
    }
  }));
}
console.log('Verified ' + entries.length + ' public R2 photo variants');
