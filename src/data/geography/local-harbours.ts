import type { GeoPhotoId } from './saronic-photos';

type Copy = [string, string, string];
type Note = [Copy, Copy];
export type WaterLevelSource = readonly [title: string, url: string, detail?: readonly [string, string, string]];

export type LocalHarbour = {
  name: Copy;
  title: Copy;
  lead: Copy;
  point: [number, number];
  cover: GeoPhotoId;
  kind?: 'sight';
  referenceOnly?: boolean;
  shorePhoto?: GeoPhotoId;
  marinas?: string[];
  landmarks: { name: string; point: [number, number]; marinaId?: string; kind?: 'sight' | 'train' }[];
  notes: [Note, Note];
  passages?: Note[];
  nearby?: { place: string; reason: Copy; passage?: { nm: number; endpoints: Copy; source: string } }[];
  sources: [string, string][];
};
