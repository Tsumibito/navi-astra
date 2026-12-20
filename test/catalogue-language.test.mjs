import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'parse5';
import { geographyAlternates } from '../src/lib/localized-geography.mjs';

const build = new URL('../dist/', import.meta.url);
const cyrillic = /\p{Script=Cyrillic}/u;
const html = path => readFileSync(new URL(path.slice(1) + 'index.html', build), 'utf8');
const attr = (node, name) => node.attrs?.find(attribute => attribute.name === name)?.value;
const content = node => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(content).join('');
function* nodes(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* nodes(child);
}

test('Mallorca and Biscay use the local port name in rendered Latin-script guides and map indexes', () => {
  for (const locale of ['en', 'fr', 'de']) {
    for (const place of ['porto-cristo', 'cala-bona', 'port-d-andratx', 'arcachon-marina']) {
      const area = place === 'arcachon-marina' ? 'biscay-france-marinas' : 'mallorca';
      const route = `/${locale}/sailing-regions/${area}/${place}/`;
      const document = [...nodes(parse(html(route)))];
      const main = document.find(node => node.tagName === 'main');
      for (const candidate of nodes(main)) {
        const id = attr(candidate, 'id');
        if (attr(candidate, 'data-map-title') !== undefined || ['marine-weather-title', 'marine-tides-title'].includes(id)) {
          assert.doesNotMatch(content(candidate), cyrillic, route);
        }
      }
      const payload = JSON.parse(readFileSync(new URL(`map-data/${locale}.json`, build), 'utf8'));
      assert.ok(payload.some(point => point.href === route));
      assert.ok(payload.every(point => !cyrillic.test(point.title)), locale);
    }
  }
});

test('Port du Plomb keeps its basin marker and identifies its forecast and nearby tide station in all five languages', () => {
  const en = '/en/sailing-regions/la-rochelle-charente-islands/port-du-plomb/';
  const versions = { en, ru: en.replace('/en/', '/ru/'), ua: en.replace('/en/', '/ua/'), ...geographyAlternates(en) };
  assert.equal(Object.keys(versions).length, 5);
  for (const [locale, path] of Object.entries(versions)) {
    const markup = html(path);
    const document = [...nodes(parse(markup))];
    for (const id of ['marine-weather', 'marine-tides']) {
      const section = document.find(node => attr(node, 'id') === id);
      assert.equal(attr(section, 'aria-labelledby'), `${id}-title`);
      const heading = document.find(node => attr(node, 'id') === `${id}-title`);
      assert.match(content(heading), /Plomb|Плом|Плон/, locale);
    }
    assert.match(markup, /La Rochelle-la-Pallice/i, locale);
    assert.ok(document.some(node => attr(node, 'data-copy-gps') === '46.20182, -1.20065'), locale);
  }
  assert.match(html(versions.ru), /Приливы и отливы у Порт-дю-Плома/);
});

test('contextual sailing links lead to the intended guide in the reader’s language', () => {
  const cases = [
    ['mallorca/colonia-sant-jordi', 'mallorca/cabrera', /Кабрера|Cabrera/u],
    ['norway-south/bergen', 'bergen-coast/bergen-vaagen-leisure-harbour', /Вогена|Vågen/u],
    ['countries/italy', 'calabria-coast/tropea', /Тіррен|Тиррен|[Tt]yrrh[ée]n/u],
    ['basins/western-caribbean/panama', 'countries/panama', /канал|canal|Kanals/u],
  ];
  for (const [source, target, label] of cases) {
    for (const locale of ['ru', 'ua', 'en', 'fr', 'de']) {
      const prefix = `/${locale}/sailing-regions/`;
      const sourcePath = `${prefix}${source}/`;
      const destinationPath = `${prefix}${target}/`;
      const main = [...nodes(parse(html(sourcePath)))].find(node => node.tagName === 'main');
      const lists = [...nodes(main)].filter(node =>
        node.tagName === 'ul' && attr(node, 'class') === 'harbour-connections',
      );
      const links = lists.flatMap(list => [...nodes(list)]).filter(node =>
        node.tagName === 'a' && attr(node, 'href') === destinationPath,
      );
      assert.equal(links.length, 1, sourcePath);
      const text = content(links[0]);
      assert.match(text, label, sourcePath);
      if (['en', 'fr', 'de'].includes(locale)) assert.doesNotMatch(text, cyrillic, sourcePath);
      const canonical = [...nodes(parse(html(destinationPath)))].find(node =>
        node.tagName === 'link' && attr(node, 'rel') === 'canonical',
      );
      assert.equal(attr(canonical, 'href'), `https://navi.training${destinationPath}`);
    }
  }
});

test('Point pages copy signed latitude first, use local labels and only show marine charts on water pages',()=>{
  for (const [locale,place,expected,copy,layer] of [
    ['ru','barcelona-costa-dorada/barcelona','41.38700, 2.20020','Скопировать GPS','data-eu'],
    ['ua','la-rochelle-charente-islands/port-du-plomb','46.20182, -1.20065','Скопіювати GPS','data-eu'],
    ['en','locations/boston-waterboat-marina','42.36079, -71.04842','Copy GPS','data-enc'],
    ['fr','locations/eden-island-marina','-4.64148, 55.47632','Copier les coordonnées','world'],
    ['de','locations/barcelonael-prat-airport-bcn',null,'GPS kopieren',null],
  ]) {
    const doc=[...nodes(parse(html('/'+locale+'/sailing-regions/'+place+'/')))];
    const buttons=doc.filter(node=>attr(node,'data-place-gps'));
    assert.equal(buttons.length,layer?3:2,place);
    const value=expected || attr(buttons[0],'data-place-gps');
    for (const button of buttons){
      assert.equal(attr(button,'data-place-gps'),value);
      assert.equal(attr(button,'title'),copy);
    }
    assert.ok(doc.some(node=>attr(node,'href')==='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(value)));
    const charts=doc.filter(node=>attr(node,'data-chart-lat'));
    assert.equal(charts.length,layer?1:0);
    if(layer){
      assert.equal(charts[0].nodeName,'section');
      assert.equal(attr(charts[0],'open'),undefined);
      for(const field of ['data-enc','data-eu']) assert.equal(attr(charts[0],field),layer===field?'yes':'no');
    }
  }
  assert.doesNotMatch(html('/ru/sailing-regions/countries/maldives/'),/data-place-gps=/);
});
