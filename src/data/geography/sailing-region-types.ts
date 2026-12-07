import type { GeoPhotoId } from './saronic-photos';

export type Copy = [ru: string, ua: string, en: string];
export type Note = [name: Copy, text: Copy];
export type ReferenceLink = [name: string, href: string];
export type HarbourStop = {
  point: number;
  photo: GeoPhotoId;
  shore: Copy;
  harbour: Copy;
  port: ReferenceLink;
  anchorage: [name: string, context: Copy, source: string];
};
export type RegionalCopy = {
  title: Copy;
  lead: Copy;
  base: Note[];
  choices: Note[];
  decision: Copy;
  planningLink?: [name: Copy, href: string];
  points: Note[];
  shore: Note[];
  sources: ReferenceLink[];
};
export type RegionalReference = {
  stops: [HarbourStop, HarbourStop];
  gallery: GeoPhotoId[];
  weather: [spring: Copy, summer: Copy, autumn: Copy, winter: Copy];
};
export type MapGeometry = {
  width: number;
  height: number;
  bounds: number[];
  water: string;
  piers?: string;
  points: { x: number; y: number; lon: number; lat: number; dx: number; dy: number; kind: string }[];
};
