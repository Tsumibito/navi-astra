import { searchKey } from './encyclopedia-index.mjs';

const latin = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  ґ: 'g',
  д: 'd',
  е: 'e',
  є: 'ye',
  ж: 'zh',
  з: 'z',
  и: 'i',
  і: 'i',
  ї: 'yi',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'sch',
  ъ: '',
  ы: 'y',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
};
export function placeKey(text) {
  return searchKey(
    text
      .toLowerCase()
      .replace(/ı/g, 'i')
      .replace(/ø/g, 'o')
      .replace(/ł/g, 'l')
      .replace(/[а-яёіїєґ]/gu, (c) => latin[c] ?? 'e')
      .normalize('NFD')
      .replace(/\p{M}/gu, ''),
  );
}

export function preparePlaces(rows, path) {
  const page = rows.findIndex((p) => p.href === path);
  // A leaf page uses its enclosing area. An overview uses its own descendants.
  const current = rows[page];
  const scope =
    current && (['region', 'basin'].includes(current.kind) || rows.some((p) => p.in.includes(page)))
      ? page
      : current?.in[0];
  return rows
    .filter((p) => p.href !== path)
    .map((p) => ({
      href: p.href,
      title: p.title,
      harbour: p.kind === 'harbour',
      local: path.includes('/marina-networks/')
        ? Boolean(p.network?.startsWith(path))
        : scope == null || p.in.includes(scope),
      context: [p.district, ...p.in.map((i) => rows[i].title)].filter(Boolean).slice(0, 2).join(' · '),
      names: [...new Set([p.title, ...p.aliases, p.href.split('/').at(-2)].map(placeKey))],
    }));
}

export function findPlaces(entries, query) {
  const q = placeKey(query);
  const local = [],
    other = [];
  if (q.length >= 2)
    for (const entry of entries) {
      let score = Infinity;
      for (const name of entry.names) {
        const i = name.indexOf(q);
        if (i >= 0) score = Math.min(score, name === q ? 0 : i === 0 ? 1 : name[i - 1] === ' ' ? 2 : 3);
      }
      if (Number.isFinite(score)) (entry.local ? local : other).push({ ...entry, score });
    }
  for (const list of [local, other])
    list.sort(
      (a, b) => a.score - b.score || Number(b.harbour) - Number(a.harbour) || a.title.localeCompare(b.title),
    );
  return [local, other];
}
