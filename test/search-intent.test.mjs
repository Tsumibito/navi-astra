import test from 'node:test';
import assert from 'node:assert/strict';
import { searchIntent } from '../src/lib/search-intent.mjs';
import entries from '../src/data/search-intents.json' with { type: 'json' };

test('Search pilot stays local to the selected language and exact published path', () => {
  for (const path of ['/en/encyclopedia/', '/en/encyclopedia/life-jacket/', '/ru/encyclopedia/transom/', '/en/sailing-regions/basins/adriatic-sea/italy/', '/en/school/', 'constructor']) {
    assert.equal(searchIntent(path), undefined);
  }
  assert.match(searchIntent('/en/sailing-regions/clyde-firth/portavadie-marina/').title, /Loch Fyne/);
  assert.match(searchIntent('/en/encyclopedia/nautical-chart/').question, /depth/);
});

test('Intent copy has distinct titles and answers, with a matching question for each term', () => {
  const titles = new Set(), descriptions = new Set();
  for (const [path, entry] of Object.entries(entries)) {
    assert.match(path, /^\/(en|ru|ua|de|fr)\/(encyclopedia|sailing-regions)\/[a-z0-9/-]+\/$/);
    assert.ok(entry.title.trim() && !titles.has(entry.title), path);
    assert.ok(entry.description.trim() && !descriptions.has(entry.description), path);
    assert.equal(Boolean(entry.question?.endsWith('?')), path.includes('/encyclopedia/'), path);
    titles.add(entry.title);
    descriptions.add(entry.description);
  }
});
