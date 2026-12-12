const imageMimeTypes = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
};

export const mediaDirectory = 'media';
export const photoBucket = 'navi-site';
export const photoKeyPrefix = 'astro-geography/';

const extension = path => /\.([a-z0-9]+)$/i.exec(path)?.[1].toLowerCase();
export function photoMimeType(path) {
  const format = extension(path);
  return Object.hasOwn(imageMimeTypes, format) ? imageMimeTypes[format] : undefined;
}
export const photoObjectKey = (path, digest) => photoKeyPrefix + digest + '.' + extension(path);
