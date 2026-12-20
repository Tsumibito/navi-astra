import groups from '../data/geography/coast-stops.json' with { type: 'json' };

// Published slugs belong to the record. Changing a title must never change its URL.
export const coastCountry = group => group.country ?? (['european-atlantic','macaronesia'].includes(group.basin) ? 'portugal' : 'turkiye');
export const inCoastRegion = (group, region) => (group.region ?? group.id) === region;
export const coastImage = place => place.cover ?? 'coast-' + place.id;
export const locations = groups.flatMap(group => group.places.map(place => ({ group, place })));
export const newGuides = locations.filter(({ place }) => !place.path);
export const guideBySlug = new Map(newGuides.map(item => [item.place.slug, item]));
if (guideBySlug.has('') || guideBySlug.has(undefined) || guideBySlug.size !== newGuides.length)
  throw new Error('Missing or duplicate coastal guide slug');

export const locationPath = (locale, p) => p.path
  ? '/' + locale + '/' + p.path
  : '/' + locale + '/sailing-regions/locations/' + p.slug + '/';
export const symbols = { buoy:'buoy',marina:'harbour',jetty:'harbour',harbour:'harbour',rail:'train',airport:'airport',sight:'sight',anchorage:'anchorage' };
export const sea = p => ['marina','harbour','jetty','anchorage','buoy'].includes(p.kind);
export const distance = (a,b) => {
  const rad = Math.PI / 180;
  const h = Math.sin((a.lat-b.lat)*rad/2)**2 + Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
  return 12742*Math.asin(Math.sqrt(h));
};
export function surroundings(group,p) {
  const rows = locations.filter(x => x.place.id !== p.id && (group.country === 'spain' || x.group.basin === group.basin) && coastCountry(x.group) === coastCountry(group))
    .map(x => ({ ...x.place, km: distance(p,x.place) })).sort((a,b) => a.km-b.km);
  const local = rows.filter(r => r.km <= 90);
  const docks = rows.filter(r => ['marina','harbour'].includes(r.kind));
  const links = [...new Set([...docks.slice(0,2), ...local.filter(x=>x.kind==='sight').slice(0,2), ...local])].slice(0,6);
  const terminal = rows.find(x => x.kind==='airport');
  return {links, terminal};
}
