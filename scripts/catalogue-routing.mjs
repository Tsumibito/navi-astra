import {cataloguePath} from '../src/lib/catalogue-storage.mjs';

export function packedCandidate(file) {
  if (!file.endsWith('/index.html')) return false;
  const path = '/' + file.slice(0,-10);
  return cataloguePath.test(path) && !/^\/[a-z]+\/yacht-charter\/greece\/(athens|saronic-gulf)\/$/.test(path);
}

// Select whole URL prefixes only. Each bypasses Functions even on cold CDN requests.
// Prioritise the busiest locale. Leave room for the pack indexes and deployment metadata.
export function planCatalogue(files,limit) {
  const candidates = files.filter(packedCandidate);
  if (!candidates.length) throw Error('Empty catalogue');
  if (files.length <= limit-100) return {direct:candidates,packed:[],exclude:[]};
  let available = limit - (files.length-candidates.length) - 64 - 100;
  const direct=[], exclude=[], packed=[];
  const groups = new Map();
  for(const file of candidates) {
    const prefix = file.match(/^ru\/yachts\/\d/ )?.[0];
    if(!prefix) { packed.push(file); continue; }
    if(!groups.has(prefix)) groups.set(prefix,[]);
    groups.get(prefix).push(file);
  }
  for(const [prefix,rows] of [...groups].sort(([a],[b])=>a.localeCompare(b))) {
    if(rows.length>available) { packed.push(...rows); continue; }
    available-=rows.length;
    direct.push(...rows);
    exclude.push('/'+prefix+'*');
  }
  return {direct,packed,exclude};
}
