import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const source = readFileSync(new URL('../src/components/ZarazLoader.astro',import.meta.url),'utf8').split('<script is:inline>')[1].split('</script>')[0];

for (const edge of [true,false]) for (const country of ['SG','FR','error','ordinary','early']) {
  test('Passive desktop with CDN injection '+edge+' / '+country, async () => {
    const window = new EventTarget();
    window.screen = {width:1280, height:country==='ordinary'?720:1200};
    let starts = 0, lookups = 0;
    const document = { readyState:'loading',querySelector:()=>null, createElement:()=>({dataset:{}}), head:{append:()=>starts++} };
    const fetch = async () => {
      lookups++;
      if (country==='error') throw Error('offline');
      return {ok:true,text:async()=> 'loc='+country+'\n'};
    };
    runInNewContext(source,{window,document,navigator:{userAgent:'Chrome'},fetch,setTimeout,clearTimeout});
    if (country==='early') await new Promise(resolve=>setImmediate(resolve));
    if(edge && country!=='ordinary'){
      window.zaraz={init:()=>starts++};
      window.addEventListener('DOMContentLoaded', window.zaraz.init);
    }
    window.dispatchEvent(new Event('DOMContentLoaded'));
    await new Promise(resolve=>setImmediate(resolve));
    window.dispatchEvent(new Event('click'));
    assert.equal(starts,country==='SG'?0:1);
    assert.equal(lookups,country==='ordinary'?0:1);
  });
}
