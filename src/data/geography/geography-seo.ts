import type { PilotLocale } from './saronic-guide';

type Link = { href: string; title: string };
type Photo = { jpg: string; alt: string; widths: readonly number[] };
type Options = {
  locale: PilotLocale;
  canonical: string;
  title: string;
  description: string;
  photo?: Photo;
  parent?: Link;
  topic?: { name: string };
  links?: readonly Link[];
};

const absolute = (href: string, canonical: string) => new URL(href, canonical).href;

export function geographySocialCard(photo: Photo) {
  return {
    src: photo.jpg,
    alt: photo.alt,
    type: photo.jpg.endsWith('.webp') ? 'image/webp' : 'image/jpeg',
    width: photo.widths.at(-1),
  };
}

export function geographyStructuredData({ locale, canonical, title, description, photo, parent, topic, links }: Options) {
  const pageId = `${canonical}#webpage`;
  const breadcrumbId = `${canonical}#breadcrumbs`;
  const listId = `${canonical}#guide-list`;
  const graph: Record<string, unknown>[] = [{
    '@type': links ? 'CollectionPage' : 'WebPage',
    '@id': pageId,
    url: canonical,
    name: title,
    description,
    inLanguage: locale === 'ua' ? 'uk' : locale,
    ...(photo ? { primaryImageOfPage: { '@type': 'ImageObject', contentUrl: absolute(photo.jpg, canonical), caption: photo.alt } } : {}),
    ...(parent ? { breadcrumb: { '@id': breadcrumbId } } : {}),
    ...(topic ? { about: { '@type': 'Place', name: topic.name } } : {}),
    ...(links ? { mainEntity: { '@id': listId } } : {}),
  }];
  if (parent) graph.push({
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: parent.title, item: absolute(parent.href, canonical) },
      { '@type': 'ListItem', position: 2, name: title, item: canonical },
    ],
  });
  if (links) graph.push({
    '@type': 'ItemList',
    '@id': listId,
    numberOfItems: links.length,
    itemListElement: links.map(({ href, title }, index) => ({
      '@type': 'ListItem', position: index + 1, name: title, url: absolute(href, canonical),
    })),
  });
  return { '@context': 'https://schema.org', '@graph': graph };
}
