export function onRequestPost({ request }) {
  const { origin, hostname } = new URL(request.url);
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (request.headers.get('Origin') !== origin) {
    return new Response(null, { status: 403, headers });
  }

  // Zaraz sets both identifiers as HttpOnly cookies.
  for (const name of ['cfz_google-analytics_v4', 'cfzs_google-analytics_v4']) {
    const expiry = `${name}=; Max-Age=0; Path=/; Secure; HttpOnly; SameSite=Lax`;
    headers.append('Set-Cookie', expiry);
    headers.append('Set-Cookie', `${expiry}; Domain=${hostname}`);
  }
  return new Response(null, { status: 204, headers });
}
