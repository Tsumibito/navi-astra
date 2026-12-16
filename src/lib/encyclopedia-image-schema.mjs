export function encyclopediaImageSchema(canonical, figures) {
  if (!figures.length) return null;
  const images = figures.map((figure) => ({
    '@type': 'ImageObject',
    contentUrl: new URL(figure.src, canonical).href,
    description: figure.alt,
    caption: figure.caption,
    width: figure.width,
    height: figure.height,
    ...(figure.credit?.creator ? { creator: figure.credit.creator } : {}),
    ...(figure.credit?.copyrightNotice ? { copyrightNotice: figure.credit.copyrightNotice } : {}),
    ...(figure.credit?.acquireLicensePage ? { acquireLicensePage: figure.credit.acquireLicensePage } : {}),
    ...(figure.credit ? { license: figure.credit.license, creditText: figure.credit.name } : {}),
  }));
  return { '@type': 'WebPage', url: canonical, primaryImageOfPage: images[0], image: images };
}
