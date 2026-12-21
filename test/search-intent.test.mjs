import test from 'node:test';
import assert from 'node:assert/strict';
import { searchIntent } from '../src/lib/search-intent.mjs';
import entries from '../src/data/search-intents.json' with { type: 'json' };

test('Search pilot stays local to the selected language and exact published path', () => {
  for (const path of ['/en/encyclopedia/', '/en/encyclopedia/life-jacket/extra/', '/ru/encyclopedia/transom/', '/en/sailing-regions/basins/adriatic-sea/italy/', '/en/school/', 'constructor']) {
    assert.equal(searchIntent(path), undefined);
  }
  assert.match(searchIntent('/en/sailing-regions/clyde-firth/portavadie-marina/').title, /Loch Fyne/);
  assert.match(searchIntent('/en/encyclopedia/nautical-chart/').question, /depths and symbols/);
});

test('Intent copy has distinct titles and answers, with a matching question for each term', () => {
  const titles = new Set(), descriptions = new Set();
  for (const [path, entry] of Object.entries(entries)) {
    assert.match(path, /^\/(en|ru|ua|de|fr)\/(encyclopedia|sailing-regions|blog)\/[a-z0-9/-]+\/$/);
    assert.ok(entry.title.trim() && !titles.has(entry.title), path);
    assert.ok(entry.description.trim() && !descriptions.has(entry.description), path);
    assert.equal(Boolean(entry.question?.endsWith('?')), path.includes('/encyclopedia/'), path);
    titles.add(entry.title);
    descriptions.add(entry.description);
  }
});

import {readFileSync} from 'node:fs';

test('Editorial examples link to an actual same-language page, with canonical and visible intent',()=>{
  for (const [path, entry] of Object.entries(entries)) {
    if (!entry.example && !path.includes('/barcelona-costa-dorada/barcelona/')) continue;
    const html = readFileSync('dist'+path+'index.html','utf8');
    assert.equal(html.match(/<h1\b/g)?.length,1,path);
    assert.ok(html.includes('href="https://navi.training'+path+'"'),path);
    const decoded=html.replaceAll('&#39;',"'").replaceAll('&amp;','&').replaceAll('&#x27;',"'");
    assert.ok(decoded.includes('<title>'+entry.title+'</title>'),path);
    assert.ok(decoded.includes('content="'+entry.description+'"'),path);
    if (!entry.example) continue;
    const {href,label}=entry.example;
    assert.ok(label.trim() && href!==path && href.startsWith('/'+path.split('/')[1]+'/'),path);
    assert.match(href,/^\/[a-z0-9/-]+\/$/);
    const target=readFileSync('dist'+href+'index.html','utf8');
    assert.ok(target.includes('href="https://navi.training'+href+'"'),href);
    assert.doesNotMatch(target,/<meta name="robots" content="[^"]*noindex/i,href);
    assert.equal(html.match(/<p data-intent-example\b/g)?.length,1,path);
    assert.ok(decoded.includes('>'+label+'</a>'),path);
  }
});
