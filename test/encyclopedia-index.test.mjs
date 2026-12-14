import test from 'node:test';
import assert from 'node:assert/strict';
import { editorialPayload } from '../src/lib/translated-editorial.mjs';
import { indexTerms, searchKey } from '../src/lib/encyclopedia-index.mjs';

test('Russian index puts Russian names first without duplicating articles', () => {
  const entries = editorialPayload.encyclopedia;
  const ru = indexTerms(entries, 'ru');
  assert.equal(new Set(ru.map(row => row.route)).size, entries.filter(row => row.locale === 'ru').length);
  for (const key of ['ais','epirb','backstay']) {
    const item = ru.find(row => row.canonicalKey === key);
    assert.ok(item.term.startsWith('А'));
    assert.ok(item.searchNames.includes(entries.find(row => row.route === item.route).term));
  }
  assert.equal(indexTerms(entries,'en').find(row => row.canonicalKey === 'ais').term, 'AIS');
  assert.equal(searchKey('  ЛЕБЁДКА '), 'лебедка');
  assert.equal(searchKey('ПАН-ПАН'), searchKey('пан пан'));
  assert.notEqual(searchKey('й'), searchKey('и'));
});
