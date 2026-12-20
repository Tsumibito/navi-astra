import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { passage } from '../src/lib/coastal-passages.mjs';
import { distance } from '../src/lib/coast-guides.mjs';
const read = (path) => readFileSync('dist' + path + 'index.html', 'utf8');
test('published passage lengths are reciprocal, bounded and plausible for the named ports', () => {
  const points = JSON.parse(readFileSync('dist/map-data/en.json')).filter((p) =>
    ['harbour', 'anchorage', 'buoy'].includes(p.kind),
  );
  const key = (p) => p.href.split('/').at(-2);
  const ports = new Map(points.map((p) => [key(p), p]));
  const barcelona = ports.get('barcelona');
  assert.equal(points.filter((p) => passage(key(barcelona), key(p))).length, 12);
  const near = points.filter(
    (p) =>
      passage('barcelona', key(p)) ||
      passage('netsel-marina', key(p)) ||
      ['barcelona', 'netsel-marina', 'bozukkale', 'marmaris-yacht-marina', 'marmaris-harbour'].includes(
        key(p),
      ),
  );
  for (const a of near)
    for (const b of near) {
      const route = passage(key(a), key(b));
      if (!route) continue;
      assert.deepEqual(route, passage(key(b), key(a)));
      assert.ok(route.nm > 0 && route.nm <= 30 && route.nm + 0.1 >= distance(a, b) / 1.852);
    }
});
test('ports are linked across templates without straight line kilometres or empty tides', () => {
  for (const lang of ['ru', 'ua', 'en', 'fr', 'de']) {
    const base = '/' + lang + '/sailing-regions/';
    const bcn = base + 'barcelona-costa-dorada/barcelona/';
    const html = read(bcn);
    const peers = html.match(/<section id="nearby-ports"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    assert.equal((peers.match(/data-passage-nm=/g) ?? []).length, 12, lang);
    assert.ok(peers.includes('marina-port-vell/') && peers.includes('marina-port-forum/'));
    assert.doesNotMatch(html, /data-tide-unavailable|id="marine-tides"|href="#marine-tides"/);
    assert.ok(html.indexOf('id="place-query"') > html.indexOf('id="place-map"'));
    assert.ok(read(base + 'locations/marina-port-vell/').includes('href="' + bcn + '"'));
    const marmaris = read(base + 'locations/marmaris-harbour/');
    const nearby = marmaris.match(/<section id="nearby-ports"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    assert.match(nearby, /netsel-marina/);
    assert.doesNotMatch(nearby, /kaunos|\d\s*(км|km)\b/i);
  }
});
test('nearby links distinguish routes from direct estimates and use local shore guides',()=>{
  const base='/ru/sailing-regions/';
  for(const path of ['locations/boston-waterboat-marina/','locations/eden-island-marina/','barcelona-costa-dorada/barcelona/']){
    const page=read(base+path);
    const list=page.match(/<section id="nearby-ports"[^>]*>(.*?)<\/section>/s)[1];
    const rows=[...list.matchAll(/<li[^>]*>(.*?)<\/li>/gs)];
    assert.ok(rows.length>0);
    for(const [,row] of rows){
      assert.match(row,/data-(passage|direct)-nm=/);
      assert.match(row,row.includes('data-passage-nm')?/по воде/:/по прямой/);
    }
    assert.doesNotMatch(page,/Другие порты района|Boston Waterboat Marina находится в районе Boston/);
    assert.match(page,/data-chart-lat=/);
  }
  assert.match(read(base+'la-rochelle-charente-islands/port-du-plomb/'),/atlas-port-du-plomb-ign/);
});
