import {pageChecks} from './page-check-cache.mjs';
import { registered, checkLocal } from './media-index.mjs';
import { htmlLanguage, siteLocales } from '../src/lib/site-locales.mjs';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { normalizeRoute, classify } from './catalog-routes.mjs';
import { generateSitemapUrls } from './generate-sitemap.mjs';
import { auditEditorialIllustrations } from './audit-editorial-illustrations.mjs';
import { tagGuides } from '../src/data/tag-guides.mjs';
import { tagStudyGuides } from '../src/data/tag-study-guides.mjs';
import { auditPublishedLocations, loadLocationCatalogue, reviewLocationPlan } from './location-catalogue.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const distRoot = join(root, 'dist');
const maxCloudflareFileSize = 25 * 1024 * 1024;

const walk = async (directory) => {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if(directory===distRoot && entry.name.startsWith('pagefind') && entry.isDirectory())continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
};

function distRoute(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'/index.html'.length)}/`;
  if (rel.endsWith('.html')) return `/${rel}`;
  return null;
}

function localeFromRoute(route) {
  const first = route.split('/').filter(Boolean)[0];
  return siteLocales.find(code => code === first) ?? 'ru';
}

function visibleHtml(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<!--([\s\S]*?)-->/g, '');
}

export function validateCanonical(html, route) {
  const errors = [];
  const canonicalMatches = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  const expectedCanonical = route === '/' ? 'https://navi.training/' : `https://navi.training${route.replace(/\/$/, '')}/`;
  if (canonicalMatches.length !== 1 || canonicalMatches[0]?.[1] !== expectedCanonical) {
    errors.push(`Invalid canonical: ${route}`);
  }

  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
  const searchMetadata = [...head.matchAll(/<(?:link|meta)\b[^>]*(?:canonical|alternate|og:url)[^>]*>/gi)]
    .map((match) => match[0])
    .join('\n');
  if (/__astro_collection_retry=/.test(searchMetadata)) errors.push(`Retry query leaked into metadata: ${route}`);
  return errors;
}

export function validateMissingRoutes(expectedSet, distSet) {
  const errors = [];
  for (const route of expectedSet) {
    if (!distSet.has(route)) {
      const file = route === '/' ? 'index.html' : `${route.replace(/^\//, '').replace(/\/$/, '')}/index.html`;
      errors.push(`Missing build route: ${file}`);
    }
  }
  return errors;
}

export function validateJsonLd(html, route) {
  const errors = [];
  if (!/type="application\/ld\+json"/.test(html)) {
    errors.push(`Missing JSON-LD: ${route}`);
  } else {
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(match[1]); }
      catch { errors.push(`Invalid JSON-LD: ${route}`); }
    }
  }
  return errors;
}

export function validateTagCards(actual, expected, route) {
  if (actual !== expected) {
    return [`Tag card count mismatch: ${route} (actual ${actual}, expected ${expected})`];
  }
  return [];
}

function validateTagCollection(html, route, language, listedRoutes) {
  const errors = [];
  const canonical = `https://navi.training${route}`;
  if ((visibleHtml(html).match(/<h1[\s>]/g) || []).length !== 1) errors.push(`Tag needs one H1: ${route}`);
  if (!/<title>[^<]+<\/title>/.test(html) || !/<meta name="description" content="[^"]+"/.test(html)) {
    errors.push(`Incomplete tag title or description: ${route}`);
  }
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (!ld) return [...errors, `Missing tag structured data: ${route}`];
  let schema;
  try { schema = JSON.parse(ld); }
  catch { return [...errors, `Invalid tag structured data: ${route}`]; }
  const collection = schema['@graph']?.find((node) => node['@type'] === 'CollectionPage') ?? schema;
  if (collection['@type'] !== 'CollectionPage' || collection.url !== canonical || collection.inLanguage !== language) {
    errors.push(`Invalid tag collection identity: ${route}`);
  }
  const items = collection.mainEntity?.itemListElement ?? [];
  if (items.length !== listedRoutes.length || (listedRoutes.length > 0 && (
    collection.mainEntity?.['@type'] !== 'ItemList' || collection.mainEntity.numberOfItems !== items.length ||
    items.some((item, index) => item['@type'] !== 'ListItem' || item.position !== index + 1 ||
      item.url !== `https://navi.training${listedRoutes[index]}` || !item.name)
  ))) errors.push(`Tag ItemList differs from visible cards: ${route}`);
  if (schema['@graph']) {
    const breadcrumb = schema['@graph'].find((node) => node['@type'] === 'BreadcrumbList');
    const pageLocale = localeFromRoute(route);
    const expected = [`https://navi.training/${pageLocale}/tags/`, canonical];
    if (!breadcrumb || collection.breadcrumb?.['@id'] !== breadcrumb['@id'] ||
      breadcrumb.itemListElement?.length !== expected.length ||
      breadcrumb.itemListElement.some((item, index) => item.position !== index + 1 || !item.name || item.item !== expected[index])) {
      errors.push(`Invalid tag breadcrumbs: ${route}`);
    }
  }
  return errors;
}

export function validateEnSailingTraining(cards) {
  if (cards == null || cards === 0) {
    return ['English sailing-training has no article cards'];
  }
  return [];
}

function validatePage(html, route, size) {
  const errors = [];
  const locale = localeFromRoute(route);

  if (size >= maxCloudflareFileSize) errors.push(`Cloudflare 25 MiB limit exceeded: ${route}`);
  if (!/<title>.+?<\/title>/s.test(html)) errors.push(`Missing title: ${route}`);
  if (!/<meta name="description" content=".+?"/s.test(html)) errors.push(`Missing description: ${route}`);

  errors.push(...validateCanonical(html, route));
  for (const [, path] of html.matchAll(/(?:["'\s,]|^)(\/media\/[^\s"'?#,<>]+\.(?:avif|webp|jpe?g|png))(?=["'?#,\s<])/gi)) {
    if (!registered(path)) errors.push('Unknown R2 image: ' + route + ' → ' + path);
  }

  if (/jquery-latest\.min\.js/.test(html)) errors.push(`Legacy jQuery leaked into output: ${route}`);

  const htmlWithoutSocialImages = html.replace(/<meta[^>]*(?:property="og:image"|name="twitter:image")[^>]*>/g, '');
  if (/https:\/\/navi\.training\/(?:assets|cgi)\//.test(htmlWithoutSocialImages)) {
    errors.push(`Production-domain asset dependency: ${route}`);
  }

  errors.push(...validateJsonLd(html, route));

  if (/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/.test(html)) {
    errors.push(`Indexable page is noindex: ${route}`);
  }

  if (!new RegExp(`<html lang="${htmlLanguage(locale)}(?:-[^"]+)?"`).test(html)) {
    errors.push(`Wrong HTML language for ${locale}: ${route}`);
  }

  const type = classify(route);
  const visible = html;
  if ((type === 'service' || type === 'campaign') && visible.includes('/navi-runtime.js')) {
    errors.push(`Native service/campaign includes runtime: ${route}`);
  }

  if (/^\/(ru|ua|en)\/blog\/.+\/$/.test(route)) {
    for (const hreflang of ['ru', 'uk', 'en', 'x-default']) {
      if (!new RegExp(`hreflang="${hreflang}"`).test(html)) {
        errors.push(`Missing ${hreflang} hreflang: ${route}`);
      }
    }
  }

  if (/^\/(ru|ua|en)\/encyclopedia\/.+\/$/.test(route)) {
    for (const hreflang of ['ru', 'uk', 'en', 'x-default']) {
      if (!new RegExp(`hreflang="${hreflang}"`).test(html)) {
        errors.push(`Missing ${hreflang} encyclopedia hreflang: ${route}`);
      }
    }
  }

  return errors;
}

function canonicalFooter(html) {
  return html.match(/<footer class="navi-evo-footer"[\s\S]*?<\/footer>/)?.[0]
    .replace(/>\s+</g, '><')
    .replace(/\s+/g, ' ');
}

async function runValidation() {
  const errors = [];
  const expectedUrls = await generateSitemapUrls();
  const expectedSet = new Set(expectedUrls);

  const sitemapXml = await readFile(join(root, 'public/sitemap.xml'), 'utf8');
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => normalizeRoute(match[1]));
  const sitemapSet = new Set(sitemapUrls);

  for (const route of expectedUrls) {
    if (!sitemapSet.has(route)) errors.push(`Missing sitemap route: ${route}`);
  }
  for (const route of sitemapUrls) {
    if (!expectedSet.has(route)) errors.push(`Sitemap contains non-indexable URL: ${route}`);
  }

  const distFiles = (await walk(distRoot)).filter((file) => file.endsWith('.html'));
  const distRoutes = new Map();
  for (const file of distFiles) {
    const route = distRoute(relative(distRoot, file));
    if (route) distRoutes.set(route, file);
  }
  const distSet = new Set(distRoutes.keys());

  errors.push(...validateMissingRoutes(expectedSet, distSet));
  const illustrations = await auditEditorialIllustrations();
  errors.push(...illustrations.problems);
  if (illustrations.legacy.length) {
    console.log(`Editorial illustration audit: ${illustrations.pages} pages, ${illustrations.legacy.length} existing gaps. Run npm run audit:illustrations for affected URLs.`);
  }


  const { maps, plan } = await loadLocationCatalogue(new URL('../dist/', import.meta.url));
  errors.push(...auditPublishedLocations(maps, plan));
  reviewLocationPlan(plan.candidates, maps.en);
  for (const point of Object.values(maps).flat()) {
    if (!distSet.has(normalizeRoute(point.href))) errors.push(`Missing catalogue page: ${point.href}`);
  }

  const stats = { pages: distFiles.length, posts: 0, ru: 0, ua: 0, en: 0, fr: 0, de: 0, jsonLd: 0 };

  const checks=await pageChecks('html');
  await checks.run(expectedUrls.filter(route=>distRoutes.has(route)).map(route=>[route,distRoutes.get(route)]),
    (html,route,size)=>({ld:html.includes('type="application/ld+json"'),issues:validatePage(html,route,size)}),
    ({ld,issues},route)=>{
      if(ld) stats.jsonLd++;
      stats[localeFromRoute(route)]++;
      errors.push(...issues);
    });
  if(!errors.length) await checks.save();

  for (const locale of ['ru', 'ua', 'en']) {
    const school = await readFile(join(distRoot, locale, 'sailing-school', 'index.html'), 'utf8');
    const delivery = await readFile(join(distRoot, locale, 'yacht-delivery', 'index.html'), 'utf8');
    if (!canonicalFooter(school) || canonicalFooter(school) !== canonicalFooter(delivery)) {
      errors.push(`Shared footer mismatch: ${locale}/sailing-school vs ${locale}/yacht-delivery`);
    }
    if ((delivery.match(/astro-photo-strip__image/g) || []).length < 12) {
      errors.push(`Missing shared photo strip: ${locale}/yacht-delivery`);
    }
  }

  for (const locale of ['ru', 'ua', 'en']) {
    const teamIndex = await readFile(join(distRoot, locale, 'team', 'index.html'), 'utf8');
    if (!/<h1[^>]*>/.test(teamIndex)) errors.push(`Missing team index heading: ${locale}`);
    const blogIndex = await readFile(join(distRoot, locale, 'blog', 'index.html'), 'utf8');
    if (!/<h1[^>]*>/.test(blogIndex)) errors.push(`Missing blog index heading: ${locale}`);
  }

  const payloadContent = JSON.parse(await readFile(join(root, 'src/data/payload-content.json'), 'utf8'));

  for (const author of payloadContent.entries.filter((entry) => entry.kind === 'author')) {
    const authorHtml = await readFile(join(distRoot, author.route, 'index.html'), 'utf8');
    if (visibleHtml(authorHtml).includes('undefined')) errors.push(`Undefined value in team profile: ${author.route}`);
    if (!/"@type":"ProfilePage"/.test(authorHtml)) errors.push(`Missing ProfilePage JSON-LD: ${author.route}`);
    if (!/<h1[^>]*>/.test(authorHtml)) errors.push(`Missing team profile heading: ${author.route}`);
  }

  for (const post of payloadContent.entries.filter((entry) => entry.kind === 'post')) {
    const postHtml = await readFile(join(distRoot, post.route, 'index.html'), 'utf8');
    if (visibleHtml(postHtml).includes('undefined')) errors.push(`Undefined value in blog post: ${post.route}`);
    if (!/"@type":(?:"BlogPosting"|\[[^\]]*"BlogPosting")/.test(postHtml)) {
      errors.push(`Missing BlogPosting JSON-LD: ${post.route}`);
    }
    if (!/<h1[^>]*>/.test(postHtml)) errors.push(`Missing blog post heading: ${post.route}`);
    if (!/<title>[^<]+<\/title>/.test(postHtml)) errors.push(`Missing blog post title: ${post.route}`);
    if (!/<meta name="description"/.test(postHtml)) errors.push(`Missing blog post description: ${post.route}`);
    stats.posts++;
  }

  for (const term of payloadContent.encyclopedia || []) {
    const termHtml = await readFile(join(distRoot, term.route, 'index.html'), 'utf8');
    if (!/type="application\/ld\+json"[^>]*>[\s\S]*?"@type":"DefinedTerm"/.test(termHtml)) {
      errors.push(`Missing encyclopedia DefinedTerm JSON-LD: ${term.route}`);
    }
    if (!/<aside class="reading"[^>]*>[\s\S]*?<a href="\/(?:ru|ua|en)\/blog\//.test(termHtml)) {
      errors.push(`Missing encyclopedia recommended article: ${term.route}`);
    }
  }

  for (const entry of payloadContent.entries.filter((item) => item.kind === 'post' && item.faqs?.length)) {
    const faqHtml = await readFile(join(distRoot, entry.route, 'index.html'), 'utf8');
    const visible = faqHtml;
    if (!visible.includes('class="navi-payload-faq"')) errors.push(`Missing Payload FAQ block: ${entry.route}`);
    const renderedFaqs = (visible.match(/<details class="navi-payload-faq__item"/g) || []).length;
    if (renderedFaqs < entry.faqs.length) {
      errors.push(`Missing Payload FAQ items: ${entry.route} (${renderedFaqs}/${entry.faqs.length})`);
    }
    if (!/"@type":"FAQPage"/.test(visible)) errors.push(`Missing FAQPage JSON-LD: ${entry.route}`);
  }

  for (const locale of ['ru', 'ua', 'en']) {
    const faqHtml = await readFile(join(distRoot, locale, 'sailing-school', 'index.html'), 'utf8');
    const visible = faqHtml;
    const triggerCount = (visible.match(/class="navi-faq__item"/g) || []).length;
    const answerCount = (visible.match(/class="navi-faq__answer"/g) || []).length;
    if (triggerCount < 4 || triggerCount !== answerCount) errors.push(`Incomplete ${locale.toUpperCase()} sailing-school FAQ: ${answerCount}/${triggerCount}`);
  }

  for (const locale of ['ru', 'ua', 'en']) {
    const schoolHtml = await readFile(join(distRoot, locale, 'sailing-school', 'index.html'), 'utf8');
    const visibleSchool = schoolHtml;
    const schoolPosts = (visibleSchool.match(new RegExp(`href="/${locale}/blog/`, 'g')) || []).length;
    if (schoolPosts < 3) errors.push(`Missing ${locale.toUpperCase()} sailing-school article cards: ${schoolPosts}/3`);
  }

  for (const locale of ['ru', 'ua']) {
    const courseHtml = await readFile(join(distRoot, locale, 'inshore-skipper-sail', 'index.html'), 'utf8');
    const visibleCourse = courseHtml;
    const coursePanels = (visibleCourse.match(/class="in-program__panel"/g) || []).length;
    if (coursePanels < 2) errors.push(`Incomplete ${locale.toUpperCase()} course programme tabs: ${coursePanels}/2`);
    if (!visibleCourse.includes('data-program-panel="practice"')) errors.push(`Missing ${locale.toUpperCase()} sea-practice programme`);
  }

  // The school does not present ISSA branding or specimen cards as a course outcome.
  for (const locale of ['ru', 'ua', 'en', 'fr', 'de']) {
    for (const slug of ['sailing-school', 'inshore-skipper-sail']) {
      const html = await readFile(join(distRoot, locale, slug, 'index.html'), 'utf8');
      if (/data-payload-certificate=|issa-logotype/i.test(html)) errors.push(`Misleading certificate branding: /${locale}/${slug}/`);
    }
  }

  let enSailingTrainingCards = null;
  const tagEntries = payloadContent.entries.filter((entry) => entry.kind === 'tag');
  for (const tag of tagEntries) {
    const tagFile = join(distRoot, tag.route.replace(/^\/+|\/+$/g, ''), 'index.html');
    const tagHtml = await readFile(tagFile, 'utf8');
    const visibleTag = visibleHtml(tagHtml);
    const cards = [...visibleTag.matchAll(/<article class="navi-blog-card"[^>]*>\s*<a href="([^"]+)"/g)].map((match) => match[1]);
    const slug = tag.route.split('/').filter(Boolean).at(-1);
    const guide = tagGuides[slug];
    const expected = guide?.posts?.length ?? tagStudyGuides[slug]?.posts.length ?? payloadContent.entries
      .filter((e) => e.kind === 'post' && e.locale === tag.locale && (e.tags || []).some((t) => t?.value?.id === tag.id))
      .length;
    errors.push(...validateTagCards(cards.length, expected, tag.route));
    errors.push(...validateTagCollection(tagHtml, tag.route, tag.locale, cards));
    for (const translation of tagEntries.filter((candidate) => candidate.id === tag.id)) {
      if (!tagHtml.includes(`hreflang="${translation.locale}" href="https://navi.training${translation.route}"`)) {
        errors.push(`Missing tag hreflang ${translation.locale}: ${tag.route}`);
      }
    }
    if (tag.locale === 'en' && Number(tag.id) === 33) enSailingTrainingCards = cards.length;
  }
  for (const locale of ['ru', 'ua', 'en']) {
    const html = await readFile(join(distRoot, locale, 'tags', 'index.html'), 'utf8');
    const cards = [...visibleHtml(html).matchAll(/<a class="tag-card" href="([^"]+)"/g)].map((match) => match[1]);
    errors.push(...validateTagCollection(html, `/${locale}/tags/`, locale === 'ua' ? 'uk' : locale, cards));
  }
  errors.push(...validateEnSailingTraining(enSailingTrainingCards));

  for (const required of ['sitemap.xml', 'sitemap.xsl', 'robots.txt', '_headers', '_redirects', 'navi-runtime.css']) {
    try { await stat(join(distRoot, required)); }
    catch { errors.push(`Missing Cloudflare output file: ${required}`); }
  }

  try { await stat(join(distRoot, 'navi-runtime.js')); errors.push('dist/navi-runtime.js should not exist'); }
  catch {}

  for (const route of ['404.html', 'ru/thank-you-page/index.html', 'ua/thank-you-page/index.html', 'en/thank-you-page/index.html', 'ru/payment-issue/index.html', 'ua/payment-issue/index.html', 'en/payment-issue/index.html']) {
    try {
      const html = await readFile(join(distRoot, route), 'utf8');
      if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) errors.push(`Missing noindex: ${route}`);
      if (!/<h1[\s>]/.test(html)) errors.push(`Missing status-page heading: ${route}`);
    } catch {
      errors.push(`Missing status route: ${route}`);
    }
  }

  for (const route of ['ru/charter-for-dummies', 'ua/charter-for-dummies', 'ru/yahting-dlya-vseh']) {
    const html = await readFile(join(distRoot, route, 'index.html'), 'utf8');
    if (/navi-evo-menu/.test(html)) errors.push(`Standalone campaign received shared menu: ${route}`);
    if (/<footer data-evo-footer/.test(html)) errors.push(`Standalone campaign kept snapshot footer: ${route}`);
  }

  for (const locale of ['ru', 'ua', 'en']) {
    if (sitemapUrls.includes(`/${locale}/payment-issue/`)) errors.push(`Payment issue leaked into sitemap: ${locale}`);
  }

  for (const locale of ['ru', 'ua', 'en']) {
    const charterHtml = await readFile(join(distRoot, locale, 'charter', 'index.html'), 'utf8');
    const visibleGrid = charterHtml.match(/<sailing-destination-grid[^>]*>([\s\S]+?)<template\b/)?.[1] ?? '';
    if ((visibleGrid.match(/class="atlas-card atlas-card--photo"/g) || []).length !== 9) {
      errors.push(`Charter destination photo cards are incomplete: ${locale}`);
    }
  }

  if (errors.length) {
    console.error(`Validation failed (${errors.length}):\n${errors.join('\n')}`);
    process.exit(1);
  }

  console.log('Navi Astro validation passed:', stats);
}

async function main() {
  await checkLocal('dist');
  await runValidation();
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
