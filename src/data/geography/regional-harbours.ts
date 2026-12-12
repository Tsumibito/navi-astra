import { atlasBatchHarbours } from './atlas-harbour-content';
import { iberianHarbours, madeiraTides } from './iberian-guides';
import { amalfiCilentoHarbours } from './campania-amalfi-cilento';
import { sicilyHarbours } from './sicily';
import { lazioHarbours } from './lazio';
import { tuscanyHarbours } from './tuscany';
import { liguriaHarbours } from './liguria';
import { italianTides, spanishTides } from './marine-stations';
import { straitPorts, straitTides } from './gibraltar';
import type { LocalHarbour, WaterLevelSource } from './local-harbours';
import { belgianPorts, belgianTides, ijsselmeerPorts, lakeLevels } from './low-countries';

type Link = readonly [string, string];

type PlaceEntry = { places: Record<string, LocalHarbour>; tides?: Link; waterLevel?: WaterLevelSource };
const iberianEntries = Object.fromEntries(Object.entries(iberianHarbours).map(([region, places]) => [
  region, { places, tides: region === 'madeira-porto-santo' ? madeiraTides : spanishTides },
])) as Record<keyof typeof iberianHarbours, PlaceEntry>;

export const regionalHarbours: Record<string, PlaceEntry> = {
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

for (const [region, batch] of Object.entries(atlasBatchHarbours)) {
  const existing = regionalHarbours[region];
  regionalHarbours[region] = {
    ...existing,
    tides: existing?.tides ?? batch.tides,
    waterLevel: existing?.waterLevel ?? batch.waterLevel,
    places: { ...existing?.places, ...batch.places },
  };
}
