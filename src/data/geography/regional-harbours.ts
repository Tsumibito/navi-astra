import { iberianHarbours, madeiraTides } from './iberian-guides';
import { amalfiCilentoHarbours } from './campania-amalfi-cilento';
import { sicilyHarbours } from './sicily';
import { lazioHarbours } from './lazio';
import { tuscanyHarbours } from './tuscany';
import { liguriaHarbours } from './liguria';
import { italianTides, spanishTides } from './marine-stations';
import { straitPorts, straitTides } from './gibraltar';
import type { LocalHarbour } from './local-harbours';
import { belgianPorts, belgianTides, ijsselmeerPorts, lakeLevels } from './low-countries';
import type { regionalPlaceIds } from '../../lib/world-sailing-paths.mjs';

type Link = readonly [string, string];

type PlaceEntry = { places: Record<string, LocalHarbour>; tides?: Link; waterLevel?: Link };
const iberianEntries = Object.fromEntries(Object.entries(iberianHarbours).map(([region, places]) => [
  region, { places, tides: region === 'madeira-porto-santo' ? madeiraTides : spanishTides },
])) as Record<keyof typeof iberianHarbours, PlaceEntry>;

export const regionalHarbours: Record<keyof typeof regionalPlaceIds, PlaceEntry> = {
  ...iberianEntries,
  liguria: { places: liguriaHarbours, tides: italianTides },
  tuscany: { places: tuscanyHarbours, tides: italianTides },
  lazio: { places: lazioHarbours, tides: italianTides },
  'amalfi-cilento': { places: amalfiCilentoHarbours, tides: italianTides },
  sicily: { places: sicilyHarbours, tides: italianTides },
  ijsselmeer: { places: ijsselmeerPorts, waterLevel: lakeLevels },
  'belgian-coast': { places: belgianPorts, tides: belgianTides },
  'strait-of-gibraltar': { places: straitPorts, tides: straitTides },
};
