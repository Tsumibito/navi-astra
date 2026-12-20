// Run on the full static build, before packing the catalogue for Cloudflare.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function* pages(dir) {
  for (const entry of readdirSync(dir,{withFileTypes:true})) {
    if(entry.isDirectory()) yield* pages(join(dir,entry.name));
    else if(entry.name==='index.html') yield join(dir,entry.name);
  }
}
const reports={};
for(const lang of ['ru','ua','en','fr','de']){
  const texts = new Map();
  const stats=reports[lang]={total:0,missing:[],short:[],duplicates:[],legacy:[]};
  for(const path of pages('dist/'+lang)){
    const html=readFileSync(path,'utf8');
    if(!html.includes('data-place-gps='))continue;
    stats.total++;
    const url='https://navi.training'+path.slice(4,-10);
    const section=html.split('id="location-overview"')[1]?.split(/<\/section>|<aside|<p class="location-overview__climate"|<\/div>/)[0]??'';
    const intro=Array.from(section.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs),m=>m[1]).join(' ').replace(/<[^>]*>/g,'').replace(/\s+/gu,' ').trim();
    if(!intro){stats.missing.push(url);continue;}
    if(intro.length<80)stats.short.push({url,intro});
    if(/Для сравнения приливов поблизости есть пункт прогноза|The nearby NOAA prediction point is|На карті поблизу є пункт прогнозу NOAA/u.test(intro))stats.legacy.push(url);
    const key=intro.toLowerCase().normalize('NFC');
    if(texts.has(key)) stats.duplicates.push([texts.get(key),url]);
    else texts.set(key,url);
  }
}
console.log(JSON.stringify(reports,null,2));
if(Object.values(reports).some(r=>!r.total||r.legacy.length))process.exitCode=1;
