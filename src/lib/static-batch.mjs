// Keep a real rendered control page per template and locale, even on cache hits.
/**
 * @template T
 * @param {T[]} paths
 * @param {string} group
 * @returns {T[]}
 */
export function renderBatch(paths, group) {
  const reuse = process.env.NAVI_REUSE_HTML?.split(',') ?? [];
  if (!reuse.includes(group === 'localized' ? 'locations' : group)) return paths;
  const seen = new Set();
  return paths.filter(({params}) => {
    if (group === 'localized' && !/^\/?sailing-regions\/locations\//.test(params.localized)) return true;
    const locale = params.locale || 'ru';
    if (seen.has(locale)) return false;
    seen.add(locale);
    return true;
  });
}
