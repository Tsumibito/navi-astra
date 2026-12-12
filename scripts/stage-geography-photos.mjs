import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { getPlatformProxy } from 'wrangler';
import { mediaImagePaths, photoManifest } from './geography-photo-assets.mjs';
import { mediaDirectory, photoBucket, photoKeyPrefix, photoMimeType, photoObjectKey } from '../src/lib/media-storage.mjs';

const names = await mediaImagePaths('public');
if (!names.length) throw Error('No media images to stage');

const current = JSON.parse(await readFile(photoManifest, 'utf8'));
const next = {};
const pending = new Map();
for (const name of names) {
  const file = join('public', mediaDirectory, name);
  const bytes = await readFile(file);
  const digest = createHash('sha256').update(bytes).digest('hex');
  next[name] = digest;
  const previous = current[name] ?? (name.startsWith('heroes/') ? current[name.slice('heroes/'.length)] : undefined);
  if (previous !== digest) pending.set(photoObjectKey(name, digest), { name, file, digest, size: bytes.length });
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
      return;
    } catch (error) {
      if (attempt === 3) throw error;
      await setTimeout(500 * 2 ** attempt);
    }
  }
}

if (pending.size) {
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
  } finally {
    await proxy?.dispose();
    await rm(temporary, { recursive: true, force: true });
  }
}
await writeFile(photoManifest + '.tmp', JSON.stringify(next, null, 2) + '\n');
await rename(photoManifest + '.tmp', photoManifest);
console.log('Photo manifest contains ' + names.length + ' variants');
