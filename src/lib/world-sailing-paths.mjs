export const worldGuideIds = ['northern-sardinia', 'southern-corsica', 'gulf-of-naples', 'la-rochelle-charente-islands', 'stockholm-archipelago', 'seychelles-inner-islands', 'phuket-phang-nga', 'whitsundays'];

export const worldSailingPath = (locale, region = '') =>
  `/${locale}/sailing-regions/${region ? region + '/' : ''}`;

export const sailingCountryIds = ['italy', 'france'];
export const sailingCountryPath = (locale, country) => `${worldSailingPath(locale)}countries/${country}/`;
