// Editorial pairs. Both routes are resolved from the release snapshot.
const articleTerms = new Map([
  ['/ru/blog/shvartovka-dlya-nachinayuschih-poshagovoe-rukovodstvo/', 'fender'],
  ['/ru/blog/postanovka-yahty-na-yakor-rukovodstvo-dlya-novichkov/', 'anchor chain'],
  ['/ru/blog/katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya/', 'cockpit'],
  ['/ru/blog/shvartovka-lagom-eto-prosto/', 'spring line'],
  ['/ua/blog/shvartovka-lagom-eto-prosto/', 'spring line'],
  ['/en/blog/shvartovka-lagom-eto-prosto/', 'spring line'],
]);

export function termsForArticle(terms, article) {
  const key = articleTerms.get(article.route);
  return key ? terms.filter((term) => term.locale === article.locale && term.canonicalKey === key) : [];
}

export function articlesForTerm(posts, term) {
  return posts.filter((post) => post.locale === term.locale && articleTerms.get(post.route) === term.canonicalKey);
}

export function termsForTag(terms, tag) {
  return terms
    .filter((term) => term.locale === tag.locale && term.relatedTags?.some(({ route }) => route === tag.route))
    .sort((a, b) => a.term.localeCompare(b.term, tag.locale));
}
