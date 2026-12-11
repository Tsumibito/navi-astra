import { createHash } from 'node:crypto';

const textFields = ['term', 'definition', 'content', 'seoTitle', 'seoDescription', 'usageNotes'];
const companionLocales = ['fr', 'de'];

function revisionFingerprint(term) {
  return createHash('sha256').update(JSON.stringify(textFields.map(field => term[field] ?? ''))).digest('hex');
}

/** Read the reviewed translations held on the same released Studio revision as the English text. */
export function studioEncyclopediaTranslations(terms, legacyTranslations) {
  const versions = new Map(legacyTranslations.map(term => [`${term.locale}:${term.canonicalKey}`, term]));
  const routes = new Set([...terms, ...legacyTranslations].map(term => term.route));
  const seen = new Set();

  for (const original of terms) {
    const { reviewedTranslations, ...source } = original;
    if (reviewedTranslations === undefined) continue;
    const { sourceVersion, editions } = reviewedTranslations ?? {};
    if (source.locale !== 'en' || !source.canonicalKey || seen.has(source.canonicalKey) ||
        sourceVersion !== revisionFingerprint(source) || !editions ||
        Object.keys(editions).length !== companionLocales.length || source.faqs?.length) {
      throw new Error(`Invalid or stale reviewed encyclopedia translations: ${source.route}`);
    }
    seen.add(source.canonicalKey);

    for (const locale of companionLocales) {
      const edition = editions[locale];
      const key = `${locale}:${source.canonicalKey}`;
      const existing = versions.get(key);
      const routePattern = new RegExp(`^/${locale}/encyclopedia/[a-z0-9]+(?:-[a-z0-9]+)*/$`);
      if (!edition || !routePattern.test(edition.route) ||
          (existing ? existing.route !== edition.route : routes.has(edition.route)) ||
          textFields.some(field => typeof edition[field] !== 'string' ||
            (field !== 'usageNotes' && !edition[field].trim())) ||
          edition.seoTitle.length > 100 || edition.seoDescription.length > 250) {
        throw new Error(`Invalid reviewed encyclopedia edition (${locale}): ${source.route}`);
      }

      routes.add(edition.route);
      versions.set(key, {
        ...source,
        ...Object.fromEntries(textFields.map(field => [field, edition[field]])),
        route: edition.route,
        locale,
        sourceRoute: source.route,
        sourceVersion,
        aliases: [],
        imageAlt: '',
      });
    }
  }

  return [...versions.values()];
}
