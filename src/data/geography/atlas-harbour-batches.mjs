import batches from './atlas-harbour-batches.json' with { type: 'json' };

/** @type {Record<string, { country: string, basin: string, ports: Record<string, unknown> }>} */
export const atlasHarbourBatches = batches;
export const atlasHarbourRegionIds = Object.keys(atlasHarbourBatches);

export const atlasHarbourPlaceIds = Object.fromEntries(
  Object.entries(atlasHarbourBatches).map(([region, batch]) => [region, Object.keys(batch.ports)]),
);

export const atlasHarbourRegionsFor = (country, basin) =>
  atlasHarbourRegionIds.filter(region => {
    const batch = atlasHarbourBatches[region];
    return (!country || batch.country === country) && (!basin || batch.basin === basin);
  });
