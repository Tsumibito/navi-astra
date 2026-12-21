import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile, mkdir } from 'node:fs/promises';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

import { registered, photos, digestOf } from '../scripts/media-index.mjs';

// The viewport server runs outside Astro. Fetch only the requested published
// variants and hold checked bytes in memory for the remaining viewports.
const images = new Map();
async function loadPhoto(path) {
  const digest = photos[decodeURIComponent(path.slice(7))];
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch('https://navi.training' + path, {
        redirect: 'error', signal: AbortSignal.timeout(12000),
      });
      if (!response.ok || response.headers.get('x-navi-media') !== 'r2') throw Error('Missing R2 image ' + path);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (digestOf(bytes) !== digest) throw Error('Unexpected image bytes ' + path);
      return bytes;
    } catch (error) {
      if (attempt === 2) throw error;
    }
  }
}

const dist = decodeURIComponent(new URL('../dist/', import.meta.url).pathname.replace(/\/$/, ''));
const distReady = existsSync(dist);
const saveScreenshots = process.env.C4_SCREENSHOTS === '1';
const screenshotRoot = saveScreenshots
  ? join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'navi-astra-out', 'screenshots', 'c4')
  : null;
const browser = await chromium.launch().catch(() => null);

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function startServer() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      let url = req.url ?? '/';
      if (url.includes('?')) url = url.split('?')[0];
      let file = join(dist, decodeURIComponent(url));
      try {
        let stat = await import('node:fs/promises').then((m) => m.stat(file).catch(() => null));
        if (stat?.isDirectory()) {
          file = join(file, 'index.html');
          stat = await import('node:fs/promises').then((m) => m.stat(file).catch(() => null));
        }
        if (!stat && registered(url)) {
          if (!images.has(url)) images.set(url, loadPhoto(url));
          const bytes = await images.get(url);
          res.writeHead(200, { 'Content-Type': mimeTypes[extname(url)] });
          res.end(bytes);
          return;
        }
        if (!stat?.isFile()) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const content = await readFile(file);
        const type = mimeTypes[extname(file)] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': type });
        res.end(content);
      } catch {
        res.writeHead(500);
        res.end('Error');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const pages = [
  { name: 'athens', path: (l) => `/draft/${l}/athens/` },
  { name: 'alimos-marina', path: (l) => `/draft/${l}/alimos-marina/` },
];
const locales = ['ru', 'ua', 'en'];
const viewports = [
  { width: 390, height: 844, name: 'mobile' },
  { width: 768, height: 1024, name: 'tablet' },
  { width: 1100, height: 800, name: 'laptop' },
  { width: 1440, height: 900, name: 'desktop' },
];

const expected = {
  athens: { ru: 'Афины', ua: 'Афіни', en: 'Athens' },
  'alimos-marina': { ru: 'Марина Алимос', ua: 'Марина Алімос', en: 'Alimos Marina' },
};

describe('Athens and Alimos viewport QA', () => {
  let server;
  let base;

  before(async () => {
    if (!distReady) throw new Error('Playwright E2E requires a built dist. Run: npm run build');
    if (!browser) throw new Error('Playwright E2E requires a Chromium install. Run: npx playwright install chromium');
    server = await startServer();
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    base = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    server?.close();
    if (browser) await browser.close();
  });

  for (const { name, path } of pages) {
    for (const locale of locales) {
      for (const viewport of viewports) {
        it(`${name} ${locale} ${viewport.name} (${viewport.width}px) is a complete, scoped pilot page`, async () => {
          const page = await browser.newPage({ viewport });
          const response = await page.goto(`${base}${path(locale)}`);
          assert.equal(response?.status(), 200, 'page must return HTTP 200');
          await page.waitForTimeout(500);

          const actual = await page.evaluate(() => {
            const overflow = document.documentElement.scrollWidth > window.innerWidth;
            const robot = document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
            const htmlLang = document.documentElement.lang;
            const title = document.title;
            const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '';
            const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent).join('\n');
            const cards = document.querySelectorAll('[data-yacht-card]');
            const rails = document.querySelectorAll('[data-yacht-rail]');
            const broken = [...document.querySelectorAll('img')].some((img) => img.complete && img.naturalWidth === 0);
            const uniqueCardCount = new Set([...document.querySelectorAll('[data-yacht-href]')].map((a) => a.getAttribute('data-yacht-href'))).size;
            let anchorMissing = null;
            try {
              const data = JSON.parse(ld);
              const list = (data?.['@graph'] ?? []).find((item) => item['@type'] === 'ItemList');
              if (list?.itemListElement) {
                anchorMissing = list.itemListElement
                  .map((entry) => {
                    const url = entry.item?.url ?? entry.item?.['@id'] ?? '';
                    const fragment = url.split('#')[1];
                    return fragment ? [fragment, !!document.getElementById(fragment)] : null;
                  })
                  .filter((pair) => pair && !pair[1])
                  .map((pair) => pair[0]);
              }
            } catch {
              // invalid JSON-LD will fail the node-side assertion
            }
            return { overflow, robot, htmlLang, title, canonical, ld, cardCount: uniqueCardCount, railCount: rails.length, broken, anchorMissing };
          });

          assert.equal(actual.overflow, false, 'document has horizontal overflow');
          assert.equal(actual.robot, 'noindex, nofollow', 'robots meta must be noindex, nofollow');
          assert.equal(actual.htmlLang, locale === 'ua' ? 'uk' : locale, `html lang must match locale ${locale}`);
          assert.ok(actual.title.includes(expected[name][locale]), `title must include ${expected[name][locale]}`);
          assert.ok(actual.canonical.includes(path(locale).replace(/\/$/, '')), 'canonical link missing');

          let jsonld;
          assert.doesNotThrow(() => { jsonld = JSON.parse(actual.ld); }, 'JSON-LD must be valid');
          const graph = jsonld?.['@graph'] ?? [];
          assert.ok(graph.some((item) => item['@type'] === 'BreadcrumbList'), 'BreadcrumbList missing');
          const itemList = graph.find((item) => item['@type'] === 'ItemList');
          assert.ok(itemList, 'ItemList missing');
          assert.equal(itemList.itemListElement.length, actual.cardCount, 'ItemList length must equal visible card count');
          assert.deepEqual(actual.anchorMissing, [], 'every ItemList fragment must have a DOM target');
          assert.ok(actual.cardCount > 0, 'at least one yacht card must render');
          assert.equal(actual.broken, false, 'all images in the viewport must load');

          if (saveScreenshots) {
            const shotDir = join(screenshotRoot, name);
            const shotPath = join(shotDir, `${locale}-${viewport.name}.png`);
            await mkdir(shotDir, { recursive: true });
            await page.screenshot({ path: shotPath, fullPage: true });
          }
          await page.close();
        });
      }
    }
  }

  for (const [locale, unit] of [['ru', 'уз'], ['ua', 'вуз'], ['en', 'kt']]) {
    it(`hourly marine forecast shows both units on mobile for ${locale}`, async () => {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const now = Date.parse('2026-12-08T09:10:00Z');
      await page.clock.setFixedTime(new Date(now));
      await page.route('**/api/marine-weather/forecast?*', route => route.fulfill({
        json: {
          updated: new Date(now).toISOString(),
          points: [],
          timeline: [
            { time: '2026-12-08T09:00:00Z', wind: 5, direction: 45, temperature: 2, pressure: 1014 },
            { time: '2026-12-08T12:00:00Z', wind: 0, direction: 0, temperature: -3, pressure: 1012 },
            { time: '2026-12-09T00:00:00Z', wind: 7, direction: 225, temperature: 0, pressure: 1009 },
            { time: '2026-12-09T12:00:00Z', wind: 17, gust: 24, direction: 225, temperature: 8, pressure: 1005 },
          ],
        },
      }));
      try {
        await page.goto(`${base}/${locale}/yacht-charter/greece/athens/alimos-marina/`, { waitUntil: 'load' });
        const widget = page.locator('#alimos-forecast');
        await widget.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
        const slots = widget.locator('[data-weather-steps] button');
        await slots.last().waitFor();
        assert.deepEqual(await slots.locator('strong').allTextContents(), [`5 ${unit}`, `0 ${unit}`]);
        assert.deepEqual(await slots.locator('small').allTextContents(), ['2 °C', '-3 °C']);
        assert.ok((await slots.last().getAttribute('aria-label')).includes(`0 ${unit}`));
        assert.ok((await slots.last().getAttribute('aria-label')).includes('-3 °C'));
        await slots.last().click();
        assert.equal(await slots.last().getAttribute('aria-pressed'), 'true');
        assert.equal(await widget.locator('[data-weather-speed]').innerText(), `0 ${unit}`);
        assert.equal(await widget.locator('[data-weather-conditions]').innerText(), '-3 °C');
        assert.match((await widget.locator('[data-weather-pressure-value]').innerText()).replace(/[^0-9]/g, ''), /1012/);
        assert.match(await widget.locator('[data-weather-pressure-line]').getAttribute('d'), /L/);
        const dates = widget.locator('[data-weather-days] button');
        assert.equal(await dates.count(), 2);
        await dates.last().press('Enter');
        assert.equal(await dates.last().getAttribute('aria-pressed'), 'true');
        assert.equal(await widget.locator('[data-weather-intervals]').isVisible(), true);
        assert.equal(await slots.count(), 2);
        assert.match(await widget.locator('[data-weather-summary]').innerText(), /7–17/);
        await slots.last().click();
        assert.equal(await widget.locator('[data-weather-speed]').innerText(), `17 ${unit} · ${{ru:"ЮЗ", ua:"ПдЗх", en:"SW"}[locale]}`);
        assert.match(await widget.locator('[data-weather-conditions]').innerText(), /8 °C .*24/);
        assert.match((await widget.locator('[data-weather-pressure-value]').innerText()).replace(/[^0-9]/g, ''), /1005/);
        await dates.first().click();
        assert.equal(await slots.last().getAttribute('aria-pressed'), 'true');
      } finally {
        await page.close();
      }
    });
  }

  it('the tide graph follows station dates and can be scrubbed from a keyboard', async () => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      await page.clock.setFixedTime(new Date('2026-12-08T23:30:00Z'));
      await page.goto(`${base}/ru/sailing-regions/la-rochelle-charente-islands/la-rochelle/les-minimes/`);
      const tides = page.locator('#marine-tides');
      await tides.scrollIntoViewIfNeeded();
      const days = tides.locator('[data-tide-days] button');
      await days.first().waitFor();
      assert.equal(await days.count(), 7);
      assert.equal(await days.first().getAttribute('value'), '2026-12-09');
      assert.ok(await tides.locator('[data-tide-markers] span').count());
      await days.nth(1).press('Enter');
      const slider = tides.locator('[data-tide-range]');
      const reading = tides.locator('[data-tide-reading-time]');
      assert.equal(await days.nth(1).getAttribute('aria-pressed'), 'true');
      await slider.press('Home');
      assert.equal(await reading.getAttribute('datetime'), '2026-12-09T23:00:00.000Z');
      await slider.press('ArrowRight');
      assert.equal(await reading.getAttribute('datetime'), '2026-12-09T23:10:00.000Z');
      assert.match(await slider.getAttribute('aria-valuetext'), /м$/);
    } finally {
      await page.close();
    }
  });

  it('shared mobile and desktop menus open the atlas and retain keyboard navigation', async () => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      await page.goto(`${base}/ru/yacht-delivery/`, { waitUntil: 'load' });
      const burger = page.locator('#menuBtn');
      const drawer = page.locator('#mobileDrawer');
      const atlas = drawer.getByRole('link', { name: 'Атлас яхтенных регионов' });
      await burger.click();
      await atlas.waitFor();
      await page.waitForFunction(() => document.activeElement?.hasAttribute('data-drawer-first'));
      assert.equal(await atlas.getAttribute('href'), '/ru/sailing-regions/');
      await drawer.locator('summary').first().click();
      assert.equal(await drawer.getByRole('link', { name: 'Франция', exact: true }).getAttribute('href'), '/ru/sailing-regions/countries/france/');
      await page.keyboard.press('Escape');
      await drawer.waitFor({ state: 'hidden' });
      await page.waitForFunction(() => document.activeElement?.id === 'menuBtn');
      await burger.click();
      await page.setViewportSize({ width: 1101, height: 844 });
      await page.waitForFunction(() => !document.querySelector('main').inert);
      const desktop = page.locator('.site-header__nav');
      const disclosure = desktop.locator('.site-header__region-toggle');
      await disclosure.click();
      assert.ok(await desktop.getByRole('link', { name: 'Испания', exact: true }).isVisible());
      await page.keyboard.press('Escape');
      assert.equal(await desktop.getByRole('link', { name: 'Испания', exact: true }).isVisible(), false);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    } finally {
      await page.close();
    }
  });

  for (const { name, path } of pages) {
    it(`${name} keyboard can tab through the search form`, async () => {
      const page = await browser.newPage({ viewport: { width: 1100, height: 800 } });
      await page.goto(`${base}${path('en')}`);
      await page.waitForTimeout(300);
      const options = page.locator('[data-guide-yacht-options]');
      assert.equal(await options.getAttribute('open'), null, 'yacht tools should be collapsed initially');
      const summary = options.locator('summary');
      await summary.focus();
      await page.keyboard.press('Enter');
      assert.ok(await options.evaluate(element => element.open), 'keyboard can open yacht tools');
      let found = false;
      for (let i = 0; i < 20; i++) {
        const active = await page.evaluate(() => document.activeElement?.getAttribute('name'));
        if (active === 'loc') {
          found = true;
          break;
        }
        await page.keyboard.press('Tab');
      }
      assert.ok(found, 'could not Tab to the location select of YachtSearch');
      await page.close();
    });
  }
});
