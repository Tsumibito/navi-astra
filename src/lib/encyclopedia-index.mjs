// Display names belong to the index. Keep the published article URLs and titles searchable.
const russianNames = new Map([
  ['epirb', 'Аварийный спасательный радиобуй (EPIRB)'],
  ['ais', 'Автоматическая идентификационная система (АИС, AIS)'],
  ['backstay', 'Ахтерштаг'],
  ['gps', 'Глобальная система позиционирования (GPS)'],
]);

export function indexTerms(entries, locale) {
  const english = new Map(entries.filter(item => item.locale === 'en').map(item => [item.canonicalKey, item.term]));
  return entries.filter(item => item.locale === locale).map(item => {
    const term = (locale === 'ru' && russianNames.get(item.canonicalKey)) || item.term;
    const searchNames = new Set([term, item.term, english.get(item.canonicalKey), ...(item.aliases || [])]);
    return {...item, term, searchNames: [...searchNames].filter(Boolean).join(' ')};
  });
}

export function searchKey(value) {
  return value.toLowerCase().replace(/ё/g, 'е').normalize('NFC')
    .replace(/[’'ʼ]/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
