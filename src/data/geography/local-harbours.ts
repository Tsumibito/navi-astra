import type { GeoPhotoId } from './saronic-photos';

type Copy = [string, string, string];
type Note = [Copy, Copy];

export type LocalHarbour = {
  name: Copy;
  title: Copy;
  lead: Copy;
  point: [number, number];
  cover: GeoPhotoId;
  shorePhoto?: GeoPhotoId;
  marinas?: string[];
  landmarks: { name: string; point: [number, number]; marinaId?: string; kind?: 'sight' | 'train' }[];
  notes: [Note, Note];
  passages?: Note[];
  sources: [string, string][];
};
