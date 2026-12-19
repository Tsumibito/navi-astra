import photos from './saronic-photos.json';
import regionPhotos from './greece-region-photos.json';
import galleryPhotos from './greece-region-gallery.json';
import worldGuidePhotos from './world-guide-photos.json';
import transportPhotos from './transport-photos.json';
import charentePhotos from './charente-photos.json';
import alimos from '../alimos-marina.json';
import { locales, type PilotLocale } from './saronic-guide';

const allPhotos = {
  ...photos,
  ...regionPhotos,
  ...galleryPhotos,
  ...worldGuidePhotos,
  ...charentePhotos,
  ...transportPhotos,
  'alimos-marina': {
    base: 'alimos-marina',
    widths: [640, 960, 1280],
    height: 640,
    alt: ['Причалы марины Алимос', 'Причали марини Алімос', 'Piers at Alimos Marina'],
    credit: alimos.media_credit,
  },
};

export type GeoPhotoId = keyof typeof allPhotos;

export function geographyPhoto(id: GeoPhotoId, locale: PilotLocale) {
  const photo = allPhotos[id];
  const { base, widths, height, alt, credit } = photo;
  const cropped = 'cropped' in photo && photo.cropped;
  const prefix = `/media/heroes/${base}-`;
  const srcset = (format: 'avif' | 'webp') =>
    widths.map(width => `${prefix}${width}.${format} ${width}w`).join(', ');
  return {
    base, widths, height, credit, alt: alt[locales.indexOf(locale)],
    fullFrame: 'fullFrame' in photo && photo.fullFrame === true,
    changes: cropped
      ? { ru: 'кадрировано, уменьшено и перекодировано', ua: 'кадровано, зменшено й перекодовано', en: 'cropped, resized and re-encoded' }[locale]
      : { ru: 'уменьшено и перекодировано', ua: 'зменшено й перекодовано', en: 'resized and re-encoded' }[locale],
    srcset, webp: `${prefix}960.webp`,
    jpg: `${prefix}${id in galleryPhotos ? 960 : widths.at(-1)}.${id in galleryPhotos || id in charentePhotos || id in worldGuidePhotos || id in transportPhotos ? 'webp' : 'jpg'}`,
    preload: {
      href: `${prefix}${widths.at(-1)}.avif`, type: 'image/avif',
      srcset: srcset('avif'), sizes: '100vw',
    },
  };
}

export const placeFeaturePhotos = {
  alimos: 'alimos-marina', athens: 'acropolis', ath: 'athens-airport',
  aegina: 'aegina-port', poros: 'poros-town', hydra: 'hydra-harbour',
  restaurants: 'perdika', sights: undefined,
} satisfies Record<string, GeoPhotoId | undefined>;
