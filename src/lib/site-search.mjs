export const searchCopy = {
  ru: { title: 'Поиск по сайту', label: 'Что ищете?', placeholder: 'Например, шпринг или Ла-Рошель', submit: 'Найти', section: 'Раздел', all: 'Все разделы', blog: 'Блог', encyclopedia: 'Энциклопедия', guides: 'Регионы и маршруты', topics: 'Темы', pages: 'Страницы', loading: 'Ищем…', count: 'Найдено: {count}', empty: 'Ничего не найдено. Попробуйте другое слово или выберите «Все разделы».', error: 'Поиск не загрузился. Попробуйте ещё раз.', more: 'Показать ещё', noscript: 'Для поиска включите JavaScript или откройте нужный раздел:' },
  ua: { title: 'Пошук на сайті', label: 'Що шукаєте?', placeholder: 'Наприклад, шпринг або Ла-Рошель', submit: 'Знайти', section: 'Розділ', all: 'Усі розділи', blog: 'Блог', encyclopedia: 'Енциклопедія', guides: 'Регіони й маршрути', topics: 'Теми', pages: 'Сторінки', loading: 'Шукаємо…', count: 'Знайдено: {count}', empty: 'Нічого не знайдено. Спробуйте інше слово або виберіть «Усі розділи».', error: 'Пошук не завантажився. Спробуйте ще раз.', more: 'Показати ще', noscript: 'Для пошуку ввімкніть JavaScript або відкрийте потрібний розділ:' },
  en: { title: 'Search Navi.training', label: 'What are you looking for?', placeholder: 'For example, spring line or La Rochelle', submit: 'Search', section: 'Section', all: 'All sections', blog: 'Journal', encyclopedia: 'Encyclopedia', guides: 'Regions and routes', topics: 'Topics', pages: 'Pages', loading: 'Searching…', count: 'Results: {count}', empty: 'No results. Try a different term or choose “All sections”.', error: 'Search could not load. Please try again.', more: 'Show more', noscript: 'Enable JavaScript to search, or open a section:' },
  fr: { title: 'Rechercher sur Navi.training', label: 'Que recherchez-vous ?', placeholder: 'Par exemple, une garde ou La Rochelle', submit: 'Rechercher', section: 'Rubrique', all: 'Toutes les rubriques', blog: 'Journal', encyclopedia: 'Lexique', guides: 'Zones et itinéraires', topics: 'Thèmes', pages: 'Pages', loading: 'Recherche en cours…', count: 'Résultats : {count}', empty: 'Aucun résultat. Essayez un autre terme ou sélectionnez « Toutes les rubriques ».', error: 'La recherche n’a pas pu se charger. Réessayez.', more: 'Afficher plus', noscript: 'Activez JavaScript pour lancer une recherche ou ouvrez une rubrique :' },
  de: { title: 'Navi.training durchsuchen', label: 'Was suchen Sie?', placeholder: 'Zum Beispiel Festmacher oder La Rochelle', submit: 'Suchen', section: 'Bereich', all: 'Alle Bereiche', blog: 'Logbuch', encyclopedia: 'Segellexikon', guides: 'Reviere und Routen', topics: 'Themen', pages: 'Seiten', loading: 'Suche läuft…', count: 'Treffer: {count}', empty: 'Keine Treffer. Versuchen Sie einen anderen Begriff oder wählen Sie „Alle Bereiche“.', error: 'Die Suche konnte nicht geladen werden. Versuchen Sie es erneut.', more: 'Mehr anzeigen', noscript: 'Aktivieren Sie JavaScript oder öffnen Sie einen Bereich:' },
};

export const searchSections = /** @type {const} */ (['blog', 'encyclopedia', 'guides', 'topics', 'pages']);

/** @param {string} route */
export function searchSection(route) {
  const [, locale, section, slug] = route.split('/');
  if (route === '/') return 'pages';
  if (!Object.hasOwn(searchCopy, locale)) return null;
  switch (section) {
    case 'blog': case 'encyclopedia': return slug ? section : null;
    case 'tags': return slug ? 'topics' : null;
    case 'sailing-regions': case 'greece-sailing': case 'yacht-charter': case 'yacht-routes': return 'guides';
    case 'home': case 'charter': case 'sailing-school': case 'inshore-skipper-sail':
    case 'yacht-delivery': case 'yacht-expertise': case 'team':
    case 'charter-for-dummies': case 'yahting-dlya-vseh': return 'pages';
    default: return null;
  }
}
