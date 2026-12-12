import type { WaterLevelSource } from './local-harbours';
import { atlasHarbourBatches } from './atlas-harbour-batches.mjs';
import { buildHarbours, buildMarinaContacts, type Port } from './italian-port-format';
import type { MarinaPlanning } from './marina-planning';
import type { WorldGuide } from './world-sailing';

type AtlasPort = Port & { planning: MarinaPlanning };
type AtlasBatch = {
  country: string;
  basin: string;
  tides?: readonly [string, string];
  waterLevel?: WaterLevelSource;
  guide?: Omit<WorldGuide, 'places'>;
  ports: Record<string, AtlasPort>;
};

const batches = atlasHarbourBatches as unknown as Record<string, AtlasBatch>;
const allPorts = Object.assign({}, ...Object.values(batches).map(batch => batch.ports)) as Record<string, AtlasPort>;

export const atlasBatchContacts = buildMarinaContacts(allPorts);
export const atlasBatchPlanning = Object.fromEntries(Object.entries(allPorts).map(([id, port]) => [id, port.planning]));
export const atlasBatchHarbours = Object.fromEntries(Object.entries(batches).map(([region, batch]) => [
  region, { places: buildHarbours(batch.ports), tides: batch.tides, waterLevel: batch.waterLevel },
]));
export function addAtlasHarbourGuides(guides: Record<string, WorldGuide>) {
  for (const [region, batch] of Object.entries(batches)) {
    const existing = guides[region];
    const guide = existing ?? batch.guide;
    if (!guide) throw new Error(`Missing guide for harbour batch: ${region}`);
    const places = new Map((existing?.places ?? []).map(place => [place.id, place]));
    for (const [id, port] of Object.entries(batch.ports)) {
      places.set(id, { id, name: port.name, point: port.point, note: port.lead, kind: port.kind });
    }
    guides[region] = { ...guide, places: [...places.values()] };
  }
  return guides;
}
