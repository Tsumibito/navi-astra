// The same stable partition is used by the release packer and Pages Functions.
export const cataloguePath = /^\/(ru|ua|en|de|fr)\/(?:sailing-regions\/locations\/[a-z0-9-]+|yachts\/[0-9]+|yacht-charter\/[a-z0-9-]+\/[a-z0-9-]+)\/$/;
export function partition(path) {
  let hash = 0;
  for (const char of path) hash = Math.imul(hash, 31) + char.charCodeAt(0);
  return (hash & 63).toString(16);
}
export const indexPath = part => '/catalogue-index/' + part + '.json';
export const packKey = digest => 'catalogue/v1/' + digest + '.bin';

export async function serveCatalogue({request, env, next}) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/(?:\/index\.html|\.html|\/)?$/, '/');
  if (!cataloguePath.test(path) || !['HEAD','GET'].includes(request.method)) return next();
  const unavailable = () => new Response('Temporarily unavailable', {status:503,headers:{'Retry-After':'60','Cache-Control':'no-store'}});
  try {
    const index = await env.ASSETS.fetch(new URL(indexPath(partition(path)),url));
    if (!index.ok) return unavailable();
    const {digest, entries} = await index.json();
    if (!Object.hasOwn(entries,path)) return next();
    if (path !== url.pathname) {
      url.pathname = path;
      return Response.redirect(url,301);
    }
    const [offset,length] = entries[path];
    const headers = new Headers({
      'Content-Type':'text/html; charset=utf-8',
      'Cache-Control':'public, max-age=0, must-revalidate',
      'X-Content-Type-Options':'nosniff',
      'X-Frame-Options':'SAMEORIGIN',
      'Referrer-Policy':'strict-origin-when-cross-origin',
      'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
      'X-Navi-Catalogue':'r2',
    });
    if (url.hostname.endsWith('.pages.dev')) headers.set('X-Robots-Tag','noindex');
    if (!env.GEOGRAPHY_MEDIA) return unavailable();
    if (request.method==='HEAD') return new Response(null,{headers});
    const object = await env.GEOGRAPHY_MEDIA.get(packKey(digest), {range:{offset,length}});
    if (!object?.body) return unavailable();
    return new Response(object.body.pipeThrough(new DecompressionStream('gzip')), {headers});
  } catch {
    return unavailable();
  }
}
