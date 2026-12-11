import { isTranslatedLocale, localeHome, policyLocale, siteLocales } from './site-locales.mjs';
import { geographyHref } from './localized-geography.mjs';
import { searchCopy } from './site-search.mjs';
import { translatedBasins, translatedShell } from '../data/i18n/shell.mjs';
import { sailingBasins } from '../data/geography/sailing-basins.mjs';
import { sailingDestinations } from '../data/geography/sailing-destinations.mjs';
import { charentePlacePath, laRochelleStopPath, sailingBasinPath, sailingCountryPath, worldSailingPath } from './world-sailing-paths.mjs';

export const siteShellCopy = {
  ...translatedShell,
  ru: {
    atlas: 'Атлас яхтенных регионов', regionMenu: 'Выбрать акваторию или страну', waters: 'Акватории', countries: 'Страны', allCountries: 'Все страны и территории', findYacht: 'Найти яхту', language: 'Язык сайта',
    home: 'Главная', travel: 'Путешествия', charter: 'Аренда яхт', routes: 'Маршруты', regions: 'Регионы плавания', blog: 'Блог', about: 'О нас', team: 'Команда', contacts: 'Контакты', encyclopedia: 'Яхтенная энциклопедия', school: 'Яхтенная школа', explore: 'Исследовать', port: 'Базовый порт', slogan: 'От берега<br/>к новому горизонту.', action: 'Спланировать путешествие', encyclopediaTitle: 'Море говорит на своём языке', encyclopediaBody: 'Понятный справочник яхтенных терминов: от устройства судна и ветра до навигации и безопасности.', encyclopediaAction: 'Открыть энциклопедию', navigation: 'Основная навигация', footer: 'Навигация и контакты', socials: 'Navi.training в социальных сетях', homeAria: 'Navi.training, главная', privacy: 'Политика конфиденциальности', cookie: 'Cookie Policy', menu: 'Меню', closeMenu: 'Закрыть меню', photoStrip: 'Фотографии яхтенных путешествий',
  },
  ua: {
    atlas: 'Атлас яхтових регіонів', regionMenu: 'Обрати акваторію або країну', waters: 'Акваторії', countries: 'Країни', allCountries: 'Усі країни й території', findYacht: 'Знайти яхту', language: 'Мова сайту',
    home: 'Головна', travel: 'Подорожі', charter: 'Оренда яхт', routes: 'Маршрути', regions: 'Регіони плавання', blog: 'Блог', about: 'Про нас', team: 'Команда', contacts: 'Контакти', encyclopedia: 'Яхтова енциклопедія', school: 'Яхтова школа', explore: 'Досліджувати', port: 'Базовий порт', slogan: 'Від берега<br/>до нового горизонту.', action: 'Спланувати подорож', encyclopediaTitle: 'Море говорить своєю мовою', encyclopediaBody: 'Зрозумілий довідник яхтових термінів: від будови судна й вітру до навігації та безпеки.', encyclopediaAction: 'Відкрити енциклопедію', navigation: 'Основна навігація', footer: 'Навігація та контакти', socials: 'Navi.training у соціальних мережах', homeAria: 'Navi.training, головна', privacy: 'Політика конфіденційності', cookie: 'Cookie Policy', menu: 'Меню', closeMenu: 'Закрити меню', photoStrip: 'Фотографії яхтових подорожей',
  },
  en: {
    atlas: 'Sailing regions atlas', regionMenu: 'Choose a sailing area or country', waters: 'Sailing areas', countries: 'Countries', allCountries: 'All countries and territories', findYacht: 'Find a yacht', language: 'Site language',
    home: 'Home', travel: 'Yacht travel', charter: 'Yacht charter', routes: 'Routes', regions: 'Sailing regions', blog: 'Journal', about: 'About', team: 'Team', contacts: 'Contacts', encyclopedia: 'Sailing encyclopedia', school: 'Sailing school', explore: 'Explore', port: 'Home port', slogan: 'From shore<br/>to a new horizon.', action: 'Plan a voyage', encyclopediaTitle: 'The sea has a language of its own', encyclopediaBody: 'A clear guide to sailing terms, from boat anatomy and wind to navigation and safety.', encyclopediaAction: 'Explore the encyclopedia', navigation: 'Main navigation', footer: 'Navigation and contacts', socials: 'Navi.training on social media', homeAria: 'Navi.training, home', privacy: 'Privacy Policy', cookie: 'Cookie Policy', menu: 'Menu', closeMenu: 'Close menu', photoStrip: 'Yacht travel photographs',
  },
};

/** @param {string} href */
export function canonicalInternalHref(href) {
  if (href === '/ru/' || href === '/ru') return '/';
  if (href === '/ua/' || href === '/ua') return '/ua/home/';
  if (href === '/en/' || href === '/en') return '/en/home/';
  if (href === '/fr/' || href === '/fr') return '/fr/home/';
  if (href === '/de/' || href === '/de') return '/de/home/';
  if (!href.startsWith('/') || href.endsWith('/') || /[?#]/.test(href) || /\.[a-z0-9]+$/i.test(href)) return href;
  return `${href}/`;
}

export const featuredNavigationBasins = ['mediterranean', 'european-atlantic', 'caribbean'];

export function siteNavigation(locale = 'ru') {
  const language = siteLocales.find(code => code === locale) ?? 'en';
  const translated = isTranslatedLocale(language);
  const copy = siteShellCopy[language];
  const prefix = `/${language}`;
  const atlasHref = worldSailingPath(language);
  const geographyLink = (label, englishHref, localeHref) => {
    const href = translated ? geographyHref(englishHref, language) : localeHref;
    return { label: label + (translated && href === englishHref ? ' · EN' : ''), href };
  };
  const localName = new Intl.DisplayNames([language === 'ua' ? 'uk' : language], { type: 'region' });
  const countryIds = ['france', 'greece', 'italy', 'spain', 'turkiye', 'croatia', 'portugal', 'united-kingdom'];
  return {
    copy, language, prefix,
    home: { label: copy.home, href: localeHome(language) },
    atlas: { label: copy.atlas, href: atlasHref },
    routes: geographyLink(copy.routes, `${worldSailingPath('en')}#routes`, `${atlasHref}#routes`),
    allCountries: geographyLink(copy.allCountries, `${worldSailingPath('en')}#countries`, `${atlasHref}#countries`),
    charter: { label: copy.charter, href: `${prefix}/charter/` },
    findYacht: { label: copy.findYacht, href: `${prefix}/yacht-search/` },
    search: { label: searchCopy[language].title, href: `${prefix}/search/` },
    blog: { label: copy.blog, href: `${prefix}/blog/` },
    encyclopedia: { label: copy.encyclopedia, href: `${prefix}/encyclopedia/` },
    school: { label: copy.school, href: `${prefix}/sailing-school/` },
    team: { label: copy.team, href: `/${language}/team/` },
    contacts: { label: copy.contacts, href: 'mailto:alex@navi.training' },
    port: geographyLink('La Rochelle, France', charentePlacePath('en', 'la-rochelle'), charentePlacePath(language, 'la-rochelle')),
    marina: geographyLink('Les Minimes', laRochelleStopPath('en', 'les-minimes'), laRochelleStopPath(language, 'les-minimes')),
    basins: [...featuredNavigationBasins, 'baltic', 'indian-ocean', 'pacific-ocean']
      .map((id, index) => geographyLink(
        translated ? translatedBasins[language][index] : sailingBasins[id].name[['ru', 'ua', 'en'].indexOf(language)],
        sailingBasinPath('en', id),
        sailingBasinPath(language, id),
      )),
    countries: countryIds.map(id => geographyLink(
      localName.of(sailingDestinations[id][0]) ?? id,
      sailingCountryPath('en', id),
      sailingCountryPath(language, id),
    )),
  };
}

export function renderSiteFooter(locale = 'ru') {
  const nav = siteNavigation(locale);
  const { copy } = nav;
  const policyPrefix = `/${policyLocale(nav.language)}`;
  const refund = { ru: 'Политика возврата средств', fr: 'Politique de remboursement', de: 'Rückerstattungsrichtlinie' }[nav.language];
  const homeHref = nav.home.href;
  const links = (items) => items.map(({ label, href }) => `<a href="${href}">${label}</a>`).join('');
  return `<footer class="navi-evo-footer" aria-label="${copy.footer}">
    <div class="navi-evo-footer__intro">
      <a class="navi-evo-footer__logo" href="${homeHref}" aria-label="${copy.homeAria}"><img src="/cgi/asset/65a273c4dc1efbe190fb4789_navi_logo_w_NybbEVNud_jdNz5SYGeb1.png" alt="Navi.training" width="200" height="218"/></a>
      <p class="navi-evo-kicker">Navi.training</p><h2>${copy.slogan}</h2><button type="button" class="navi-evo-contact" data-open-service-form data-service="charter" data-navi-formbutton style="background:transparent;border-top:0;border-right:0;border-left:0;padding:0 0 6px;cursor:pointer;">${copy.action}</button>
      <div class="navi-evo-socials" aria-label="${copy.socials}">
        <a href="https://t.me/navi_training" target="_blank" rel="noopener" aria-label="Telegram"><img src="/social/telegram.svg" alt="" width="24" height="24"/></a><a href="https://www.facebook.com/navi.training" target="_blank" rel="noopener" aria-label="Facebook"><img src="/social/facebook.svg" alt="" width="24" height="24"/></a><a href="https://www.instagram.com/navi.training" target="_blank" rel="noopener" aria-label="Instagram"><img src="/social/instagram.svg" alt="" width="24" height="24"/></a><a href="https://linkedin.com/company/navi-training" target="_blank" rel="noopener" aria-label="LinkedIn"><img src="/social/linkedin.svg" alt="" width="24" height="24"/></a><a href="https://www.youtube.com/channel/UCNTYfzMJ05AUqYXN1mWdLcA" target="_blank" rel="noopener" aria-label="YouTube"><img src="/social/youtube.svg" alt="" width="24" height="24"/></a>
      </div>
    </div>
    <nav class="navi-evo-footer__links" aria-label="${copy.travel}"><p class="navi-evo-label">${copy.travel}</p>${links([nav.atlas, nav.allCountries, nav.routes, nav.charter, nav.findYacht])}</nav>
    <nav class="navi-evo-footer__links" aria-label="${copy.explore}"><p class="navi-evo-label">${copy.explore}</p>${links([nav.encyclopedia, nav.blog, nav.search, nav.school, nav.team])}</nav>
    <div class="navi-evo-footer__place"><p class="navi-evo-label">${copy.port}</p><strong>${links([nav.port])}</strong><span>46.1603° N&nbsp;&nbsp;1.1511° W</span>${links([nav.marina, nav.contacts])}<address>5 Rue François Hennebique<br/>17140 Lagord, France</address></div>
    <div class="navi-evo-footer__bottom"><span>© MON NAVI</span><a href="${policyPrefix}/privacy-policy/">${copy.privacy}</a><a href="${policyPrefix}/cookie-policy/">${copy.cookie}</a>${refund ? `<a href="${policyPrefix}/refund-policy/">${refund}</a>` : ''}</div>
  </footer>`;
}
