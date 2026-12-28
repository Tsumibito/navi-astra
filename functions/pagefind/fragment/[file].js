export async function onRequestGet({ request, env, params, next }) {
  const file = params.file;
  const match = typeof file === 'string' && file.match(/^[a-z]{2,3}_([a-f0-9]{2})[a-f0-9]+\.pf_fragment$/);
  if (!match) return new Response(null, { status: 404 });

  const [, prefix] = match;
  const shard = await env.ASSETS.fetch(new URL('/pagefind/fragment-shards/' + prefix + '.json', request.url));
  if (!shard.ok) return next();

  const fragments = await shard.json();
  const key=params.section ? params.section+'/'+file : file;
  if (!Object.hasOwn(fragments, key)) return next();

  const content = Uint8Array.from(atob(fragments[key]), byte => byte.charCodeAt(0));
  return new Response(content, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
