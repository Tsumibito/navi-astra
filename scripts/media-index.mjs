import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { photoMimeType, photoObjectKey, photoKeyPrefix } from '../src/lib/media-storage.mjs';
import { mediaImagePaths } from './geography-photo-assets.mjs';

export const sizeManifest = 'src/data/geography/r2-photo-sizes.json';
export const photos = JSON.parse(readFileSync(new URL('../src/data/geography/r2-photos.json', import.meta.url)));
export const sizes = JSON.parse(readFileSync(new URL('../' + sizeManifest, import.meta.url)));
export const digestOf = bytes => createHash('sha256').update(bytes).digest('hex');
export function validName(name) {
  return !!photoMimeType(name) && !/[\\?#\x00-\x1f]/.test(name) &&
    name.split('/').every(part => part && part !== '.' && part !== '..');
}
export function checkIndex(index, lengths) {
  const keys = Object.keys(index);
  if (!keys.length || keys.length !== Object.keys(lengths).length) throw Error('Incomplete R2 index');
  for (const name of keys) {
    if (!validName(name) || !/^[a-f0-9]{64}$/.test(index[name]) ||
        !Number.isSafeInteger(lengths[name]) || lengths[name] <= 0) throw Error('Invalid R2 entry: ' + name);
  }
}
export function registered(path) {
  return path.startsWith('/media/') && Object.hasOwn(photos, decodeURIComponent(path.slice(7)));
}
export async function checkLocal(root) {
  checkIndex(photos, sizes);
  const names = await mediaImagePaths(root);
  for (const name of names) {
    const bytes = readFileSync(root + '/media/' + name);
    if (bytes.length !== sizes[name] || digestOf(bytes) !== photos[name])
      throw Error('Run npm run stage:media before building: ' + name);
  }
  return names;
}

export async function verifyBucket(bucket, index = photos, lengths = sizes) {
  checkIndex(index, lengths);
  const stored = new Map();
  let cursor;
  do {
    const page = await bucket.list({ prefix: photoKeyPrefix, cursor });
    for (const object of page.objects) stored.set(object.key, object.size);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  for (const [name, digest] of Object.entries(index)) {
    if (stored.get(photoObjectKey(name, digest)) !== lengths[name])
      throw Error('Missing or incorrect R2 object: ' + name);
  }
  console.log('Verified R2 keys and sizes:', Object.keys(index).length);
}
