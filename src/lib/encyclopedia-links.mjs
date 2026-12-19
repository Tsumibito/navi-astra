// Editorial pairs supplement the links chosen in Studio.
const articleTerms = new Map([
  ['/en/blog/how-to-read-nautical-chart-depths/', ['nautical chart', 'depth sounder', 'draught']],
  ['/ru/blog/kak-chitat-glubiny-na-morskoy-karte/', ['nautical chart', 'depth sounder', 'draught']],
  ['/ua/blog/yak-chytaty-hlybyny-na-morskii-karti/', ['nautical chart', 'depth sounder', 'draught']],
  ['/ru/blog/shvartovka-dlya-nachinayuschih-poshagovoe-rukovodstvo/', ['fender']],
  ['/ru/blog/postanovka-yahty-na-yakor-rukovodstvo-dlya-novichkov/', ['anchor chain']],
  ['/ru/blog/katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya/', ['catamaran', 'cockpit']],
  ['/ua/blog/katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya/', ['catamaran']],
  ['/en/blog/katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya/', ['catamaran']],
  ['/ru/blog/shvartovka-lagom-eto-prosto/', ['spring line']],
  ['/ua/blog/shvartovka-lagom-eto-prosto/', ['spring line']],
  ['/en/blog/shvartovka-lagom-eto-prosto/', ['spring line']],
]);

export function editorialSourceForTerm(term) {
  // A standalone Markdown link in a paragraph is an explicit choice of a
  // published article or term for the backlink. Inline citations stay one-way.
  const source = String(term.content ?? '').split(/\r?\n\s*\r?\n/).map((part) => part.trim())
    .map((part) => part.match(/^\[[^\]\n]+\]\((\/(?:ru|ua|en|fr|de)\/(?:blog|encyclopedia)\/[a-z\d-]+\/)\)$/)?.[1])
    .find(Boolean);
  const locale = term.locale === 'uk' ? 'ua' : term.locale;
  return source?.startsWith(`/${locale}/`) && source !== term.route ? source : undefined;
}

function articleMatchesTerm(article, term) {
  return term.locale === article.locale &&
    (articleTerms.get(article.route)?.includes(term.canonicalKey) || editorialSourceForTerm(term) === article.route);
}

export function termsForArticle(terms, article) {
  return terms.filter((term) => articleMatchesTerm(article, term));
}

export function articlesForTerm(posts, term) {
  return posts.filter((post) => articleMatchesTerm(post, term));
}

export function termsLinkingTo(terms, term) {
  return terms.filter((candidate) => candidate.locale === term.locale && editorialSourceForTerm(candidate) === term.route);
}

export function termsForTag(terms, tag) {
  return terms
    .filter((term) => term.locale === tag.locale && term.relatedTags?.some(({ route }) => route === tag.route))
    .sort((a, b) => a.term.localeCompare(b.term, tag.locale));
}
