import { registered } from '../scripts/media-index.mjs';
import { readSections } from '../scripts/section-sitemaps.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { atlasHarbourBatches } from '../src/data/geography/atlas-harbour-batches.mjs';
import { regionalPlacePath, worldSailingPath } from '../src/lib/world-sailing-paths.mjs';

const origin = 'https://navi.training';
const locales = { ru: 'ru', ua: 'uk', en: 'en' };
const dist = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path.replace(/^\//, ''), dist), 'utf8');
const readPage = path => read(path + 'index.html');

test('new harbour pages link back to their regions and carry localized search and photo metadata', () => {
  const sitemap = readSections();
  const coverIndex = JSON.parse(readFileSync(new URL('../src/data/geography/world-guide-photos.json', import.meta.url)));
  const mapPoints = Object.fromEntries(Object.keys(locales).map(locale => [locale, JSON.parse(read(`map-data/${locale}.json`))]));
  const ids = new Set();

  for (const [region, batch] of Object.entries(atlasHarbourBatches)) {
    const parentPages = Object.fromEntries(Object.keys(locales).map(locale => [locale, readPage(worldSailingPath(locale, region))]));
    const titles = {};
    const descriptions = {};
    for (const [id, port] of Object.entries(batch.ports)) {
      assert.ok(!ids.has(id), `Duplicate harbour identity ${id}`);
      ids.add(id);
      const photo = coverIndex[port.cover];
      assert.ok(photo.alt.every(Boolean) && photo.credit.creator && photo.credit.licenceUrl, id);
      assert.ok(photo.widths.includes(960) && photo.widths.at(-1) >= 1200, id);
      for (const width of photo.widths) {
        for (const type of ['webp', 'avif']) {
          assert.ok(registered(`/media/heroes/${photo.base}-${width}.${type}`), id);
        }
      }
      for (const locale of Object.keys(locales)) {
        const path = regionalPlacePath(locale, region, id);
        const html = readPage(path);
        const overview = html.match(/<section id="location-overview"[\s\S]*?<\/section>/)?.[0] ?? '';
        assert.ok((overview.match(/<p(?:\s|>)/g) ?? []).length >= 2, path);
        assert.ok(html.indexOf('id="location-overview"') < html.indexOf('id="place-map"'), path);
        assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
        assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path);
        for (const [otherLocale, language] of Object.entries(locales)) {
          assert.ok(html.includes(`hreflang="${language}" href="${origin}${regionalPlacePath(otherLocale, region, id)}"`), path);
        }
        const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
        const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
        assert.ok(title && description, path);
        (titles[locale] ??= new Set()).add(title);
        (descriptions[locale] ??= new Set()).add(description);
        assert.ok(html.includes('BreadcrumbList') && html.includes('primaryImageOfPage'), path);
        assert.ok(html.includes(photo.base + '-960.webp'), path);
        const editorialPhoto = html.match(new RegExp(`<figure[^>]+data-geography-photo="${port.cover}"[^>]*>[\\s\\S]*?</figure>`))?.[0] ?? '';
        assert.match(editorialPhoto, /<img[^>]+loading="lazy"/, path);
        assert.match(editorialPhoto, /<figcaption\b[^>]*>[^<]+<\/figcaption>/, path);
        assert.match(html, /aria-pressed="true" data-map-view="map"/, path);
        assert.match(html, /aria-pressed="false" data-map-view="satellite"/, path);
        assert.ok(html.includes(`href="${worldSailingPath(locale, region)}"`), path);
        if (port.kind === 'sight') {
          assert.match(html, /"@type":"TouristAttraction"/, path);
          assert.match(html, /data-map-kind="sight"/, path);
          assert.doesNotMatch(html, /data-marina-contact=/, path);
          assert.ok(mapPoints[locale].some(point => point.href === path && point.kind === 'sight'), path);
        }
        if (port.referenceOnly) {
          assert.match(html, /id="visit"/, path);
          assert.doesNotMatch(html, /data-marina-contact=|data-marina-profile=/, path);
        }
        if (batch.waterLevel && port.kind !== 'sight') {
          assert.match(html, /id="water-levels"/, path);
          assert.doesNotMatch(html, /id="marine-tides"/, path);
        }
        const berthing = port.planning?.berthing;
        if (port.kind !== 'sight' && berthing?.length && berthing.every(form => ['buoy', 'anchorage'].includes(form))) {
          const marker = berthing.includes('buoy') ? 'buoy' : 'anchorage';
          assert.ok(mapPoints[locale].some(point => point.href === path && point.kind === marker), path);
          assert.match(html, new RegExp(`data-map-kind="${marker}"`), path);
          assert.match(parentPages[locale], new RegExp(`href="${path}"[^>]+data-map-kind="${marker}"`), path);
        }
        assert.ok(parentPages[locale].includes(`href="${path}"`), path);
      }
    }
    for (const locale of Object.keys(locales)) {
      assert.equal(titles[locale].size, Object.keys(batch.ports).length, region);
      assert.equal(descriptions[locale].size, Object.keys(batch.ports).length, region);
    }
  }
});

test('Zeebrugge shows the complete RBSC panel once with the club credit in each language', () => {
  for (const locale of ['ru', 'ua', 'en', 'fr', 'de']) {
    const html = readPage('/' + locale + '/sailing-regions/belgian-coast/zeebrugge/');
    assert.equal((html.match(/<img [^>]*src="\/media\/heroes\/rbsc-zeebrugge-/g) ?? []).length, 1, locale);
    assert.match(html, /<figcaption[^>]*>[^<]+<a [^>]*href="https:\/\/www.rbsc.be\/nl\/Marinazbg"[^>]*>Royal Belgian Sailing Club \(RBSC\)<\/a>/);
    assert.doesNotMatch(html, /Zeebrugge_Jachthaven_R01|belgium-zeebrugge-marina/);
  }
});
