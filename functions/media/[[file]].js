import photos from '../../src/data/geography/r2-photos.json' with {type:'json'};
import { photoMimeType, photoObjectKey } from '../../src/lib/media-storage.mjs';

async function serve({ request, env, params, next }) {
  const name = Array.isArray(params.file) ? params.file.join('/') : params.file;
  if (typeof name !== 'string' || !Object.hasOwn(photos, name) || !env.GEOGRAPHY_MEDIA) return next();

  const key = photoObjectKey(name, photos[name]);
  const isHead = request.method === 'HEAD';
  const object = await (isHead ? env.GEOGRAPHY_MEDIA.head(key) : env.GEOGRAPHY_MEDIA.get(key));
  if (!object) return next();

  const headers = {
    'Content-Type': photoMimeType(name),
    'Content-Length': String(object.size),
    'Cache-Control': 'public, max-age=86400',
    'ETag': object.httpEtag,
    'X-Content-Type-Options': 'nosniff',
    'X-Navi-Media': 'r2',
  };
  if (request.headers.get('If-None-Match')?.split(',').some(tag => ['*', object.httpEtag, 'W/' + object.httpEtag].includes(tag.trim()))) {
    const { 'Content-Length': size, ...notModified } = headers;
    return new Response(null, { status: 304, headers: notModified });
  }
  return new Response(isHead ? null : object.body, { headers });
}

export { serve as onRequestGet, serve as onRequestHead };
