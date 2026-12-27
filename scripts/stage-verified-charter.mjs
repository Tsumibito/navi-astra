// Expects only the output of fleet_release_snapshot.py, not a database or raw captures.
import {readdirSync,readFileSync,writeFileSync,mkdirSync,renameSync} from "node:fs";
import {join} from "node:path";
import assert from "node:assert/strict";
import {days} from "../src/lib/charter/fleet.mjs";
const source=process.argv[2];
const read=name=>JSON.parse(readFileSync(join(source,name+".json"),"utf8"));
const cards=read("cards"), fleet=read("fleet"), deals=read("promotions");
const buckets={}, pairs=new Map();
for(const [id,{card,info}] of Object.entries(cards)){
 assert(/^\d+$/.test(id)&&id===card.id&&info.photos.includes(card.cover)&&info.faq.length&&info.intro);
 for(const url of info.photos)assert(url.startsWith('https://pub-c14094474319495887321b74b5186100.r2.dev/charter/yachts/'+id+'/')&&/\/[0-9a-f]{64}$/.test(url));
 (buckets[id.slice(0,2)]??={})[id]={card,info};
}
for(const b of fleet){
 assert(cards[b.id]&&b.rates.length===days.length&&b.rates.every(x=>x===null||Number.isFinite(x)&&x>0));
 const key=b.id+":"+b.base;
 assert(!pairs.has(key));pairs.set(key,b);
}
for (const d of deals)assert(pairs.get(d.id+":"+d.base)?.rates[days.indexOf(d.start)]===d.retail&&d.rent>0&&d.rent<d.retail);
// Editorial yacht with an independently checked weekly export.
const z=JSON.parse(readFileSync('public/charter/weeks/13/9842421430902509.json','utf8'));
if(!cards[z.yacht])for(const d of JSON.parse(readFileSync('src/data/charter/zeus-deals.json','utf8'))){
 assert(d.id===z.yacht && d.base===z.base && d.weeks===1 && d.format==="bareboat" && d.checked===z.checked.slice(0,10));
 if(z.rentEUR[d.start]===d.retail && d.rent>0 && d.rent<d.retail) deals.push(d);
}
const path="public/charter/fleet";
mkdirSync(path+"/profiles",{recursive:true});
for(const filename of readdirSync(path+"/profiles")){
 assert(/^\d{2}\.json$/.test(filename)&&buckets[filename.slice(0,2)],"Remove obsolete profile shard before staging: "+filename);
}
for(const [name,value] of [['fleet',fleet],['promotions',deals],...Object.entries(buckets).map(([id,rows])=>['profiles/'+id,rows])]){
 const file=path+'/'+name+'.json';
 writeFileSync(file+'.tmp',JSON.stringify(value));renameSync(file+'.tmp',file);
}
console.log(Object.keys(cards).length,"profiles",pairs.size,"departures");
