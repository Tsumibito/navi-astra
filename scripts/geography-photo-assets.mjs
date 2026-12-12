import { readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { mediaDirectory, photoMimeType } from '../src/lib/media-storage.mjs';

export const photoManifest = 'src/data/geography/r2-photos.json';

export async function mediaImagePaths(root) {
  const directory = join(root, mediaDirectory);
  return (await readdir(directory, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile() && photoMimeType(entry.name))
    .map(entry => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();
}
