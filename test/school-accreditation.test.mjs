import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = path => JSON.parse(read('src/data/' + path + '.json'));

const schoolStatusOrCertificatePromise = /(?:аккредитован\S*|акредитован\S*|accredited|accréditée?|akkreditiert|выда[её]\S*|видає\S*|issue|délivr\S*|stellt)[^.!?]{0,40}\bISSA\b|\bISSA\b[^.!?]{0,35}(?:accredited|akkreditiert)|(?:get your|получи|отримай)[^.!?]{0,45}\bISSA\b/i;

test('school and skipper course describe training without ISSA status or branding', () => {
  for (const [file, component] of [['school', 'School'], ['inshore', 'Inshore']]) {
    const source = read('src/components/pages/' + component + 'Page.astro');
    assert.doesNotMatch(source, /CertificatesTabs|issa-logotype/i);
    for (const page of Object.values(data('pages/' + file))) {
      assert.doesNotMatch(JSON.stringify(page), schoolStatusOrCertificatePromise);
    }
  }
  for (const locale of ['fr', 'de']) {
    const pages = data('i18n/core-' + locale);
    for (const route of ['sailing-school', 'inshore-skipper-sail']) {
      assert.doesNotMatch(JSON.stringify(pages[route]), schoolStatusOrCertificatePromise);
    }
  }
});
