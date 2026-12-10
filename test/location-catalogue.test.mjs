import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditPublishedLocations, reviewLocationPlan } from '../scripts/location-catalogue.mjs';

const port = { href: '/en/sailing-regions/corsica/port-toga/', title: 'Port Toga', lon: 9.45, lat: 42.71 };
const marina = { href: '/en/sailing-regions/bastia/marina/', title: 'Marina Toga', lon: 9.4501, lat: 42.7101 };
const maps = (...points) => Object.fromEntries(['en', 'ru', 'ua'].map(locale => [
  locale, points.map(point => ({ ...point, href: point.href.replace(/^\/en\//, `/${locale}/`) })),
]));
const plan = { distinct: [] };

test('blocks a duplicate route and flags a differently named nearby harbour', () => {
  const issues = auditPublishedLocations(maps(port, port, marina), plan);
  assert.ok(issues.some(issue => issue.includes('Duplicate catalogue URL')));
  assert.ok(issues.some(issue => issue.includes('coincident coordinates')));
});

test('allows a verified separate harbour and checks coordinates across locales', () => {
  const reviewed = { distinct: [{ paths: [port.href, marina.href], reason: 'Separate operators and entrances' }] };
  const catalogue = maps(port, marina);
  assert.deepEqual(auditPublishedLocations(catalogue, reviewed), []);
  catalogue.ru[0].lon += 0.01;
  assert.ok(auditPublishedLocations(catalogue, reviewed).some(issue => issue.includes('coordinates differ by language')));
});

test('matches published URLs and flags a regional candidate with an alias', () => {
  const source = 'https://example.com/port-toga/';
  const same = { source, id: 'port-toga', region: 'corsica', title: 'Port Toga', lon: 9.45, lat: 42.71 };
  const alias = { source, id: 'bastia', region: 'north-corsica', title: 'Bastia', aliases: ['Port Toga'], lon: 9.47, lat: 42.71 };
  const [published, review] = reviewLocationPlan([same, alias], [port]);
  assert.equal(published.status, 'published');
  assert.equal(review.status, 'review');
  assert.equal(review.nearby[0].reason, 'matching name or slug nearby');
});
