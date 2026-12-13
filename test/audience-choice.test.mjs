import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

test('French analytics choice stays below the header through scroll and respects either answer', async t => {
  const script = await readFile('src/scripts/audience.js', 'utf8');
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const [width, allow] of [[390, false], [1440, true]]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    await page.route('**/*', route => route.fulfill({
      contentType: 'text/html',
      body: `<html lang="fr"><body style="margin:0">
        <header class="site-header" style="position:sticky;top:0;height:68px"></header>
        <main style="height:2500px"></main><footer></footer>
        <script>window.zaraz = {consent: {
          APIReady:true, purposes:{amuB:{},ICtY:{}}, getAll:()=>({}),
          set(value){document.cookie='cf_consent='+encodeURIComponent(JSON.stringify(value))+';path=/'},
          sendQueuedEvents(){}
        }}</script><script>${script}</script></body></html>`,
    }));
    await page.goto('https://navi.training/fr/');
    const panel = page.locator('#audience-choice');
    const buttons = panel.locator('button');
    assert.deepEqual(await buttons.allTextContents(), ['Refuser', 'Accepter']);
    for (const top of [0, 900]) {
      await page.evaluate(y => window.scrollTo(0, y), top);
      assert.equal((await panel.boundingBox()).y, 68);
      for (const button of await buttons.all()) {
        const box = await button.boundingBox();
        assert.ok(box.height >= 44 && box.x >= 0 && box.x + box.width <= width);
      }
    }
    await buttons.nth(Number(allow)).click();
    assert.ok(await panel.isHidden());
    const cookie = (await page.context().cookies()).find(c => c.name === 'cf_consent');
    assert.deepEqual(JSON.parse(decodeURIComponent(cookie.value)), { amuB: allow, ICtY: false });
    await page.reload();
    assert.equal(await panel.count(), 1);
    assert.ok(await panel.isHidden());
    await page.close();
  }
});
