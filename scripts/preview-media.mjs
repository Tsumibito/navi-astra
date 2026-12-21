import { existsSync } from 'node:fs';
import { registered } from './media-index.mjs';

// Always bypass the proxy. Only send the browser to the published URL for a
// registered image missing locally. Never forward cookies, headers or queries.
export function previewMedia(request, response) {
  const url = request.url;
  if (!response || !url?.startsWith('/media/') || !['HEAD', 'GET'].includes(request.method)) return url;
  const path = url.split('?')[0];
  try {
    if (!registered(path) || existsSync('public' + decodeURIComponent(path))) return url;
  } catch { return url; }
  response.writeHead(302, { Location: 'https://navi.training' + path, 'Cache-Control': 'no-store' });
  response.end();
  return url;
}
