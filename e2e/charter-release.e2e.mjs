import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const origin = process.env.YACHT_TEST_ORIGIN || 'http://127.0.0.1:45873';
const browser = await chromium.launch({ channel:'chromium' });
try {
  for (const width of [390,768,1024,1440]) {
    const page=await browser.newPage({viewport:{width,height:900}});
    const blocked=[];
    page.setDefaultTimeout(20000);
    await page.route('**/*',r=>{
      const req=r.request();
      if(req.method()!=='GET'||!req.url().startsWith(origin+'/')){
        if (req.method()==='POST') blocked.push(new URL(req.url()).pathname);
        return r.abort();
      }
      return r.continue();
    });
    page.on('console', m=>{if(m.type()==='error' && !m.text().includes('resource'))console.log(m.text().slice(0,200))});
    page.on('requestfailed',r=>{if(r.url().includes('/_astro/'))console.log(r.url().slice(-84),r.failure())});
    page.on('pageerror', e=>console.log('Error', e.message));
    for (const slug of ['saronic-gulf','athens/alimos-marina','saronic-gulf/aegina']) {
      await page.goto(origin+'/ru/yacht-charter/greece/'+slug+'/',{waitUntil:'domcontentloaded'});
      if(slug.endsWith('aegina')) {
        await page.locator('[data-rail] .vtrack a').first().waitFor();
        await page.locator('[data-next]').click();
        await page.locator('[data-next]').click();
        await page.locator('[data-tier]').first().waitFor();
        assert.equal(await page.locator('[data-tier]').count(),3);
        assert.equal(await page.locator('[data-tier].picked').getAttribute('data-tier'),'Бизнес');
      } else {
        const fleet=page.locator('[data-fleet]');
        await fleet.scrollIntoViewIfNeeded();
        await fleet.locator('a[href*="s=2027"]').first().waitFor();
        const href=await fleet.locator('a[href*="s=2027"]').first().getAttribute('href');
        const params=new URL(href,origin).searchParams;
        console.log(width,slug,(await fleet.locator('[data-result]').textContent()).slice(0,83),params.get('departure'));
        if(slug.endsWith('alimos-marina')) assert.equal(params.get('departure'),'13');
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),slug+' overflow '+width);
    }
    assert.equal(blocked.filter(u=>u.includes('/api/public/')).length,0);
    await page.close();
  }
} finally { await browser.close(); }
