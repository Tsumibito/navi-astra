import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = path => JSON.parse(read('src/data/' + path + '.json'));

test('school and skipper course present training separately from ISSA certification', () => {
  const status = {
    ru: /не аккредитована ISSA и не выдаёт/,
    en: /not an ISSA-accredited school and do not issue/,
    ua: /не акредитована ISSA і не видає/,
    fr: /n’est pas accréditée par l’ISSA et ne délivre pas/,
    de: /nicht von der ISSA akkreditiert und stellt keine/,
  };
  for (const [file, component] of [['school', 'School'], ['inshore', 'Inshore']]) {
    const source = read('src/components/pages/' + component + 'Page.astro');
    assert.doesNotMatch(source, /CertificatesTabs|issa-logotype/i);
    for (const [locale, page] of Object.entries(data('pages/' + file))) {
      assert.doesNotMatch(JSON.stringify([page.meta, page.hero]), /\bISSA\b/i);
      assert.match(page.outcome.body, status[locale]);
      assert.match(page.faq.items.map(item => item.a).join(' '), status[locale]);
    }
  }
  for (const locale of ['fr', 'de']) {
    const pages = data('i18n/core-' + locale);
    for (const route of ['sailing-school', 'inshore-skipper-sail']) {
      const page = pages[route];
      assert.doesNotMatch(page.title, /\bISSA\b/i);
      assert.ok(page.sections.some(s => s.title && s.paragraphs.some(p => status[locale].test(p))));
    }
  }
});
