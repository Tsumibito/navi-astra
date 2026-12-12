import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const planUrl = new URL('../docs/geography-location-plan.json', import.meta.url);

const routeKey = href => href.replace(/^\/(?:ru|ua|en)(?=\/)/, '').replace(/\/+$/, '') + '/';
const slug = href => routeKey(href).split('/').at(-2);
const nameKey = name => name.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu, '').replaceAll('æ', 'ae').replaceAll('ø', 'o').replaceAll('ß', 'ss')
  .replace(/\b(?:marina|jachthaven|yacht haven|yacht marina)\b/g, ' ').replace(/[^\p{L}\p{N}]/gu, '');

function distance(a, b) {
  const rad = Math.PI / 180;
  const latitude = (b.lat - a.lat) * rad;
  const longitude = (b.lon - a.lon) * rad;
  const haversine = Math.sin(latitude / 2) ** 2
    + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(longitude / 2) ** 2;
  return 12_742_000 * Math.asin(Math.min(1, Math.sqrt(haversine)));
}

function possibleDuplicate(a, b) {
  const metres = Math.round(distance(a, b));
  const names = new Set([a.title, ...(a.aliases ?? [])].map(nameKey).filter(Boolean));
  const matchingName = [b.title, ...(b.aliases ?? [])].some(name => names.has(nameKey(name)));
  const matchingSlug = a.id ? a.id === (b.id ?? slug(b.href)) : a.href && b.href && slug(a.href) === slug(b.href);
  if (metres <= 25) return { metres, reason: 'coincident coordinates' };
  if (metres <= 350) return { metres, reason: 'nearby points' };
  if (metres <= 5000 && (matchingName || matchingSlug)) return { metres, reason: 'matching name or slug nearby' };
  return undefined;
}

const pairKey = (a, b) => [routeKey(a), routeKey(b)].sort().join(' | ');
const plannedRoute = ({ id, region }) => `/sailing-regions/${region}/${id}/`;
const isLocation = point => point.kind !== 'basin' && point.kind !== 'region';

export function auditPublishedLocations(maps, { distinct, candidates = [] }) {
  const issues = [];
  const planByPath = new Map(candidates.map(entry => [entry.canonical ?? plannedRoute(entry), entry]));
  const english = maps.en.map(point => {
    const entry = planByPath.get(routeKey(point.href));
    return entry ? { ...point, aliases: [entry.title, ...(entry.aliases ?? [])] } : point;
  });
  const expected = new Map(english.map(point => [routeKey(point.href), point]));
  for (const [locale, points] of Object.entries(maps)) {
    const found = new Set();
    for (const { href, lat, lon, title } of points) {
      const key = routeKey(href);
      if (found.has(key)) issues.push(`Duplicate catalogue URL: ${href}`);
      if (!href.startsWith(`/${locale}/`) || !title || !Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180) {
        issues.push(`Invalid catalogue point: ${href}`);
      }
      const primary = expected.get(key);
      if (!primary) issues.push(`Catalogue URL missing from English map: ${href}`);
      else if (primary.lat !== lat || primary.lon !== lon) issues.push(`Catalogue coordinates differ by language: ${href}`);
      found.add(key);
    }
    for (const key of expected.keys()) if (!found.has(key)) issues.push(`Catalogue URL missing from ${locale} map: ${key}`);
  }
  const decisions = new Map(distinct.map(({ paths, reason }) => [pairKey(...paths), reason]));
  const locations = english.filter(isLocation);
  for (const [index, a] of locations.entries()) {
    for (const b of locations.slice(index + 1)) {
      if (routeKey(a.href) === routeKey(b.href)) continue;
      const match = possibleDuplicate(a, b);
      if (!match) continue;
      const key = pairKey(a.href, b.href);
      if (!decisions.get(key)?.trim()) {
        issues.push(`Review catalogue pair: ${key} (${match.reason}, ${match.metres} m)`);
      }
    }
  }
  return issues;
}

export function reviewLocationPlan(candidates, published) {
  const identities = new Set();
  const routes = new Set();
  const keyPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  return candidates.map(candidate => {
    const { id, region, canonical, title, lat, lon, source } = candidate;
    const route = canonical || plannedRoute(candidate);
    if (!keyPattern.test(id) || !keyPattern.test(region) || !title?.trim() || !source?.startsWith('https://')
      || !Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180) {
      throw new Error(`Invalid plan entry: ${id}`);
    }
    if (identities.has(id) || routes.has(route)) throw new Error(`Repeated plan identity or URL: ${id} (${route})`);
    identities.add(id);
    routes.add(route);
    const matches = published.filter(point => routeKey(point.href) === route);
    if (canonical && !matches.length) throw new Error(`Planned canonical route missing: ${canonical}`);
    if (matches.length) return { id, status: 'published', paths: matches.map(point => point.href) };
    const nearby = published.filter(isLocation).flatMap(point => {
      const match = possibleDuplicate(candidate, point);
      return match ? [{ path: point.href, ...match }] : [];
    });
    const overlap = candidates.filter(other => other !== candidate && possibleDuplicate(candidate, other)).map(other => other.id);
    return { id, status: nearby.length || overlap.length ? 'review' : 'planned', nearby, overlap };
  });
}

export async function loadLocationCatalogue(distRoot) {
  const localeFiles = ['en', 'ru', 'ua'].map(async locale => {
    const raw = await readFile(new URL(`map-data/${locale}.json`, distRoot), 'utf8');
    return [locale, JSON.parse(raw)];
  });
  const [maps, plan] = await Promise.all([
    Promise.all(localeFiles).then(Object.fromEntries),
    readFile(planUrl, 'utf8').then(JSON.parse),
  ]);
  return { maps, plan };
}

async function main() {
  const { maps, plan } = await loadLocationCatalogue(new URL('../dist/', import.meta.url));
  const issues = auditPublishedLocations(maps, plan);
  const review = reviewLocationPlan(plan.candidates, maps.en);
  const totals = Object.fromEntries(['planned', 'review', 'published'].map(status => [
    status, review.filter(entry => entry.status === status).length,
  ]));
  console.log(JSON.stringify({ cataloguePoints: maps.en.length, totals, issues, review }, null, 2));
  if (issues.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
