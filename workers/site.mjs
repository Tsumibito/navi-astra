import {serveYacht} from './yacht-pack.mjs';
import {onRequestGet as fragment} from '../functions/pagefind/fragment/[file].js';
import {onRequestGet as media} from '../functions/media/[[file]].js';
import {onRequestGet as country} from '../functions/api/phone-country.js';
import {onRequestGet as forecast} from '../functions/api/marine-weather/forecast.js';
import {onRequestGet as alimos} from '../functions/api/marine-weather/alimos.js';
import {onRequestPost as clear} from '../functions/api/privacy/clear-analytics.js';

const handlers = new Map([
  ['/api/phone-country', country],
  ['/api/marine-weather/forecast', forecast],
  ['/api/marine-weather/alimos', alimos],
  ['/api/privacy/clear-analytics', clear],
]);

// Static assets win before this script. API and R2 media need explicit routing ahead of the asset 404 page.
export default {
  async fetch(request,env,ctx) {
    const path = new URL(request.url).pathname;
    const next = () => env.ASSETS.fetch(request);
    const context = {request,env,next,waitUntil:p=>ctx.waitUntil(p)};
    if(path.startsWith('/_fleet/') || path.startsWith('/pagefind/fragment-shards/'))
      return new Response(null,{status:404});
    const yacht=path.match(/^\/(ru|en|de|fr|ua)\/yachts\/(\d+)(?:\/|\/index\.html|\.html)?$/);
    if(yacht)return serveYacht(request,env.ASSETS,yacht);
    const part=path.match(/^\/pagefind\/(?:(blog|encyclopedia|topics|pages)\/)?fragment\/([^/]+)$/);
    if(part && ['GET','HEAD'].includes(request.method)){
      const response=await fragment({...context,params:{section:part[1],file:part[2]}});
      return request.method==='HEAD'?new Response(null,response):response;
    }
    const handler = handlers.get(path);
    if (handler) {
      if (request.method !== (handler === clear ? 'POST' : 'GET'))
        return new Response(null,{status:405,headers:{Allow:handler === clear?'POST':'GET'}});
      return handler(context);
    }
    if (path.startsWith('/media/') && ['GET','HEAD'].includes(request.method)) {
      let file;
      try { file=decodeURIComponent(path.slice(7)); } catch { return new Response(null,{status:400}); }
      return media({...context,params:{file}});
    }
    return next();
  }
};
