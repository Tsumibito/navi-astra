import registry from '../data/encyclopedia-illustrations.json' with { type: 'json' };
import translatedCopy from '../data/i18n/editorial-figures.json' with { type: 'json' };

/**
 * @typedef {{src: string, small: string, width: number, height: number,
 * points?: {x: number, y: number, targetX: number, targetY: number}[],
 * credit?: {name: string, source: string, license: string, licenseLabel?: string}}} FigureAsset
 * @typedef {{alt: string, caption: string, labels?: string[]}} FigureCopy
 * @typedef {FigureAsset & {copy: Record<string, FigureCopy>, variants?: Record<string, FigureAsset>}} Figure
 */

/** @param {Figure[]} figures @param {string} locale @param {Record<string, Record<string, FigureCopy>>} translations */
export function localizeEncyclopediaFigures(figures, locale, translations = {}) {
  const language = locale === 'uk' ? 'ua' : locale;
  return figures.flatMap(({ copy, variants, ...asset }) => {
    const localized = copy[language] ?? translations[asset.src]?.[language];
    return localized ? [{ ...(variants?.[language] ?? asset), ...localized }] : [];
  });
}

/** @param {string} concept @param {string} locale */
export function encyclopediaFigures(concept, locale) {
  const figures = /** @type {Record<string, Figure[]>} */ (registry);
  const translations = /** @type {Record<string, Record<string, Record<string, FigureCopy>>>} */ (translatedCopy);
  return localizeEncyclopediaFigures(figures[concept] ?? [], locale, translations[concept]);
}
