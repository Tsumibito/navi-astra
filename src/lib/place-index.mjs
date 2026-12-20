import {
  marinaNetworkMembers,
  marinaNetworkMemberPath,
  marinaNetworkPath,
  marinaNetworks,
} from '../data/geography/marina-networks.mjs';
import { sailingBasins } from '../data/geography/sailing-basins.mjs';
import { sailingDestinations } from '../data/geography/sailing-destinations.mjs';
import { transportHubs, transportHubPath } from '../data/geography/transport-hubs.mjs';
import { locations, locationPath, coastCountry } from './coast-guides.mjs';
import {
  worldGuideIds,
  worldSailingPath,
  sailingBasinPath,
  sailingCountryPath,
  sailingCoastPath,
} from './world-sailing-paths.mjs';

// Build memberships from the English route keys before resolving translated URLs.
// Countries are an independent axis: Spain must not make Vigo Mediterranean.
export function placeIndex(editions, locale, guideCountry, guideBasin) {
  const paths = new Map(editions.en.map((p, i) => [p.href, i]));
  const basin = (id) => sailingBasinPath('en', id);
  const country = (id) => sailingCountryPath('en', id);
  const region = (id) => worldSailingPath('en', id);
  const coast = (c, b) => sailingCoastPath('en', b, c);
  const scopes = new Map();
  function include(path, ...parents) {
    if (!scopes.has(path)) scopes.set(path, new Set());
    for (const key of parents) if (paths.has(key) && key !== path) scopes.get(path).add(paths.get(key));
  }
  function waters(path, id) {
    // Separate cruising areas even though the atlas links the Med to the Atlantic.
    for (let b = id; b; b = b === 'mediterranean' ? undefined : sailingBasins[b]?.parent) include(path, basin(b));
  }
  function area(path, c, b) {
    if (c) include(path, coast(c, b), country(c));
    waters(path, b);
  }
  function inherit(path, parent) {
    include(path, parent);
    for (const key of scopes.get(parent) ?? []) include(path, editions.en[key].href);
  }
  for (const b of Object.keys(sailingBasins)) waters(basin(b), b);
  for (const [c, [, basins]] of Object.entries(sailingDestinations)) {
    for (const b of basins) {
      waters(country(c), b);
      area(coast(c, b), c, b);
    }
  }
  for (const id of worldGuideIds) {
    area(region(id), guideCountry(id), guideBasin(id) || (id === 'ijsselmeer' ? 'north-sea' : ''));
    if (id === 'sicily') area(region(id), 'italy', 'ionian-sea');
    if (id === 'strait-of-gibraltar') area(region(id), 'gibraltar', 'european-atlantic');
  }
  const saronic = '/en/yacht-charter/greece/saronic-gulf/';
  area(saronic, 'greece', 'aegean-sea');
  for (const path of paths.keys()) {
    if (path.startsWith(country('greece')) && path !== country('greece'))
      area(path, 'greece', path.includes('ionian') ? 'ionian-sea' : 'aegean-sea');
    if (path.startsWith('/en/yacht-charter/greece/') && path !== saronic) inherit(path, saronic);
  }
  // Propagate from short paths first, including town → harbour → individual quay.
  for (const path of [...paths.keys()].sort((a, b) => a.length - b.length)) {
    const parent = path.replace(/[^/]+\/$/, '');
    if (paths.has(parent) && !scopes.has(path)) inherit(path, parent);
  }
  for (const [id, hub] of Object.entries(transportHubs)) {
    for (const item of hub.regions)
      inherit(
        transportHubPath('en', id),
        item.kind === 'region' ? region(item.id) : item.kind === 'coast' ? coast('france', item.id) : saronic,
      );
  }
  const districts = new Map();
  for (const { group, place } of locations) {
    const path = locationPath('en', place);
    if (!paths.has(path)) continue;
    const c = coastCountry(group);
    if (c === 'portugal' && group.id !== 'azores')
      inherit(path, region(group.basin === 'macaronesia' ? 'madeira-porto-santo' : 'atlantic-portugal'));
    if (worldGuideIds.includes(group.region ?? group.id)) inherit(path, region(group.region ?? group.id));
    area(path, c, group.basin);
    districts.set(path, group.title);
  }
  const members = new Map(marinaNetworkMembers.map((m) => [marinaNetworkMemberPath('en', m), m]));
  return editions.en.map(({ href, lon, lat }, i) => {
    const aliases = new Set();
    if (href.endsWith('/puerto-de-camarinas/')) aliases.add('Камариньяс');
    for (const rows of Object.values(editions)) {
      if (rows[i]?.lat !== lat || rows[i]?.lon !== lon) throw Error('Map translation mismatch ' + href);
      aliases.add(rows[i].title);
    }
    const p = editions[locale][i];
    const member = members.get(href);
    if (member) aliases.add(marinaNetworks[member.operator].name);
    aliases.delete(p.title);
    return {
      title: p.title,
      href: p.href,
      kind: p.kind ?? 'region',
      aliases: [...aliases],
      in: [...(scopes.get(href) ?? [])],
      district: districts.get(href),
      network: member ? marinaNetworkPath(locale, member.operator, member.country) : undefined,
    };
  });
}
