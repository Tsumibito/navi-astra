import { readSections } from '../scripts/section-sitemaps.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { renderLexical } from '../src/lib/render-lexical.mjs';
import coastGroups from '../src/data/geography/coast-stops.json' with { type: 'json' };
import { iberianPlaceIds } from '../src/lib/iberian-sailing-paths.mjs';
import { sailingBasins } from '../src/data/geography/sailing-basins.mjs';
import { sailingDestinations } from '../src/data/geography/sailing-destinations.mjs';
import { atlasHarbourBatches } from '../src/data/geography/atlas-harbour-batches.mjs';
import { amalfiCilentoPlaceIds, elbaWeekPath, charenteGuideId, charentePlaceIds, charentePlacePath, laRochelleStopIds, laRochelleStopPath, naplesPlaceIds, naplesPlacePath, regionalPlaceIds, regionalPlacePath, rivieraPlacePath, sailingBasinPath, sailingCoastPath, sailingCountryIds, sailingCountryPath, sicilyPlaceIds, worldGuideIds, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';

const read = path => readFileSync(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');
const origin = 'https://navi.training';
const sitemap = readSections();
const languages = { ru: 'ru', ua: 'uk', en: 'en' };

test('geography and encyclopedia pages end with three distinct local blog recommendations', () => {
  for (const locale of Object.keys(languages)) {
    for (const path of [worldSailingPath(locale), worldSailingPath(locale, 'southern-corsica'), sailingBasinPath(locale, 'biscay'),
      sailingCoastPath(locale, 'biscay', 'france'), sailingCountryPath(locale, 'france'), charentePlacePath(locale, 'la-rochelle'),
      laRochelleStopPath(locale, 'les-minimes'), `/${locale}/greece-sailing/`, `/${locale}/greece-sailing/north-ionian/`,
      `/${locale}/yacht-charter/greece/athens/alimos-marina/`, `/${locale}/yacht-charter/greece/saronic-gulf/`,
      `/${locale}/encyclopedia/`, `/${locale}/encyclopedia/${{ ru: 'yakor', ua: 'yakir', en: 'anchor' }[locale]}/`]) {
      const html = read(path);
      const block = html.match(/<section class="navi-rp"[\s\S]*?<\/section>/)?.[0] ?? '';
      const links = [...block.matchAll(/class="navi-rp__article-link" href="([^"]+)"/g)].map(([, href]) => href);
      assert.equal(new Set(links).size, 3, path);
      assert.ok(links.every(href => href.startsWith(`/${locale}/blog/`) && read(href).includes('rel="canonical"')), path);
    }
  }
});

test('all country guides use the trip planning section, including the dedicated Greek catalog', () => {
  for (const locale of Object.keys(languages)) {
    const paths = [`/${locale}/greece-sailing/`, ...sailingCountryIds.map(id => sailingCountryPath(locale, id))];
    for (const path of paths) {
      const html = read(path);
      assert.match(html, /href="#sailing-area"/, path);
      assert.match(html, /class="geo-chapter country-sailing-plan[^"]*" id="sailing-area"/, path);
      assert.match(html, /id="choosing"/, path);
    }
  }
});

test('country guides show one local forecast and only supported tide information', () => {
  for (const locale of ['ru', 'ua', 'en', 'fr', 'de']) {
    for (const country of sailingCountryIds) {
      const path = sailingCountryPath(locale, country);
      if (!sitemap.includes(`<loc>${origin}${path}</loc>`)) continue;
      const html = read(path);
      assert.equal((html.match(/data-geography-weather(?:=|\s)/g) ?? []).length, 1, path);
    }
    const curacao = read(sailingCountryPath(locale, 'curacao'));
    assert.match(curacao, /data-tide-station[^>]*>[^<]*Willemstad/, locale);
    assert.ok(curacao.indexOf('id="sailing-area"') > curacao.indexOf('id="marine-weather"'), locale);
    assert.ok(curacao.indexOf('id="marine-tides"') > curacao.indexOf('id="sailing-area"'), locale);
    assert.doesNotMatch(read(sailingCountryPath(locale, 'aruba')), /data-tide-station/, locale);
    assert.match(read(sailingCountryPath(locale, 'barbados')), /data-tide-station[^>]*>[^<]*Bridgetown/, locale);
  }
  assert.match(read(sailingCountryPath('fr', 'curacao')), /Traversée exposée vers Klein Curaçao/);
  assert.match(read(sailingCountryPath('de', 'curacao')), /Offene Überfahrt nach Klein Curaçao/);
});

test('marina profiles show accessible verified facilities and keep evidence private', () => {
  for (const [locale, water] of Object.entries({ ru: 'Вода', ua: 'Вода', en: 'Water' })) {
    const minimes = read(laRochelleStopPath(locale, 'les-minimes'));
    assert.match(minimes, new RegExp(`data-marina-service="water"[^>]*>\\s*<i[^>]*aria-hidden="true"[^>]*></i>\\s*<span[^>]*>${water}</span>`));
    assert.doesNotMatch(minimes, /North Biscay: Ouessant to La Gironde/);
    const pozzuoli = read(naplesPlacePath(locale, 'pozzuoli'));
    assert.ok(pozzuoli.includes(`href="${naplesPlacePath(locale, 'procida')}"`));
    assert.match(pozzuoli, /atlas-card__detail[^>]*>[^<]+≈ 7 /);
  }
  assert.doesNotMatch(read('/en/sailing-regions/amalfi-cilento/praiano/'), /data-marina-service=/);
});

test('every public marina contact has a planning profile in each language', () => {
  const paths = [...sitemap.matchAll(/<loc>https:\/\/navi\.training(\/[^<]+)<\/loc>/g)].map(([, path]) => path);
  const listings = new Map(['ru', 'ua', 'en', 'fr', 'de'].map(locale => [locale, new Set()]));
  for (const path of paths.filter(path => /\/(?:sailing-regions|greece-sailing|yacht-charter\/greece)\//.test(path))) {
    const html = read(path);
    const contacts = [...html.matchAll(/data-marina-contact="([^"]+)"/g)].map(([, id]) => id);
    const profiles = [...html.matchAll(/data-marina-profile="([^"]+)"/g)].map(([, id]) => id);
    assert.deepEqual(profiles, contacts, path);
    const blocks = html.split(/data-marina-contact="[^"]+"/).slice(1);
    for (const [index, block] of blocks.entries()) {
      assert.match(block, /data-marina-(?:berth|service)=/, `${path} · ${contacts[index]}`);
    }
    for (const id of profiles) listings.get(path.split('/')[1]).add(id);
  }
  assert.ok(listings.get('ru').size >= 186);
  assert.deepEqual(listings.get('ua'), listings.get('ru'));
  assert.deepEqual(listings.get('en'), listings.get('ru'));
  assert.deepEqual(listings.get('fr'), listings.get('en'));
  assert.deepEqual(listings.get('de'), listings.get('en'));
});

test('Sicily links twenty localized port and landing guides with photographs and planning profiles', () => {
  assert.equal(new Set(sicilyPlaceIds).size, 20);
  for (const locale of Object.keys(languages)) {
    const region = worldSailingPath(locale, 'sicily');
    const page = read(region);
    assert.ok(read(sailingCountryPath(locale, 'italy')).includes(`href="${region}"`));
    const markers = JSON.parse(readFileSync(new URL(`../dist/map-data/${locale}.json`, import.meta.url), 'utf8'));
    for (const id of sicilyPlaceIds) {
      const path = regionalPlacePath(locale, 'sicily', id);
      const html = read(path);
      assert.ok(markers.some(marker => marker.href === path && marker.lat > 36 && marker.lat < 39), path);
      assert.ok(page.includes(`href="${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.match(html, /\/media\/heroes\/sicily-[^" ]+\.avif/, path);
      assert.ok(html.includes(`data-marina-profile="${id}"`), path);
      assert.match(html, /application\/ld\+json/, path);
    }
    const landing = read(regionalPlacePath(locale, 'sicily', 'stromboli'));
    assert.match(landing, /data-marina-berth="landing"/);
    assert.doesNotMatch(landing, /data-marina-service=/);
  }
});

test('world sailing guides are indexable with reciprocal translations and a linked map', () => {
  for (const locale of Object.keys(languages)) {
    const directory = worldSailingPath(locale);
    const catalog = read(directory);
    assert.ok(read(`/${locale}/charter/`).includes(`href="${directory}"`), directory);
    for (const id of worldGuideIds) {
      const path = worldSailingPath(locale, id);
      const html = read(path);
      assert.ok(catalog.includes(`href="${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(html.includes('content="index, follow"'), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(html.includes('application/ld+json') && html.includes('BreadcrumbList'), path);
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${worldSailingPath(otherLocale,id)}"`), path);
      }
      for (const [, marker] of html.matchAll(/href="#([^"]+)" data-map-lon=/g)) {
        assert.ok(html.includes(`id="${marker}"`), path + marker);
      }
      assert.ok(html.includes('data-map-lon') && html.includes('id="charter-requirements"'), path);
    }
  }
});

test('country catalogues link their guides, which link back with the country as breadcrumb', () => {
  const destinations = {
    italy: ['northern-sardinia', 'gulf-of-naples'],
    france: ['southern-corsica', 'la-rochelle-charente-islands'],
  };
  for (const locale of Object.keys(languages)) {
    const atlas = read(worldSailingPath(locale));
    const guideBasins = {
      'northern-sardinia': 'tyrrhenian-sea',
      'gulf-of-naples': 'tyrrhenian-sea',
      'southern-corsica': 'tyrrhenian-sea',
      'la-rochelle-charente-islands': 'biscay',
    };
    for (const [country, guides] of Object.entries(destinations)) {
      const path = sailingCountryPath(locale, country);
      const html = read(path);
      assert.ok(atlas.includes(`href="${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(html.includes('content="index, follow"'), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.match(html, /"@type":"CollectionPage"/);
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${sailingCountryPath(otherLocale, country)}"`), path);
      }
      for (const id of guides) {
        const guidePath = worldSailingPath(locale, id);
        assert.ok(html.includes(`href="${guidePath}"`), guidePath);
        assert.ok(read(guidePath).includes(`"item":"${origin}${sailingCoastPath(locale, guideBasins[id], country)}"`), guidePath);
      }
    }
  }
});

test('legacy links in exported Markdown render as stable URLs', () => {
  const links = [
    ['/en/blog/a-day-on-the-boat-a-detailed-guide-for-beginners/', '/en/blog/den-na-yahte-podrobnyy-gayd-dlya-novichkov/'],
    ['/en/blog/popular-types-of-mooring-for-safe-docking-sailing-yachts/', '/en/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
    ['/ua/blog/popular-vidy-shvartovok-dlya-bezopasnoyi-stoyanky-parusnyh-yaht/', '/ua/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
    ['/ru/blog/vidy-parusnyh-yaht-raznovidnosti-i-otlichiya/', '/ru/blog/vidy-parusnyh-yaht---raznovidnosti-i-otlichiya/'],
    ['/ru/tags/obuchenie-yahtingu/', '/ru/tags/sailing-training/'],
    ['/ru/tags/parusnye-yahty/', '/ru/tags/sailing-yachts/'],
    ['/ru/tags/yahting-dlya-nachinayushih/', '/ru/tags/yachting-for-beginners/'],
  ];
  for (const [alias, path] of links) {
    const html = `<p><a href="${alias}">Read the guide</a></p>`;
    const content = { format: 'markdown', html, filtered: html };
    assert.equal(renderLexical(content, { knownRoutes: new Set([path]) }), html.replace(alias, path));
  }
});

test('the atlas has a connected hierarchy and routable countries in all three languages', () => {
  const territories = Object.entries(sailingDestinations);
  assert.equal(sailingBasins['adriatic-sea'].parent, 'mediterranean');
  assert.equal(sailingBasins['french-riviera'].parent, 'western-mediterranean');
  assert.equal(sailingBasins.biscay.parent, 'european-atlantic');
  assert.equal(sailingBasins['european-atlantic'].parent, 'atlantic-ocean');
  assert.equal(sailingBasins.caribbean.parent, 'atlantic-ocean');

  for (const [id, basin] of Object.entries(sailingBasins)) {
    const seen = new Set([id]);
    for (let parent = basin.parent; parent; parent = sailingBasins[parent].parent) {
      assert.ok(sailingBasins[parent] && !seen.has(parent), `${id} → ${parent}`);
      seen.add(parent);
    }
    const children = Object.entries(sailingBasins).filter(([, child]) => child.parent === id);
    const members = territories.filter(([, [, basins]]) => basins.includes(id));
    assert.ok(children.length || members.length, id);
    assert.ok(basin.cover, `Missing photo for ${id}`);
    for (const locale of Object.keys(languages)) {
      const path = sailingBasinPath(locale, id);
      const html = read(path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(html.includes('data-map-lon') && html.includes('BreadcrumbList'), path);
      assert.ok(html.includes('fetchpriority="high"') && html.includes('og:image:alt'), path);
      if (basin.parent) {
        const parentPath = sailingBasinPath(locale, basin.parent);
        assert.ok(read(parentPath).includes(`href="${path}"`), path);
        assert.ok(html.includes(`"item":"${origin}${parentPath}"`), path);
      } else {
        assert.ok(read(worldSailingPath(locale)).includes(`href="${path}"`), path);
      }
      for (const [member, [, basins]] of members) {
        const country = sailingCountryPath(locale, member);
        const destination = basins.length > 1 ? sailingCoastPath(locale, id, member) : country;
        assert.ok(html.includes(`href="${destination}"`), `${path} → ${destination}`);
        assert.ok(read(destination).includes(`href="${path}"`), `${destination} → ${path}`);
        if (basins.length > 1) {
          const coast = read(destination);
          const atlasContent = html.match(/<main[\s\S]*?<\/main>/)?.[0];
          const coastContent = coast.match(/<main[\s\S]*?<\/main>/)?.[0];
          assert.ok(atlasContent && !atlasContent.includes(`href="${country}"`), `${path} content should lead to the coast`);
          const coastNavigation = coastContent?.replace(/<ul class="harbour-connections"[^>]*>[\s\S]*?<\/ul>/g, '');
          assert.ok(coastNavigation && !coastNavigation.includes(`href="${country}"`), `${destination} navigation should remain in the basin`);
          assert.ok(read(country).includes(`href="${destination}"`), `${country} → ${destination}`);
          assert.ok(sitemap.includes(`<loc>${origin}${destination}</loc>`), destination);
          assert.ok((coast.match(/data-map-lon=/g) ?? []).length > 1, destination);
          for (const [otherLocale, language] of Object.entries(languages)) {
            assert.ok(coast.includes(`hreflang="${language}" href="${origin}${sailingCoastPath(otherLocale, id, member)}"`), destination);
          }
        }
      }
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${sailingBasinPath(otherLocale, id)}"`), path);
      }
    }
  }

  for (const [id, [, basins]] of territories) {
    assert.ok(basins.every(basin => sailingBasins[basin]), id);
    for (const locale of Object.keys(languages)) {
      const path = sailingCountryPath(locale, id);
      const html = read(path);
      assert.ok(read(worldSailingPath(locale)).includes(`href="${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${sailingCountryPath(otherLocale, id)}"`), path);
      }
    }
  }
});

test('Charente sailing map and cards open local guides with reciprocal language links', () => {
  for (const locale of Object.keys(languages)) {
    const parent = worldSailingPath(locale, charenteGuideId);
    const directory = read(parent);
    const coast = read(sailingCoastPath(locale, 'biscay', 'france'));
    assert.ok(coast.includes(`href="${parent}"`), parent);
    for (const place of charentePlaceIds) {
      const path = charentePlacePath(locale, place);
      const html = read(path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(directory.includes(`href="${path}" data-map-lon=`), path);
      assert.ok(directory.includes(`class="geo-link" href="${path}"`), path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(html.includes(`"item":"${origin}${parent}"`), path);
      assert.match(html, /"@type":"GeoCoordinates"/);
      for (const section of ['place-map', 'sailing', 'ashore', 'food', 'charter']) assert.ok(html.includes(`id="${section}"`), path);
      for (const [otherLocale, language] of Object.entries(languages)) {
        const translation = charentePlacePath(otherLocale, place);
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${translation}"`), path);
      }
    }
    const spanishCoast = read(sailingCoastPath(locale, 'biscay', 'spain'));
    const mainCoastMap = coast.split('</sailing-interactive-map>')[0];
    assert.equal((mainCoastMap.match(/data-map-lon=/g) || []).length, 11);
    assert.equal((mainCoastMap.match(/data-map-kind="airport"/g) || []).length, 3);
    const [overview, stops] = spanishCoast.split('id="coast-stops"');
    assert.equal((overview.match(/data-map-lon=/g) || []).length, 10);
    assert.equal((stops.match(/data-map-lon=/g) || []).length,
      coastGroups.filter(g => g.country === 'spain' && g.basin === 'biscay').flatMap(g => g.places).length);
    for (const html of [coast, spanishCoast]) {
      for (const [, marker] of html.matchAll(/href="#([^"]+)" data-map-lon=/g)) {
        assert.ok(html.includes(`id="${marker}"`), marker);
      }
    }
  }
});

test('Charente place maps offer close-ups and the food sections use credited photographs', () => {
  const marina = JSON.parse(readFileSync(new URL('../dist/media/maps/les-minimes.geojson', import.meta.url), 'utf8'));
  assert.equal(marina.features.filter(feature => feature.geometry.type === 'Point').length, 4);
  assert.ok(marina.features.some(feature => feature.geometry.type === 'LineString'));
  for (const locale of Object.keys(languages)) {
    const city = read(charentePlacePath(locale, 'la-rochelle'));
    assert.match(city, /href="[^"]+\/les-minimes\/"[^>]+data-map-plan-url="https:\/\/www\.portlarochelle\.com\/le-plan-des-bassins\//);
    assert.ok(city.includes('id="marina-les-minimes"'));
    assert.ok(city.includes('data-map-detail-layer="/media/maps/les-minimes.geojson"'));
    for (const place of charentePlaceIds) {
      const html = read(charentePlacePath(locale, place));
      assert.ok(html.includes('data-focus-places'), place);
      for (const [, marker] of html.matchAll(/href="#([^"]+)" data-map-lon=/g)) {
        assert.ok(html.includes(`id="${marker}"`), marker);
      }
      const food = html.slice(html.indexOf('id="food"'), html.indexOf('id="charter"'));
      assert.equal((food.match(/data-geography-photo=/g) ?? []).length, 2, place);
      assert.equal((food.match(/loading="lazy"/g) ?? []).length, 2, place);
      assert.equal((food.match(/rel="license noopener nofollow"/g) ?? []).length, 2, place);
    }
  }
});

test('La Rochelle marina and market are linked local stops with translated routes', () => {
  for (const locale of Object.keys(languages)) {
    const city = charentePlacePath(locale, 'la-rochelle');
    const cityHtml = read(city);
    for (const stop of laRochelleStopIds) {
      const path = laRochelleStopPath(locale, stop);
      const html = read(path);
      assert.ok(cityHtml.includes(`href="${path}" data-map-lon=`), path);
      assert.ok((cityHtml.match(/<a\b[^>]*class="atlas-card"[^>]*>/g) ?? []).some(link => link.includes(`href="${path}"`)), path);
      assert.ok(html.includes(`"item":"${origin}${city}"`), path);
      assert.ok(html.includes(`href="${city}#marina-vieux-port"`), path);
      const other = laRochelleStopIds.find(id => id !== stop);
      assert.ok(html.includes(`href="${laRochelleStopPath(locale, other)}"`), path);
      assert.equal((html.match(/data-map-detail-label="[^"]+"/g) ?? []).length, 3, path);
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      for (const [otherLocale, language] of Object.entries(languages)) {
        const translation = laRochelleStopPath(otherLocale, stop);
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${translation}"`), path);
      }
    }
    const marina = read(laRochelleStopPath(locale, 'les-minimes'));
    assert.match(marina, /50 avenue du Lazaret/);
    assert.match(marina, /15 rue de la Brigantine/);
    assert.match(marina, /Grassi Bateaux/);
    assert.match(marina, /rue Sénac de Meilhan/);
    assert.match(marina, /id="marine-tides"/);
    assert.match(marina, /la-rochelle-minimes-basins-960\.avif/);
    assert.match(marina, /data-geography-photo="la-rochelle-minimes-office"/);
    assert.match(marina, /data-geography-photo="la-rochelle-minimes-beach"/);
    assert.match(marina, /Ponton Avitaillement/);
    assert.match(marina, /Tour de la Chaîne/);
    const market = read(laRochelleStopPath(locale, 'marche-central'));
    assert.match(market, /"@type":"TouristAttraction"/);
    assert.match(market, /la-rochelle-marche-central-960\.avif/);
  }
});

test('site navigation connects the atlas, country pages and harbour guides', () => {
  for (const locale of Object.keys(languages)) {
    const home = locale === 'ru' ? '/' : `/${locale}/home/`;
    const atlas = worldSailingPath(locale);
    const frenchCoast = sailingCountryPath(locale, 'france');
    for (const route of [home, atlas, `/${locale}/yacht-delivery/`]) {
      const html = read(route);
      const header = html.match(/<header class="site-header"[^>]*>[\s\S]*?<\/header>/)?.[0] ?? '';
      const drawer = html.match(/<aside id="mobileDrawer"[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? '';
      const footer = html.match(/<footer class="navi-evo-footer"[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? '';
      for (const menu of [header, drawer]) {
        assert.ok(menu.includes(`href="${atlas}"`), route);
        assert.ok(menu.includes(`href="${frenchCoast}"`), route);
        assert.ok(menu.includes(`href="${atlas}#routes"`), route);
      }
      assert.ok(footer.includes(`href="${atlas}#countries"`), route);
      assert.ok(footer.includes(`href="${laRochelleStopPath(locale, 'les-minimes')}"`), route);
      assert.doesNotMatch(footer, /tags\/sailing-(?:routes|regions)/);
    }
    const homeHtml = read(home);
    assert.ok(homeHtml.includes('id="sailing-destinations"'), home);
    assert.ok(homeHtml.includes(`href="${sailingBasinPath(locale, 'caribbean')}"`), home);
  }
});


test('Regional guides link port pages and show the correct water information', () => {
  for (const locale of Object.keys(languages)) {
    for (const [region, country, water] of [
      ['ijsselmeer', 'netherlands', 'water-levels'],
      ['belgian-coast', 'belgium', 'marine-tides'],
      ['liguria', 'italy', 'marine-tides'],
      ['strait-of-gibraltar', 'gibraltar', 'marine-tides'],
      ...Object.keys(iberianPlaceIds).map(id => [id, id === 'madeira-porto-santo' ? 'portugal' : 'spain', 'marine-tides']),
    ]) {
      const parent = worldSailingPath(locale, region);
      const regionHtml = read(parent);
      assert.ok(read(sailingCountryPath(locale, country)).includes(`href="${parent}"`));
      const available = water === 'water-levels' || /data-tide-station|data-noaa-id/.test(regionHtml);
      assert.equal(regionHtml.includes(`id="${water}"`), available, parent);
      assert.equal(regionHtml.includes(`href="#${water}"`), available, parent);
      const places = regionalPlaceIds[region];
      for (const place of places) {
        const path = regionalPlacePath(locale, region, place);
        const html = read(path);
        assert.ok(regionHtml.includes(`href="${path}" data-map-lon=`), path);
        assert.ok(html.includes(`"item":"${origin}${parent}"`), path);
        assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
        assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
        assert.ok(html.includes('id="marine-weather"'), path);
        if (atlasHarbourBatches[region]?.ports[place]?.kind !== 'sight') {
          const visible = water === 'water-levels' || /data-tide-station|data-noaa-id/.test(html);
          assert.equal(html.includes(`id="${water}"`), visible, path);
          assert.equal(html.includes(`href="#${water}"`), visible, path);
        }
        if (region === 'ijsselmeer') assert.doesNotMatch(html, /id="marine-tides"/);
        for (const [otherLocale, language] of Object.entries(languages)) {
          const translation = regionalPlacePath(otherLocale, region, place);
          assert.ok(html.includes(`hreflang="${language}" href="${origin}${translation}"`), path);
        }
      }
    }
  }
});

test('Ligurian port guides are linked from the Italian coast and across the French border', () => {
  for (const locale of Object.keys(languages)) {
    const ventimiglia = regionalPlacePath(locale, 'liguria', 'ventimiglia');
    const menton = rivieraPlacePath(locale, 'menton');
    const coast = read(sailingCoastPath(locale, 'western-mediterranean', 'italy'));
    assert.ok(coast.includes(`href="${worldSailingPath(locale, 'liguria')}"`), locale);
    assert.ok(coast.includes(`href="${regionalPlacePath(locale, 'liguria', 'genoa')}" data-map-lon=`), locale);
    assert.ok(read(ventimiglia).includes(`href="${menton}"`), locale);
    assert.ok(read(menton).includes(`href="${ventimiglia}"`), locale);
  }
});

test('Palma and the Gibraltar Strait can be opened directly from the Spanish coast maps', () => {
  for (const locale of Object.keys(languages)) {
    const balearics = read(sailingCoastPath(locale, 'balearic-islands', 'spain'));
    const mainland = read(sailingCoastPath(locale, 'western-mediterranean', 'spain'));
    assert.ok(balearics.includes(`href="${worldSailingPath(locale, 'mallorca')}palma/" data-map-lon=`));
    assert.ok(mainland.includes(`href="${worldSailingPath(locale, 'strait-of-gibraltar')}" data-map-lon=`));
    assert.ok(read(sailingBasinPath(locale, 'european-atlantic')).includes(`href="${worldSailingPath(locale, 'strait-of-gibraltar')}"`));
  }
});

test('Iberian overview maps open published port pages and keep Gibraltar’s south shore in the strait', () => {
  for (const locale of Object.keys(languages)) {
    const canaries = read(sailingCoastPath(locale, 'macaronesia', 'spain'));
    const portugal = read(sailingCoastPath(locale, 'macaronesia', 'portugal'));
    const balearics = read(sailingCoastPath(locale, 'balearic-islands', 'spain'));
    for (const [region, port, coast] of [
      ['central-canaries', 'las-palmas', canaries],
      ['western-canaries', 'la-restinga', canaries],
      ['madeira-porto-santo', 'porto-santo', portugal],
      ['menorca', 'mao', balearics],
      ['ibiza-formentera', 'la-savina', balearics],
    ]) {
      assert.ok(coast.includes(`href="${regionalPlacePath(locale, region, port)}" data-map-lon=`), port);
    }
    const tangier = read(regionalPlacePath(locale, 'strait-of-gibraltar', 'tangier'));
    assert.ok(tangier.includes(`"item":"${origin}${worldSailingPath(locale, 'strait-of-gibraltar')}"`));
    assert.ok(!tangier.includes(`"item":"${origin}${sailingCountryPath(locale, 'gibraltar')}"`));
  }
});

test('Tuscany guides have search metadata, linked map groups and onward paths', () => {
  for (const locale of Object.keys(languages)) {
    const path = worldSailingPath(locale, 'tuscany');
    const region = read(path);
    assert.ok(read(`/${locale}/charter/`).includes(`href="${path}"`));
    assert.ok(read(`/${locale}/tags/sailing-routes/`).includes(`href="${elbaWeekPath(locale)}"`));
    assert.ok(read(sailingCoastPath(locale, 'tyrrhenian-sea', 'italy')).includes(`href="${path}"`));
    assert.ok(read(worldSailingPath(locale, 'liguria')).includes(`href="${path}"`));
    const descriptions = new Set();
    for (const place of regionalPlaceIds.tuscany) {
      const location = regionalPlacePath(locale, 'tuscany', place);
      const html = read(location);
      assert.ok(region.includes(`href="${location}" data-map-lon=`), location);
      assert.ok(html.includes(`href="${origin}${location}"`), location);
      assert.match(html, /"@type":"Place"/);
      assert.match(html, /id="marine-weather"/);
      assert.equal(html.includes('id="marine-tides"'), /data-tide-station|data-noaa-id/.test(html), location);
      descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)?.[1]);
      const entry = sitemap.split('</url>').find(block => block.includes(`<loc>${origin}${location}</loc>`));
      const batchPort = atlasHarbourBatches.tuscany?.ports[place];
      const updated = batchPort?.planning.evidence.checkedAt
        ?? (['porto-santo-stefano', 'giglio-porto', 'porto-ercole'].includes(place) ? '2026-12-10' : '2026-12-09');
      assert.ok(entry?.includes(`<lastmod>${updated}</lastmod>`), location);
      assert.ok(entry.includes(`<image:loc>${origin}/media/heroes/${batchPort?.cover ?? `tuscany-${place}`}-`), location);
    }
    assert.equal(descriptions.has(undefined), false);
    assert.equal(descriptions.size, regionalPlaceIds.tuscany.length);
    assert.ok(read(regionalPlacePath(locale, 'liguria', 'la-spezia')).includes(`href="${regionalPlacePath(locale, 'tuscany', 'viareggio')}"`));
    assert.ok(read(regionalPlacePath(locale, 'tuscany', 'viareggio')).includes(`href="${regionalPlacePath(locale, 'liguria', 'la-spezia')}"`));
  }
});

test('Elba itinerary exposes seven daily stops, links, mileage and its own canonical route in every language', () => {
  for (const locale of Object.keys(languages)) {
    const path = elbaWeekPath(locale);
    const html = read(path);
    for (const key of ['days', 'route-map', 'bases', 'alternatives']) assert.ok(html.includes(`id="${key}"`), key);
    assert.deepEqual([...html.matchAll(/<article id="day-(\d)"/g)].map(([, day]) => +day), [1, 2, 3, 4, 5, 6, 7]);
    assert.match(html, /≈ 89/);
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
    assert.ok(html.includes('"@type":"TouristTrip"') && html.includes('"@type":"BreadcrumbList"'));
    for (const [otherLocale, language] of Object.entries(languages)) {
      assert.ok(html.includes(`hreflang="${language}" href="${origin}${elbaWeekPath(otherLocale)}"`));
    }
    const camp = regionalPlacePath(locale, 'tuscany', 'marina-di-campo');
    assert.ok(html.includes(`href="${camp}" data-map-lon=`));
    assert.ok(read(camp).includes(`href="${path}#day-5"`));
    assert.ok(read(worldSailingPath(locale, 'tuscany')).includes(`href="${path}"`));
    assert.ok(read(`/${locale}/charter/`).includes(`href="${path}"`));
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
  }
});

test('Lazio atlas links the ports, the Italian coast, and the next harbours in Tuscany', () => {
  for (const locale of Object.keys(languages)) {
    const path = worldSailingPath(locale, 'lazio');
    const region = read(path);
    const coast = read(sailingCoastPath(locale, 'tyrrhenian-sea', 'italy'));
    assert.ok(coast.includes(`href="${path}"`));
    assert.ok(read(`/${locale}/charter/`).includes(`href="${path}"`));
    const descriptions = new Set();
    for (const place of regionalPlaceIds.lazio) {
      const location = regionalPlacePath(locale, 'lazio', place);
      const html = read(location);
      assert.ok(region.includes(`href="${location}" data-map-lon=`), location);
      assert.ok(html.includes(`rel="canonical" href="${origin}${location}"`), location);
      assert.match(html, /"@type":"Place"/);
      assert.match(html, /id="marine-weather"/);
      for (const [otherLocale, language] of Object.entries(languages)) {
        assert.ok(html.includes(`hreflang="${language}" href="${origin}${regionalPlacePath(otherLocale,'lazio',place)}"`));
      }
      descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)?.[1]);
      const entry = sitemap.split('</url>').find(block => block.includes(`<loc>${origin}${location}</loc>`));
      const batchPort = atlasHarbourBatches.lazio?.ports[place];
      const updated = batchPort?.planning.evidence.checkedAt ?? '2026-12-10';
      assert.ok(entry?.includes(`<lastmod>${updated}</lastmod>`), location);
      assert.ok(entry.includes(`<image:loc>${origin}/media/heroes/${batchPort?.cover ?? `lazio-${place}`}-`), location);
    }
    assert.equal(descriptions.has(undefined), false);
    assert.equal(descriptions.size, regionalPlaceIds.lazio.length);
    const portoErcole = regionalPlacePath(locale, 'tuscany', 'porto-ercole');
    const riva = regionalPlacePath(locale, 'lazio', 'riva-di-traiano');
    const santoStefano = regionalPlacePath(locale, 'tuscany', 'porto-santo-stefano');
    const giglio = regionalPlacePath(locale, 'tuscany', 'giglio-porto');
    const ostia = regionalPlacePath(locale, 'lazio', 'ostia');
    const romano = regionalPlacePath(locale, 'lazio', 'fiumicino');
    for (const [a, b] of [[portoErcole,riva],[santoStefano,giglio],[ostia,romano]]) {
      assert.ok(read(a).includes(`href="${b}"`), a);
      assert.ok(read(b).includes(`href="${a}"`), b);
    }
  }
});


test('the map catalogue links to localized, published harbours across regions', () => {
  for (const locale of Object.keys(languages)) {
    const path = `/map-data/${locale}.json`;
    const points = JSON.parse(readFileSync(new URL(`../dist${path}`, import.meta.url), 'utf8'));
    assert.equal(new Set(points.map(point => point.href)).size, points.length);
    for (const { title, lon, lat, href } of points) {
      assert.ok(title && Number.isFinite(lon) && Math.abs(lon) <= 180 && Number.isFinite(lat) && Math.abs(lat) < 90, href);
      assert.ok(href.startsWith(`/${locale}/`), href);
      assert.ok(read(href).includes(`rel="canonical" href="${origin}${href}"`), href);
    }
    const formia = regionalPlacePath(locale, 'lazio', 'formia');
    assert.ok(read(formia).includes(`data-nearby-url="${path}?v=2"`));
    for (const href of [regionalPlacePath(locale, 'lazio', 'ponza'), regionalPlacePath(locale, 'lazio', 'ventotene'), ...naplesPlaceIds.map(id => naplesPlacePath(locale, id))]) {
      assert.ok(points.some(point => point.href === href), href);
      assert.ok(sitemap.includes(`<loc>${origin}${href}</loc>`), href);
      assert.match(read(href), /"@type":"Place"/);
    }
  }
});


test('the Campania batch publishes twenty new locations in both parent guides and the map', () => {
  const naples = ['capri', 'napoli-santa-lucia', 'mergellina', 'nisida', 'marina-di-cassano', 'massa-lubrense'];
  assert.equal(amalfiCilentoPlaceIds.length + naples.length, 20);
  for (const locale of Object.keys(languages)) {
    const destinations = {
      'amalfi-cilento': amalfiCilentoPlaceIds,
      'gulf-of-naples': naples,
    };
    const catalogue = JSON.parse(readFileSync(new URL(`../dist/map-data/${locale}.json`, import.meta.url), 'utf8'));
    for (const [region, ids] of Object.entries(destinations)) {
      const parent = read(worldSailingPath(locale, region));
      for (const id of ids) {
        const path = regionalPlacePath(locale, region, id);
        const html = read(path);
        assert.ok(parent.includes(`href="${path}"`), path);
        assert.ok(catalogue.some(point => point.href === path), path);
        assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
        assert.match(html, /"@type":"Place"/);
        assert.match(html, /id="marine-weather"/);
      }
    }
    const capri = naplesPlacePath(locale, 'capri');
    const positano = regionalPlacePath(locale, 'amalfi-cilento', 'positano');
    assert.ok(read(capri).includes(`href="${positano}"`));
    assert.ok(read(positano).includes(`href="${capri}"`));
  }
});
