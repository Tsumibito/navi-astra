import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const loader = readFileSync(new URL('../src/components/ZarazLoader.astro', import.meta.url), 'utf8')
  .split('<script is:inline>')[1].split('</script>')[0];

function visit({width=1280, height=1200, ua='Chrome/145.0', search='', referrer='', injected=false}={}) {
  const handlers = new Map();
  let starts = 0;
  const window = {
    screen:{width,height}, location:{search},
    addEventListener(name,fn){handlers.set(name, [...(handlers.get(name)||[]),fn]);},
    removeEventListener(name,fn){handlers.set(name,handlers.get(name).filter(f=>f!==fn));},
  };
  const document = {readyState:'loading',referrer,querySelector:()=>null,
    createElement:()=>({dataset:{}}),head:{append:()=>starts++}};
  runInNewContext(loader,{URLSearchParams,window,document,navigator:{userAgent:ua}});
  if(injected) {
    window.zaraz={init:()=>starts++};
    window.addEventListener('DOMContentLoaded', window.zaraz.init);
  }
  return {count:()=>starts, fire(name,isTrusted=true){
    for(const fn of handlers.get(name)||[]) if(handlers.get(name).includes(fn))fn({isTrusted});
  }};
}

test('direct desktop Chrome pattern waits for real input, with and without CDN init',()=>{
  for(const [width,height] of [[1280,1200],[1600,1600]])
  for(const injected of [true,false]) for(const early of [true,false]) {
    const v=visit({injected,width,height});
    v.fire('click',false);
    if(early)v.fire('keydown');
    v.fire('DOMContentLoaded');
    assert.equal(v.count(),early?1:0);
    v.fire('wheel');
    v.fire('click');
    assert.equal(v.count(),1);
  }
});

test('referrals, campaign links, mobile, other browsers and screens start immediately',()=>{
  for(const opts of [{referrer:'https://www.google.com/'},{search:'?utm_source=news'},
      {ua:'Android Chrome/145.0 Mobile'},{ua:'Firefox/140'},{ua:'Chrome/145 Edg/145'},
      {width:1920},{height:1280},{width:1600},{height:1600},{width:1600,height:1600,search:'?q=port&gclid=abc'},
      {width:1600,height:1600,referrer:'https://search.yahoo.com/'},{width:1600,height:1600,ua:'Chrome/154 Mobile'}]) assert.equal(visit(opts).count(),1);
});

test('synthetic DOM input cannot release the CDN callback and no country lookup runs',()=>{
  const window=Object.assign(new EventTarget(),{screen:{width:1280,height:1200},location:{search:''}});
  const document={readyState:'loading',referrer:''};
  let starts=0;
  runInNewContext(loader,{URLSearchParams,window,document,navigator:{userAgent:'Chrome/154.0'},fetch:()=>assert.fail('unexpected lookup')});
  window.zaraz={init:()=>starts++};
  window.addEventListener('DOMContentLoaded',window.zaraz.init);
  for(const name of ['DOMContentLoaded','click','keydown','wheel'])window.dispatchEvent(new Event(name));
  assert.equal(starts,0);
});

test('booking and search parameters alone never release a passive view',()=>{
  for (const search of ['?g=2&s=2027-04-10&weeks=1','?departure=123&g=2&s=2027-05-29&weeks=1','?q=port','?utm_source=%20&gclid=','?x=utm_medium&notgclid=abc']) {
    const v=visit({search,injected:true});
    v.fire('DOMContentLoaded'); v.fire('wheel',false);
    assert.equal(v.count(),0);
    v.fire('wheel'); v.fire('click');
    assert.equal(v.count(),1);
  }
  for(const search of ['?g=2&UTM_Source=feed','?fbclid=abc','?gclid=&gclid=abc']) assert.equal(visit({search}).count(),1);
});
