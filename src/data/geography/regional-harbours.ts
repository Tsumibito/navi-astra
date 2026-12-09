import { straitPorts, straitTides } from './gibraltar';
import type { LocalHarbour } from './local-harbours';
import { belgianPorts, belgianTides, ijsselmeerPorts, lakeLevels } from './low-countries';
import type { regionalPlaceIds } from '../../lib/world-sailing-paths.mjs';

type Link = readonly [string, string];

export const regionalHarbours: Record<keyof typeof regionalPlaceIds, { places: Record<string, LocalHarbour>; tides?: Link; waterLevel?: Link }> = {
  ijsselmeer: { places: ijsselmeerPorts, waterLevel: lakeLevels },
  'belgian-coast': { places: belgianPorts, tides: belgianTides },
  'strait-of-gibraltar': { places: straitPorts, tides: straitTides },
};
