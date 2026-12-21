import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { getPlatformProxy } from 'wrangler';
import { mediaImagePaths, photoManifest } from './geography-photo-assets.mjs';
import { mediaDirectory, photoBucket, photoKeyPrefix, photoMimeType, photoObjectKey } from '../src/lib/media-storage.mjs';

import { checkIndex, digestOf, photos, sizes, sizeManifest, validName } from './media-index.mjs';

checkIndex(photos, sizes);
const fetchOnly = process.argv[2] === '--fetch';
const requested = process.argv.slice(3);
if (fetchOnly && (!requested.length || requested.some(name => !validName(name) || !Object.hasOwn(photos, name))))
  throw Error('Specify registered paths relative to /media/');
const names = fetchOnly ? [] : await mediaImagePaths('public');

const figureManifest = 'src/data/geography/r2-figures.json';
const figures = JSON.parse(await readFile(figureManifest, 'utf8'));
const next = { ...photos };
const lengths = { ...sizes };
const pending = new Map();
for (const name of names) {
  const file = join('public', mediaDirectory, name);
  const bytes = await readFile(file);
  const digest = createHash('sha256').update(bytes).digest('hex');
  if (!validName(name) || !bytes.length) throw Error('Invalid local image: ' + name);
  if (name.startsWith('encyclopedia/')) {
    const { default: sharp } = await import('sharp');
    const { width, height, format } = await sharp(bytes).metadata();
    figures[name] = { sha256: digest, width, height, format };
  }
  next[name] = digest;
  lengths[name] = bytes.length;
  if (photos[name] !== digest) pending.set(photoObjectKey(name, digest), { name, file, digest, size: bytes.length });
}

async function remotePhotoObjects(bucket) {
  const stored = new Map();
  let cursor;
  do {
    const page = await bucket.list({ prefix: photoKeyPrefix, cursor });
    for (const object of page.objects) stored.set(object.key, object.size);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return stored;
}

async function uploadPhoto(bucket, key, photo) {
  const { name, file, digest } = photo;
  const bytes = await readFile(file);
  if (createHash('sha256').update(bytes).digest('hex') !== digest) throw Error('Photo changed while staging: ' + name);
  for (let attempt = 0; ; attempt++) {
    try {
      await bucket.put(key, bytes, { httpMetadata: { contentType: photoMimeType(name) } });
      const stored = await bucket.get(key);
      if (!stored || digestOf(Buffer.from(await stored.arrayBuffer())) !== digest)
        throw Error('R2 readback failed: ' + name);
      return;
    } catch (error) {
      if (attempt === 3) throw error;
      await setTimeout(500 * 2 ** attempt);
    }
  }
}

if (pending.size || fetchOnly) {
  const temporary = await mkdtemp(join(tmpdir(), 'navi-r2-stage-'));
  let proxy;
  try {
    const configPath = join(temporary, 'wrangler.json');
    await writeFile(configPath, JSON.stringify({
      name: 'navi-geography-photo-staging',
      compatibility_date: '2026-07-21',
      r2_buckets: [{ binding: 'GEOGRAPHY_MEDIA', bucket_name: photoBucket, remote: true }],
    }));
    proxy = await getPlatformProxy({ configPath, persist: false });
    const bucket = proxy.env.GEOGRAPHY_MEDIA;
    if (fetchOnly) {
      for (const name of requested) {
        const object = await bucket.get(photoObjectKey(name, photos[name]));
        if (!object) throw Error('Missing R2 image: ' + name);
        const bytes = Buffer.from(await object.arrayBuffer());
        if (digestOf(bytes) !== photos[name] || bytes.length !== sizes[name]) throw Error('Invalid R2 image: ' + name);
        const file = join('public', mediaDirectory, name);
        await mkdir(dirname(file), {recursive: true});
        await writeFile(file, bytes, {flag: 'wx'});
        console.log('Fetched', name);
      }
    } else {
      const stored = await remotePhotoObjects(bucket);
      for (const [key, photo] of pending) {
        if (!stored.has(key)) continue;
        if (stored.get(key) !== photo.size) throw Error('Existing R2 object has a different size: ' + photo.name);
        pending.delete(key);
      }
      const uploads = [...pending];
      console.log('New R2 objects to upload:', uploads.length);
      for (let offset = 0; offset < uploads.length; offset += 24) {
        const batch = uploads.slice(offset, offset + 24);
        await Promise.all(batch.map(([key, photo]) => uploadPhoto(bucket, key, photo)));
        if ((offset / 24) % 10 === 0 || offset + batch.length === uploads.length) {
          console.log('Staged R2 photos:', offset + batch.length, '/', uploads.length);
        }
      }
    }
  } finally {
    await proxy?.dispose();
    await rm(temporary, { recursive: true, force: true });
  }
}
if (!fetchOnly) {
  checkIndex(next, lengths);
  for (const [path, data] of [[figureManifest, figures], [sizeManifest, lengths], [photoManifest, next]]) {
    const sorted = Object.fromEntries(Object.keys(data).sort().map(key => [key, data[key]]));
    const text = JSON.stringify(sorted, null, 2) + '\n';
    if (text === await readFile(path, 'utf8')) continue;
    await writeFile(path + '.tmp', text, {flag: 'wx'});
    await rename(path + '.tmp', path);
  }
  console.log('Registered media:', Object.keys(next).length);
}
