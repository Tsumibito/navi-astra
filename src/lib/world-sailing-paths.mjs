export const worldGuideIds = ['stockholm-archipelago', 'seychelles-inner-islands', 'phuket-phang-nga', 'whitsundays'];

export const worldSailingPath = (locale, region = '') =>
  `/${locale}/sailing-regions/${region ? region + '/' : ''}`;
