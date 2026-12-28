import {days,find,json,today} from './fleet.mjs';
import {plusWeeks} from './zeus-quote.mjs';
import {savedDates,rememberDates} from './trip-dates.js';
import {priceTiers} from './preview.js';
import {marinaLabel,areaLabel,languageTag} from './search-labels.mjs';
import {widgetCopy} from './widget-copy.mjs';

const element=(tag,text='')=>{
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
};
function init(root){
  const locale=location.pathname.split('/')[1], tag=languageTag(locale);
  const t=widgetCopy(locale), where=root.dataset.area;
  const get=key=>root.querySelector('[data-'+key+']');
  const menu=get('choose'), dates=menu.elements.week, party=menu.elements.party, duration=menu.elements.duration;
  const track=get('cards'), panel=get('comparison-panel'), client=get('client');
  const fmt=new Intl.DateTimeFormat(tag,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const money=n=>n.toLocaleString(tag)+' €';
  const date=d=>new Date(d+'T12:00Z');
  const period=(d,n)=>fmt.formatRange(date(d),date(plusWeeks(d,n)));
  const saved=savedDates();
  let selected, timer, requestId, revision=0;
  if(track) for(const b of root.querySelectorAll('[data-shift]'))
    b.onclick=()=>track.scrollBy({left:Number(b.dataset.shift)*(track.firstElementChild?.offsetWidth+20),behavior:'smooth'});
  function show(data){
    for(const d of days) if(d>=plusWeeks(today(),1)) dates.add(new Option(period(d,1),d));
    if(!dates.length)return;
    dates.value=saved.day||root.dataset.start;
    if(!dates.value)dates.selectedIndex=0;
    duration.value=String(saved.weeks||1);
    menu.hidden=false;
    const link=(b,params)=>'/'+locale+'/yachts/'+b.id+'/?'+new URLSearchParams(params);
    const picture=b=>Object.assign(new Image(),{src:b.cover,alt:b.model+' · '+b.name,loading:'lazy',decoding:'async'});
    function draw(compare){
      revision++;
      clearTimeout(timer);
      get('request').hidden=client.hidden=true;
      get('contact-open').hidden=false;
      get('reply').textContent='';
      panel.hidden=true;
      selected=null;
      const start=dates.value,weeks=+duration.value,guests=+party.value;
      const search={where,start,weeks,guests};
      get('browse-area').href='/'+locale+'/yacht-search/?'+new URLSearchParams({...search,g:guests});
      for(const opt of dates.options)opt.textContent=period(opt.value,weeks);
      const params={s:start,weeks,g:guests};
      const exclusive=data.crew.filter(b=>b.berths>=guests);
      for(const a of root.querySelectorAll('[data-crewed-id]')){
        const b=data.crew.find(x=>x.id===a.dataset.crewedId);
        if(b)a.href=link(b,params);
      }
      const rows=find(data.boats,data.deals,{start,weeks,guests,format:'bareboat'});
      const choices=[], seen=new Set();
      for(const q of rows.sort((a,b)=>Number(!!b.deal)-Number(!!a.deal)||a.rent-b.rent)){
        if(seen.has(q.b.id))continue;
        seen.add(q.b.id);choices.push(q);
      }
      const diverse=new Map();
      for(const q of choices)if(!diverse.has(q.b.model))diverse.set(q.b.model,q);
      get('empty').textContent=choices.length?'':t.none;
      if(track){
        get('range').textContent=period(start,weeks);
        track.replaceChildren();
        for(const {b,rent,retail} of [...new Set([...diverse.values(),...choices])].slice(0,6)){
          const a=element('a'), body=element('div'), price=element('strong',money(rent)+' ↗');
          a.href=link(b,{...params,departure:b.base});
          price.className='rate';
          body.append(element('small',marinaLabel(b.marina,locale)),element('h3',b.model+' · '+b.name),
            element('p',b.year+' · '+t.cabins+' '+b.cabins+' · '+t.guests+' '+b.berths),price);
          a.append(picture(b),body);
          if(retail>rent)a.append(element('em','−'+Math.round(100*(1-rent/retail))+'%'));
          track.append(a);
        }
        track.scrollLeft=0;
        for(const b of root.querySelectorAll('[data-shift]'))b.hidden=track.scrollWidth<=track.clientWidth;
      }
      if(!compare)return;
      const options=get('options');
      options.replaceChildren();
      const tiers=priceTiers(choices).map(({item},i)=>({...item,tier:t.tier[i]}));
      const other=exclusive.find(b=>!root.querySelector('[data-crewed-id="'+b.id+'"]'))||exclusive[0];
      if(other)tiers.push({b:other,tier:t.tier[2]});
      if(!tiers.length)return;
      panel.hidden=false;
      for(const item of tiers){
        const {b,rent,tier}=item, box=element('article'), a=element('a'), button=element('button');
        a.href=link(b,b.base?{...params,departure:b.base}:params);
        a.target='_blank';a.rel='noopener';
        a.append(picture(b),element('strong',b.model+' · '+b.name+' ↗'));
        button.type='button';button.className='vbtn';
        button.onclick=()=>{
          selected={...search,b,tier};
          requestId=crypto.randomUUID();
          for(const btn of options.querySelectorAll('button')){
            btn.setAttribute('aria-pressed',String(btn===button));
            btn.textContent=btn===button?'✓ '+t.selected:t.select;
          }
          get('chosen').textContent=tier+' · '+b.name+' · '+period(start,weeks)+' · '+t.guests+' '+guests;
          get('reply').textContent='';
          client.hidden=true;
          get('contact-open').hidden=false;
        };
        box.append(element('strong',tier),a,element('small',marinaLabel(b.marina,locale)),
          element('strong',rent?money(rent):t.ask),button);
        options.append(box);
      }
      options.querySelectorAll('button')[choices.length>1&&tiers[1]?.rent?1:0].click();
      panel.scrollIntoView({block:'nearest'});
      timer=setTimeout(()=>{get('request').hidden=false},5000);
    }
    menu.onchange=()=>{rememberDates(dates.value,+duration.value);draw(false)};
    menu.onsubmit=e=>{e.preventDefault();rememberDates(dates.value,+duration.value);draw(true)};
    get('contact-open').onclick=()=>{client.hidden=false;get('contact-open').hidden=true;client.elements.namedItem('name').focus()};
    client.onsubmit=async e=>{
      e.preventDefault();
      if(!selected||client.querySelector('button').disabled)return;
      const {b,start,weeks,guests,tier}=selected;
      const fields=new FormData(client), end=plusWeeks(start,weeks);
      const area=areaLabel(where,locale), title=b.model+' · '+b.name;
      const payload={submissionId:requestId,kind:'contact',service:'charter',locale,consent:true,company:'',
        firstName:fields.get('name').trim(),email:fields.get('email').trim(),phone:fields.get('phone').trim(),
        sourceUrl:location.origin+location.pathname,utm:location.search.slice(1),
        message:[area,tier,title,b.marina,start+' — '+end,t.weeks+' '+weeks,t.guests+' '+guests].join('\n'),
        context:{region:area,requested_base:b.marina,requested_start:start,requested_end:end,
          adults:String(guests),children:'0',booking_action:'offer',yacht_id:b.id,yacht_name:title,party_context:tier}};
      const action=client.querySelector('button'),attempt=revision;
      action.disabled=true;
      try{
        const url=['localhost','127.0.0.1'].includes(location.hostname)?'/api/preview-yacht-mail':'https://forms.navi.training/api/public/leads';
        const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
        if(!res.ok||!(await res.json()).ok)throw Error();
        if(attempt!==revision||selected?.b!==b)return;
        client.hidden=true;client.reset();get('reply').textContent=t.sent;
      }catch{if(attempt===revision&&selected?.b===b)get('reply').textContent=t.error}
      finally{action.disabled=false}
    };
    draw(false);
  }
  json('areas/'+root.dataset.regionalYachts).then(show).catch(()=>{menu.hidden=true});
}
export function mountWidgets(){
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);init(e.target)}
  },{rootMargin:'500px'});
  document.querySelectorAll('[data-regional-yachts]').forEach(root=>observer.observe(root));
}
