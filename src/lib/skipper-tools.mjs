// Each factor is the number of base units in one displayed unit.
export const units = {
  speed: {kn:1, 'km/h':1/1.852, 'm/s':3.6/1.852, mph:1.609344/1.852},
  distance: {NM:1, km:1/1.852, mi:1.609344/1.852},
  depth: {m:1, ft:0.3048, fathom:1.8288},
  length: {ft:1, m:1/0.3048, in:1/12},
  temperature: {'°C':1, '°F':5/9},
  volume: {L:1, 'US gal':3.785411784, 'UK gal':4.54609},
  pressure: {hPa:1, mmHg:1.33322387415, inHg:33.8638866667, bar:1000},
};
export const defaults = {speed:[10],distance:[30],depth:[5],length:[40],temperature:[20],volume:[100],pressure:[1013.25],passage:[30,6],fuel:[5,3,1.8],budget:[2400,600,6],gps:[46.1603,-1.1511]};
export const fields = {passage:['NM','kn'],fuel:['h','L/h','€/L'],budget:['€','€','×'],gps:['φ','λ']};
export function parseNumber(raw) {
  const s = String(raw).trim().replace(',', '.');
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s) && Math.abs(Number(s))<=1e9 ? Number(s) : NaN;
}
export function convert(kind,index,value) {
  const f=Object.values(units[kind]);
  if (!Number.isFinite(value)||!f[index]) return null;
  const temp=kind==='temperature';
  const base=(value-(temp && index===1?32:0))*f[index];
  if(base<(temp?-273.150000001:0)) return null;
  return f.map((factor,i)=>base/factor+(temp && i===1?32:0));
}
export function force(kn) {
  return [1,4,7,11,17,22,28,34,41,48,56,64].filter(n=>Math.round(kn)>=n).length;
}
export function duration(nm,kn) {
  if(!(kn>0)||nm<0||!Number.isSafeInteger(Math.round(nm/kn*60))) return null;
  const total=Math.round(nm/kn*60);
  return total===0&&nm>0?'< 1 min':Math.floor(total/60)+' h '+String(total%60).padStart(2,'0')+' min';
}
export function coordinates(value,lat) {
  const suffix=lat?(value<0?'S':'N'):(value<0?'W':'E');
  const angle=(steps,format)=>{
    const ticks=Math.round(Math.abs(value)*60*steps);
    return Math.floor(ticks/(60*steps))+'° '+format(ticks%(60*steps))+' '+suffix;
  };
  return [angle(1000,n=>(n/1000).toFixed(3)+'′'),angle(600,n=>Math.floor(n/600)+'′ '+((n%600)/10).toFixed(1)+'″')];
}
export function calculate(kind,v) {
  if(!v.every(Number.isFinite)) return null;
  const [a,b,c]=v;
  if(kind==='gps'){
    if(Math.abs(a)>90||Math.abs(b)>180)return null;
    const lon=coordinates(b,false);
    return coordinates(a,true).map((s,i)=>s+' · '+lon[i]).join('\n');
  }
  if(v.some(n=>n<0))return null;
  if(kind==='passage')return duration(a,b);
  if(kind==='fuel')return (a*b).toFixed(2)+' L · '+(a*b*c).toFixed(2)+' €';
  if(kind==='budget'&&Number.isInteger(c)&&c>0)return (a+b).toFixed(2)+' € ÷ '+c+' ≈ '+((a+b)/c).toFixed(2)+' €';
  return null;
}
