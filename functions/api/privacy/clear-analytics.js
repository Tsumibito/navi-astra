export function onRequestPost({ request }) {
  const { origin, hostname } = new URL(request.url);
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (request.headers.get('Origin') !== origin) {
    return new Response(null, { status: 403, headers });
  }

  // This Zaraz cookie is HttpOnly, so the browser cannot expire it in JavaScript.
  const expiry = 'cfz_google-analytics_v4=; Max-Age=0; Path=/; Secure; HttpOnly; SameSite=Lax';
  headers.append('Set-Cookie', expiry);
  headers.append('Set-Cookie', `${expiry}; Domain=${hostname}`);
  return new Response(null, { status: 204, headers });
}
