// Server-only. Use the same public snapshots as the catalogue and its search.
import { readFileSync, readdirSync } from 'node:fs';
import { regions, regionKeys } from './locations.mjs';
import { days, quote } from './fleet.mjs';
const read = f=>JSON.parse(readFileSync('public/charter/fleet/'+f,'utf8'));
const aliases = {turkiye:'Turkey','cabo-verde':'Cape Verde','saint-vincent-and-the-grenadines':'St. Vincent & Grenadines'};
const areas = {
  'athens-yacht-marinas':'saronic-gulf','north-ionian':'ionian','south-ionian':'ionian',
  'ionian-greece-marinas':'ionian','dodecanese-yacht-marinas':'dodecanese','sporades-marinas':'sporades',
  'northern-dalmatia':'north-dalmatia','southern-dalmatia':'south-dalmatia',
  'istria-croatia':'istria','kvarner-croatia':'kvarner','gulf-of-naples':'campania',
  'amalfi-cilento':'campania','eastern-sardinia':'sardinia','northern-sardinia':'sardinia','southern-sardinia':'sardinia',
};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
export const packs = new Map();
const countryMap = new Map();
const byMarina = new Map();
const memberships = new Map();

function group(key,where) {
  if(!packs.has(key)) packs.set(key,{key,where,boats:[],deals:[],crew:[]});
  return packs.get(key);
}
for (const boat of read('fleet.json')) {
  const name=boat.marina.split(', ').at(-1);
  countryMap.set(slug(name),name);
  const scopes=[group('country-'+slug(name),name)];
  const area=regions[boat.base];
  if(area) scopes.push(group(regionKeys[area],area));
  if(!area && /^(Marmaris|Fethiye|Göcek|Bodrum|Antalya|Palma|Ibiza|Tenerife|Nice|Cannes|Marseille|La Rochelle|Lagos|Tivat|Kotor|Zaton|Dubrovnik|Barcelona|Corfu|Lisbon)( |,)/.test(boat.marina)){
    const town=boat.marina.split(/ \/ |, /)[0].match(/^(La Rochelle|\S+)/)[0];
    const key='town-'+slug(town.normalize('NFD').replace(/\p{M}/gu,''));
    scopes.push(group(key,town));
  }
  for(const scope of scopes) scope.boats.push(boat);
  memberships.set(boat.id+':'+boat.base,scopes);
  byMarina.set(boat.marina,scopes);
}
for(const d of read('promotions.json')){
  for(const scope of memberships.get(d.id+':'+d.base) || []) scope.deals.push(d);
}
for(const f of readdirSync('public/charter/fleet/profiles')) {
  for(const {card,info} of Object.values(read('profiles/'+f))){
    if(info.product!=='Crewed'||!(parseFloat(info.length)>=55)||!card.cover||!card.berths) continue;
    const name=card.marina.split(', ').at(-1);
    const scopes=byMarina.get(card.marina) || [packs.get('country-'+slug(name))];
    for(const scope of scopes) if(scope) scope.crew.push(card);
  }
}

export function scopeFor(country,region='',place='') {
  const area=packs.get(areas[region]||region);
  const name=aliases[country]||countryMap.get(country);
  const local=packs.get('town-'+(place.startsWith('la-rochelle-')?'la-rochelle':place.split('-')[0]));
  if(local&&name&&local.boats[0].marina.endsWith(', '+name)) return local;
  if(area&&(!name||area.boats.some(b=>b.marina.endsWith(', '+name)))) return area;
  return name ? packs.get('country-'+slug(name)) : undefined;
}
const previewCache=new Map();
export function preview(scope) {
  if(!previewCache.has(scope.key)) {
    const dates=days.filter(d=>d>=new Date(Date.now()+604800000).toISOString().slice(0,10));
    const date=dates.find(d=>d>='2027-04-10' && scope.boats.some(b=>b.rates[days.indexOf(d)]>0))
      || dates.find(d=>scope.boats.some(b=>b.rates[days.indexOf(d)]>0));
    const offers=date ? scope.boats.map(b=>quote(b,date,1,scope.deals)).filter(Boolean)
      .sort((a,b)=>Number(!!b.deal)-Number(!!a.deal)||a.rent-b.rent):[];
    const picks=[];
    for(const q of offers) if(!picks.some(x=>x.b.model===q.b.model)&&picks.length<6)picks.push(q);
    previewCache.set(scope.key,{date,picks});
  }
  return previewCache.get(scope.key);
}
