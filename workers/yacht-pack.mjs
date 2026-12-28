// Fixed language slots. Each slot contains an independent gzip of the original
// HTML, so the public response never includes another language's content.
export const languages=['ru','ua','en','fr','de'];
export function slot(buffer,language){
  const index=languages.indexOf(language);
  const view=new DataView(buffer);
  const start=view.getUint32(index*4), end=view.getUint32(index*4+4);
  if(start<24||end<=start||end>buffer.byteLength)throw Error('Invalid yacht page bundle');
  return new Uint8Array(buffer,start,end-start);
}

export async function serveYacht(request,assets,match){
  const [,language,id]=match;
  const url=new URL(request.url);
  const pass=()=>assets.fetch(request);
  if(!['GET','HEAD'].includes(request.method))return pass();
  const pack=await assets.fetch(new URL('/_fleet/'+id+'.bin',url));
  if(pack.status===404)return pass();
  if(!pack.ok||pack.status!==200)return new Response('Temporarily unavailable',{status:503});
  const canonical='/'+language+'/yachts/'+id+'/';
  if(url.pathname!==canonical)return Response.redirect(new URL(canonical+url.search,url),307);
  const headers=new Headers({
    'Content-Type':'text/html; charset=utf-8',
    'Cache-Control':'public, max-age=0, must-revalidate',
    'X-Content-Type-Options':'nosniff',
    'X-Frame-Options':'SAMEORIGIN',
    'Referrer-Policy':'strict-origin-when-cross-origin',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
  });
  if(url.hostname.endsWith('.workers.dev'))headers.set('X-Robots-Tag','noindex');
  const tag=pack.headers.get('etag')?.match(/^"([a-f0-9]+)"$/i)?.[1];
  if(tag){
    const etag='W/"'+language+'-'+tag+'"';
    headers.set('ETag',etag);
    if(request.headers.get('If-None-Match')?.split(/, */).includes(etag))return new Response(null,{status:304,headers});
  }
  if(request.method==='HEAD')return new Response(null,{headers});
  const compressed=slot(await pack.arrayBuffer(),language);
  const html=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(html,{headers});
}
