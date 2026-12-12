import imageAliases from '../data/editorial-image-aliases.json' with { type: 'json' };

// Normalize legacy Studio links to their canonical public routes.
const legacyContentPaths = [
  ['/en/blog/a-day-on-the-boat-a-detailed-guide-for-beginners/', '/en/blog/den-na-yahte-podrobnyy-gayd-dlya-novichkov/'],
  ['/en/blog/popular-types-of-mooring-for-safe-docking-sailing-yachts/', '/en/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
  ['/ua/blog/popular-vidy-shvartovok-dlya-bezopasnoyi-stoyanky-parusnyh-yaht/', '/ua/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
  ['/ru/blog/vidy-parusnyh-yaht-raznovidnosti-i-otlichiya/', '/ru/blog/vidy-parusnyh-yaht---raznovidnosti-i-otlichiya/'],
  ['/ru/tags/obuchenie-yahtingu/', '/ru/tags/sailing-training/'],
  ['/ru/tags/parusnye-yahty/', '/ru/tags/sailing-yachts/'],
  ['/ru/tags/yahting-dlya-nachinayushih/', '/ru/tags/yachting-for-beginners/'],
  ['/en/blog/captain-or-skipper-what-s-the-difference-unlocking-the-secrets-of-yacht-certification/', '/en/blog/kapitan-ili-shkiper-v-chem-otlichie-raskryvaem-sekrety-yahtennoy-sertifikatsii/'],
  ['/en/blog/popular-types-of-moorings-for-safe-mooring-of-sailing-yachts/', '/en/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
  ['/en/blog/seasickness-on-a-yacht-how-to-overcome-motion-sickness-and-enjoy-your-voyage/', '/en/blog/morskaya-bolezn/'],
  ['/en/blog/types-of-sailing-yachts-classification-varieties-and-tips-for-choosing-the-perfect-boat/', '/en/blog/vidy-parusnyh-yaht---raznovidnosti-i-otlichiya/'],
  ['/ru/blog/kak-razobratsya-v-osobennostyah-raznyh-konstrukciy-kilya-parusnoy-yahty/', '/ru/blog/vidy-kiley-parusnoy-yahty-kak-razobratsya/'],
  ['/ru/tags/meteorologiya/', '/ru/tags/meteorology/'],
  ['/ru/tags/morskaya-terminologiya/', '/ru/tags/nautical-terminology/'],
  ['/ru/tags/teoriya-yahtinga/', '/ru/tags/sailing-theory/'],
  ['/ru/tags/upravlenie-yahtoj/', '/ru/tags/yacht-handling/'],
  ['/ua/blog/populyarni-vidi-shvartovok-dlya-bezpechnoyi-stoyanki-vitrilnih-yaht/', '/ua/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/'],
  ['/ua/blog/sho-take-katabatichnij-viter-i-chim-vin-nebezpechnij-dlya-yahtsmeniv/', '/ua/blog/chto-takoe-katabaticheskiy-veter-i-chem-on-opasen-dlya-yahtsmenov/'],
  ['/ua/blog/sho-take-yahting-i-yak-virushiti-v-yahtovu-podorozh/', '/ua/blog/chto-takoe-yahting/'],
  ['/ua/blog/vidi-vitrilnih-yaht-riznovidi-ta-vidminnosti-klasifikaciya-yaht/', '/ua/blog/vidy-parusnyh-yaht---raznovidnosti-i-otlichiya/'],
  ['/ua/blog/vidi-yahtovih-prav-i-shkiperskih-sertifikativ-yak-stati-kapitanom-i-vzyati-yahtu-v-orendu-v-bud-yakij-tochci-svitu/', '/ua/blog/vidy-yahtennyh-prav-i-shkiperskih-sertifikatov-kak-pravilno-vybrat-kurs-obucheniya/'],
  ['/ua/blog/yahtova-terminologiya-dlya-chajnikiv-77-sliv-yaki-potribno-znati-pered-podorozhzhyu-na-yahti/', '/ua/blog/yahtennaya-terminologiya-dlya-chaynikov-77-slov-kotorye-nuzhno-znat-pered-puteshestviem-na-yahte/'],
  ['/ua/tags/shvartuvannya/', '/ua/tags/mooring/'],
  ['/ua/tags/vitrilnij-sport/', '/ua/tags/sailing-sport/'],
  ['/ua/tags/yakirna-stoyanka/', '/ua/tags/anchoring/'],
];

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function safeHref(value = '', knownRoutes) {
  const href = String(value).trim();
  if (!/^(?:https?:\/\/|mailto:|tel:|\/|#)/i.test(href)) return '#';
  if (/^(?:mailto:|tel:|#)/i.test(href)) return href;
  try {
    const url = new URL(href, 'https://navi.training');
    if (!['navi.training', 'www.navi.training'].includes(url.hostname)) return href;
    if (url.pathname !== '/' && !url.pathname.endsWith('/') && !/\/[^/]+\.[a-z0-9]+$/i.test(url.pathname)) {
      url.pathname += '/';
    }
    const result = `${url.pathname}${url.search}${url.hash}`;
    if (knownRoutes && ['navi.training', 'www.navi.training'].includes(url.hostname) && !knownRoutes.has(url.pathname)) {
      return null;
    }
    if (href.startsWith('/')) return result;
    url.protocol = 'https:';
    url.hostname = 'navi.training';
    return url.href;
  } catch {
    return href;
  }
}

export function renderLexical(node, options = {}) {
  if (!node) return '';
  if (node.format === 'markdown') {
    const html = options.knownRoutes ? node.filtered : node.html;
    const links = legacyContentPaths.reduce((content, [from, to]) => content.replaceAll(`href="${from}"`, `href="${to}"`), html ?? '');
    return links.replace(/<(?:img|source)\b[^>]*>/gi, tag =>
      tag.replace(/https:\/\/[^\s"'<>]+/g, url => imageAliases[url] ?? url));
  }
  if (node.root) return renderLexical(node.root, options);
  if (Array.isArray(node)) return node.map((child) => renderLexical(child, options)).join('');
  if (node.type === 'text') {
    let value = escapeHtml(node.text || '');
    if (node.format & 1) value = `<strong>${value}</strong>`;
    if (node.format & 2) value = `<em>${value}</em>`;
    if (node.format & 8) value = `<u>${value}</u>`;
    if (node.format & 16) value = `<code>${value}</code>`;
    return value;
  }
  const children = renderLexical(node.children || [], options);
  if (node.type === 'root') return children;
  if (node.type === 'paragraph') return `<p>${children}</p>`;
  if (node.type === 'heading') {
    const tag = ['h2', 'h3', 'h4'].includes(node.tag) ? node.tag : 'h2';
    return `<${tag}>${children}</${tag}>`;
  }
  if (node.type === 'quote') return `<blockquote>${children}</blockquote>`;
  if (node.type === 'list') return `<${node.tag === 'ol' ? 'ol' : 'ul'}>${children}</${node.tag === 'ol' ? 'ol' : 'ul'}>`;
  if (node.type === 'listitem') return `<li>${children}</li>`;
  if (node.type === 'link' || node.type === 'autolink') {
    const safe = safeHref(node.fields?.url || node.url, options.knownRoutes);
    if (!safe) return children;
    const href = escapeHtml(safe);
    return `<a href="${href}">${children}</a>`;
  }
  if (node.type === 'linebreak') return '<br>';
  if (node.type === 'upload') {
    const v = node.value || {};
    const sizes = v.sizes || {};
    const src = sizes.post?.url || sizes.card?.url || sizes.og?.url || v.url || v.thumbnailURL;
    if (!src) return '';
    const candidates = [sizes.card, sizes.post, { url: v.url, width: v.width }]
      .filter(Boolean)
      .filter((s) => s.url && s.width)
      .filter((s, i, a) => a.findIndex((x) => x.url === s.url) === i)
      .sort((a, b) => a.width - b.width);
    const srcSet = candidates.map((s) => `${escapeHtml(s.url)} ${s.width}w`).join(', ');
    const sizesAttr = '(max-width: 760px) 100vw, 760px';
    const alt = escapeHtml(v.alt || '');
    const w = v.width ? ` width="${v.width}"` : '';
    const h = v.height ? ` height="${v.height}"` : '';
    const isLocal = (url) => url.startsWith('/') && !url.startsWith('//');
    const toWebp = (url) => /\.(jpe?g|png)$/i.test(url) ? `${url}.webp` : url;
    const webpCandidates = candidates
      .filter((s) => isLocal(s.url) && /\.(jpe?g|png)$/i.test(s.url))
      .map((s) => ({ url: toWebp(s.url), width: s.width }));
    const webpSrcSet = webpCandidates.map((s) => `${escapeHtml(s.url)} ${s.width}w`).join(', ');
    if (!webpSrcSet) return `<figure><img src="${escapeHtml(src)}" alt="${alt}"${w}${h} loading="lazy" decoding="async"${srcSet ? ` srcset="${srcSet}" sizes="${sizesAttr}"` : ''} /></figure>`;
    return `<figure><picture><source srcset="${webpSrcSet}"${srcSet ? ` sizes="${sizesAttr}"` : ''} type="image/webp" /><img src="${escapeHtml(src)}" alt="${alt}"${w}${h} loading="lazy" decoding="async"${srcSet ? ` srcset="${srcSet}" sizes="${sizesAttr}"` : ''} /></picture></figure>`;
  }
  return children;
}

export function lexicalText(value) {
  const visit = (node) => {
    if (!node) return '';
    if (node.format === 'markdown') return node.text;
    if (node.root) return visit(node.root);
    if (Array.isArray(node)) return node.map(visit).join(' ');
    if (node.type === 'text') return node.text || '';
    return visit(node.children || []);
  };
  return visit(value).replace(/\s+/g, ' ').trim();
}
