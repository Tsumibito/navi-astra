export const mediterraneanIndexPath = locale => `/draft/${locale}/mediterranean-sailing/`;

export const sailingCountryPath = (locale, country) => country === 'greece'
  ? `/${locale}/greece-sailing/`
  : `${mediterraneanIndexPath(locale)}countries/${country}/`;

export const sailingAtlasPath = locale => `/draft/${locale}/sailing-regions/`;

export const basinPath = (locale, basin, destination = '') =>
  `${sailingAtlasPath(locale)}${basin}/${destination ? destination + '/' : ''}`;
