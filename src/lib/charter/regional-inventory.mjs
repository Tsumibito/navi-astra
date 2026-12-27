import { days, json } from "./fleet.mjs";
import { regionKeys } from "./locations.mjs";

export const packPath = "packs/v1-" + days[0].slice(0, 4);
const requests = new Map();

// All matching blocks share one request, including simultaneous mounts.
// Never query a live service when the public snapshot is missing.
export function regionalInventory(region) {
  const key = regionKeys[region];
  if (!Object.hasOwn(regionKeys, region)) throw Error("Unknown charter region");
  if (!requests.has(key)) {
    const request = json(packPath + "/" + key)
      .then((data) => {
        if (
          data.region !== region ||
          data.first !== days[0] ||
          data.weeks !== days.length ||
          !Array.isArray(data.boats) ||
          !Array.isArray(data.deals)
        )
          throw Error("Incompatible charter pack");
        return data;
      })
      .catch((error) => {
        requests.delete(key);
        throw error;
      });
    requests.set(key, request);
  }
  return requests.get(key);
}
