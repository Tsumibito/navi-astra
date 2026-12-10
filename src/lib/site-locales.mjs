/** @typedef {'ru' | 'ua' | 'en' | 'fr' | 'de'} SiteLocale */
export const siteLocales = /** @type {const} */ (['ru', 'ua', 'en', 'fr', 'de']);
export const translatedLocales = /** @type {const} */ (['fr', 'de']);
/** @param {unknown} locale @returns {locale is 'fr' | 'de'} */
export const isTranslatedLocale = (locale) => locale === 'fr' || locale === 'de';
export const htmlLanguage = (locale) => locale === 'ua' ? 'uk' : locale;
export const localeHome = (locale) => locale === 'ru' ? '/' : `/${locale}/home/`;
export const languageNames = { ru: 'Русский', ua: 'Українська', en: 'English', fr: 'Français', de: 'Deutsch' };

/** @param {SiteLocale} locale */
export const policyLocale = (locale) => isTranslatedLocale(locale) ? 'en' : locale;
