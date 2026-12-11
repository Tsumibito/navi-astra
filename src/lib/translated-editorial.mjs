import source from '../data/payload-content.json' with { type: 'json' };
import french from '../data/i18n/translated-editorial-fr.json' with { type: 'json' };
import german from '../data/i18n/translated-editorial-de.json' with { type: 'json' };
import frenchCore from '../data/i18n/core-fr.json' with { type: 'json' };
import germanCore from '../data/i18n/core-de.json' with { type: 'json' };
import frenchGuides from '../data/i18n/editorial-fr.json' with { type: 'json' };
import germanGuides from '../data/i18n/editorial-de.json' with { type: 'json' };
import { studioEncyclopediaTranslations } from './studio-encyclopedia-translations.mjs';

export const editorialLocales = ['ru', 'ua', 'en', 'fr', 'de'];
export const editorialSections = new Set(['blog', 'tags', 'encyclopedia', 'team']);

const editions = { fr: french, de: german };
const core = { fr: frenchCore, de: germanCore };
const guides = { fr: frenchGuides, de: germanGuides };
const termKey = row => `term:${row.canonicalKey}`;
const entryKey = row => `${row.kind}:${row.id}`;
const trimSlash = route => route === '/' ? route : route.replace(/\/+$/, '') + '/';

const originalByRoute = new Map([
  ...source.entries.map(row => [trimSlash(row.route), entryKey(row)]),
  ...source.encyclopedia.map(row => [trimSlash(row.route), termKey(row)]),
]);

const allEntries = Object.values(editions).flatMap(edition => edition.entries)
  .filter(row => originalByRoute.get(trimSlash(row.sourceRoute)) === entryKey(row));
const legacyTerms = Object.values(editions).flatMap(edition => edition.encyclopedia)
  .filter(row => originalByRoute.get(trimSlash(row.sourceRoute)) === termKey(row));
const allTerms = studioEncyclopediaTranslations(source.encyclopedia, legacyTerms);

const byLocale = {};
for (const locale of Object.keys(editions)) {
  const routes = new Map([
    ...Object.keys(core[locale]).map(section => [`/en/${section}/`, `/${locale}/${section}/`]),
    ...guides[locale].map(guide => [guide.source, `/${locale}/${guide.source.split('/')[2]}/${guide.slug}/`]),
  ]);
  const translatedByKey = new Map([
    ...allEntries.filter(row => row.locale === locale).map(row => [entryKey(row), row.route]),
    ...allTerms.filter(row => row.locale === locale).map(row => [termKey(row), row.route]),
  ]);
  for (const [route, key] of originalByRoute) {
    if (translatedByKey.has(key)) routes.set(route, translatedByKey.get(key));
  }
  byLocale[locale] = routes;
}

export function localizeEditorialHref(href, locale) {
  const match = /^(?:https:\/\/navi\.training)?(\/(?!\/)[^?#]*)([?#].*)?$/.exec(href);
  if (!match) return href;
  const route = byLocale[locale].get(trimSlash(match[1]));
  return route ? route + (match[2] ?? '') : href;
}

function localizeHtml(html, locale) {
  return typeof html === 'string'
    ? html.replace(/<a\b[^>]*>/gi, anchor => anchor.replace(/\bhref=(["'])(.*?)\1/i, (attribute, quote, href) => {
        const localized = localizeEditorialHref(href, locale);
        if (localized !== href) return `href=${quote}${localized}${quote}`;
        const foreignLocale = /^(?:https:\/\/navi\.training)?\/(en|ru|ua)\//.exec(href)?.[1];
        return foreignLocale && !/\bhreflang=/.test(anchor)
          ? `${attribute} hreflang="${foreignLocale === 'ua' ? 'uk' : foreignLocale}"`
          : attribute;
      }))
    : html;
}

function localizeRichText(content, locale) {
  return content && typeof content === 'object' ? {
    ...content,
    html: localizeHtml(content.html, locale),
    filtered: localizeHtml(content.filtered, locale),
  } : content;
}

const tagsByLocale = new Map(allEntries.filter(row => row.kind === 'tag').map(row => [`${row.locale}:${row.id}`, row]));

const translatedEntries = allEntries.map(row => ({
  ...row,
  content: localizeRichText(row.content, row.locale),
  bio: localizeRichText(row.bio, row.locale),
  faqs: row.faqs?.map(faq => ({ ...faq, answer: localizeRichText(faq.answer, row.locale) })),
  tags: row.tags?.flatMap(({ value }) => {
    const tag = tagsByLocale.get(`${row.locale}:${value.id}`);
    return tag ? [{ value: { id: tag.id, name: tag.name, route: tag.route, slug: tag.route.split('/').at(-2) } }] : [];
  }),
}));

export const translatedPosts = translatedEntries.filter(row => row.kind === 'post');
export const translatedTags = translatedEntries.filter(row => row.kind === 'tag');
export const translatedTerms = allTerms.map(term => ({
  ...term,
  content: term.content?.replace(/\]\((\/?[^\s)]+)\)/g, (_, href) => `](${localizeEditorialHref(href, term.locale)})`),
  relatedTags: term.relatedTags?.flatMap(({ id }) => {
    const tag = tagsByLocale.get(`${term.locale}:${id}`);
    return tag ? [{ id, name: tag.name, route: tag.route }] : [];
  }),
}));

export const editorialPayload = {
  ...source,
  entries: [...source.entries, ...translatedEntries],
  encyclopedia: [...source.encyclopedia, ...translatedTerms],
};
