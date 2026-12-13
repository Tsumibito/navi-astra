import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const layouts = [
  'src/layouts/BaseLayout.astro',
  'src/layouts/ServiceLayout.astro',
  'src/layouts/LandingLayout.astro',
];

test('all public layouts load Zaraz before the consent and analytics bridges', async () => {
  for (const path of layouts) {
    const source = await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
    assert.match(source, /import ZarazLoader from/);
    assert.match(
      source,
      /<head>[\s\S]*?<meta charset="utf-8" \/>\s*<ZarazLoader \/>\s*<ZarazConsentBootstrap \/>\s*<AnalyticsBootstrap \/>/,
    );
  }
});

test('Zaraz loader is idempotent and uses the same-origin initializer', async () => {
  const source = await readFile(
    new URL('../src/components/ZarazLoader.astro', import.meta.url),
    'utf8',
  );
  assert.match(source, /if \(window\.zaraz \|\| document\.querySelector/);
  assert.match(source, /script\.src = '\/cdn-cgi\/zaraz\/i\.js'/);
  assert.match(source, /script\.referrerPolicy = 'origin'/);
});

test('all public layouts load the shared Zaraz consent bridge early in head', async () => {
  for (const path of layouts) {
    const source = await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
    assert.match(source, /import ZarazConsentBootstrap from/);
    assert.match(source, /<head>[\s\S]*?<ZarazLoader \/>\s*<ZarazConsentBootstrap \/>/);
  }
});

test('Zaraz consent bridge maps the maintained purposes to Google consent mode', async () => {
  const source = await readFile(
    new URL('../src/components/ZarazConsentBootstrap.astro', import.meta.url),
    'utf8',
  );

  assert.match(source, /ANALYTICS_PURPOSE = 'amuB'/);
  assert.match(source, /MARKETING_PURPOSE = 'ICtY'/);
  assert.match(source, /analytics_storage:/);
  assert.match(source, /ad_storage:/);
  assert.match(source, /ad_user_data:/);
  assert.match(source, /ad_personalization:/);
  assert.match(source, /zarazConsentChoicesUpdated/);
});

test('Zaraz consent dialog gives initial keyboard focus to Accept All', async () => {
  const source = await readFile(
    new URL('../src/components/ZarazConsentBootstrap.astro', import.meta.url),
    'utf8',
  );

  assert.match(source, /dialog\.cf_modal\[open\]/);
  assert.match(source, /\.cf_button--accept/);
  assert.match(source, /new MutationObserver/);
  assert.match(source, /acceptAll\.setAttribute\('autofocus'/);
  assert.match(source, /acceptAll\.focus\(\{ preventScroll: true \}\)/);
  assert.match(source, /classList\?\.contains\('cf_modal_container'\)/);
  assert.match(source, /setTimeout/);
  assert.match(source, /element\.shadowRoot/);
  assert.match(source, /dialog\.getRootNode\(\)\?\.activeElement/);
  assert.match(source, /observedConsentRoots/);
  assert.match(source, /pendingConsentDialogs/);
  assert.match(source, /consentDiscoveryInterval/);
  assert.match(source, /clearInterval/);
  assert.match(source, /focusedConsentDialogs/);
});

test('all site languages have full cookie consent copy and corresponding legal pages', async () => {
  const { siteLocales, htmlLanguage } = await import('../src/lib/site-locales.mjs');
  const translations = JSON.parse(await readFile(new URL('../src/data/i18n/cookie-consent.json', import.meta.url), 'utf8'));
  const legal = JSON.parse(await readFile(new URL('../src/data/legal.json', import.meta.url), 'utf8'));
  const required = ['title', 'intro', 'privacy', 'and', 'cookies', 'accept', 'reject', 'save'];
  for (const locale of siteLocales) {
    const copy = translations[htmlLanguage(locale)];
    assert.ok(required.every(key => typeof copy[key] === 'string' && copy[key].trim()), locale);
    assert.ok(['analytics', 'marketing'].every(key => copy[key].length === 2 && copy[key].every(Boolean)), locale);
    assert.ok(legal['privacy-policy'][locale] && legal['cookie-policy'][locale], locale);
  }
});

test('analytics withdrawal expires only the GA4 and Zaraz Monitoring cookies for a same-origin POST', async () => {
  const { onRequestPost } = await import('../functions/api/privacy/clear-analytics.js');
  const route = 'https://navi.training/api/privacy/clear-analytics';
  const withdraw = origin => onRequestPost({
    request: new Request(route, { method: 'POST', headers: { Origin: origin } }),
  });

  const rejected = withdraw('https://example.com');
  assert.equal(rejected.status, 403);
  assert.deepEqual(rejected.headers.getSetCookie(), []);

  const result = withdraw('https://navi.training');
  assert.equal(result.status, 204);
  assert.equal(result.headers.get('Cache-Control'), 'no-store');
  const names = [
    'cfz_google-analytics_v4', 'cfzs_google-analytics_v4',
    'cfz_zaraz-analytics', 'cfzs_zaraz-analytics',
  ];
  const expired = names.flatMap(name => {
    const expiry = `${name}=; Max-Age=0; Path=/; Secure; HttpOnly; SameSite=Lax`;
    return [expiry, `${expiry}; Domain=navi.training`];
  });
  assert.deepEqual(result.headers.getSetCookie(), expired);
  const routes = JSON.parse(await readFile(new URL('../public/_routes.json', import.meta.url), 'utf8'));
  assert.ok(routes.include.includes(new URL(route).pathname));
});
