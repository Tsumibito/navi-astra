import { mapCatalogue } from './map-catalogue';
import { distance } from './coast-guides.mjs';
import { passage } from './coastal-passages.mjs';
import type { PilotLocale } from '~/data/geography/saronic-guide';

type Port = ReturnType<typeof mapCatalogue>[number];
const catalogue = new Map<string, Port[]>();
const slug = (href: string) => href.split('/').filter(Boolean).at(-1)!;
export function nearbyPorts(locale: PilotLocale, path: string, point: { lat: number; lon: number }) {
  if (!catalogue.has(locale))
    catalogue.set(
      locale,
      mapCatalogue(locale).filter((p) => ['harbour', 'anchorage', 'buoy'].includes(p.kind ?? '')),
    );
  const from = slug(path);
  const candidates = catalogue.get(locale)!.flatMap((p) => {
    if (p.href === path || Math.abs(p.lat - point.lat) > 0.53) return [];
    const km = distance(point, p);
    const id = slug(p.href);
    const leg = passage(from, id);
    if (!leg && (km > 30 * 1.852 || km < 0.04)) return [];
    return [{ ...p, title: id === 'barcelona' ? 'Barcelona · Port Olímpic' : p.title, km, leg }];
  });
  const plotted = candidates.filter((p) => p.leg).sort((a, b) => a.leg.nm - b.leg.nm);
  const others = candidates.filter((p) => !p.leg).sort((a, b) => a.km - b.km);
  const closest = others.slice(0, 6);
  if (!closest.some((p) => p.kind === 'harbour'))
    closest.push(
      ...others
        .slice(6)
        .filter((p) => p.kind === 'harbour')
        .slice(0, 2),
    );
  // The geodesic is a lower bound for sorting only. Never print it as a voyage.
  return [...plotted, ...closest].sort((a, b) => (a.leg?.nm ?? a.km / 1.852) - (b.leg?.nm ?? b.km / 1.852));
}
