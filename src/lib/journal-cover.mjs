// Studio creates text-only editions. Keep the diagram cover on the article,
// journal cards and social previews until a cover is supplied by Studio.
const depthCovers = {
  en: ['en', 'How to read nautical chart depths and tidal heights', 'A yacht drawing 1.8 m has 1.5 m below the keel in 3.3 m of water'],
  ru: ['ru', 'Как читать глубины на морской карте и учитывать прилив', 'При осадке яхты 1,8 м и глубине 3,3 м под килем остаётся 1,5 м'],
  uk: ['ua', 'Як читати глибини на морській карті й враховувати приплив', 'За осадки яхти 1,8 м і глибини 3,3 м під кілем залишається 1,5 м'],
};

export function withJournalCover(row) {
  if (row.kind !== 'post' || row.id !== 1000135 || !depthCovers[row.locale]) return row;
  const [language, title, alt] = depthCovers[row.locale];
  return {
    ...row,
    seo: { title, ...row.seo },
    image: row.image ?? { url: '/media/chart-depths/' + language + '-0.webp', width: 1440, height: 864 },
    imageAlt: row.imageAlt || (row.image ? row.name : alt),
  };
}
