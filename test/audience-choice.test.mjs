import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

test('French analytics choice stays centred through scroll and respects either answer', async t => {
  const script = await readFile('src/scripts/audience.js', 'utf8');
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const [width, allow] of [[390, false], [1440, true]]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    await page.route('**/*', route => route.fulfill({
      contentType: 'text/html; charset=utf-8',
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
    const dialog = panel.locator('dialog');
    const buttons = panel.locator('button:visible');
    assert.deepEqual(await buttons.allTextContents(), ['Tout accepter', 'Nécessaires uniquement', 'Gérer mes préférences']);
    for (const top of [0, 900]) {
      await page.evaluate(y => window.scrollTo(0, y), top);
      const box = await dialog.boundingBox();
      assert.ok(Math.abs(box.y + box.height / 2 - 422) < 1);
      assert.equal(await page.evaluate(() => window.scrollY), top);
      assert.ok(await dialog.evaluate(el => el.matches(':modal')));
      for (const button of await buttons.all()) {
        const box = await button.boundingBox();
        assert.ok(box.height >= 44 && box.x >= 0 && box.x + box.width <= width);
      }
    }
    await buttons.nth(2).click();
    assert.equal(await panel.locator('input').isChecked(), false);
    await page.keyboard.press('Escape');
    await buttons.nth(allow ? 0 : 1).click();
    assert.ok(await panel.isHidden());
    const cookie = (await page.context().cookies()).find(c => c.name === 'cf_consent');
    assert.deepEqual(JSON.parse(decodeURIComponent(cookie.value)), { amuB: allow, ICtY: false });
    await page.reload();
    assert.equal(await panel.count(), 1);
    assert.ok(await panel.isHidden());
    await page.close();
  }
});
