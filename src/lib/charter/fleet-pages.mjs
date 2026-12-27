// Keep both price groups visible while possible. Fill spare slots from either group.
export function fleetPage(rows, requested, full, limit = 50) {
  const size = [50,100,200].includes(limit) ? limit : 50;
  const deals = rows.filter(q => q.deal);
  const regular = rows.filter(q => !q.deal);
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const page = Math.min(pages, Number.isSafeInteger(requested) && requested > 0 ? requested : 1);
  const offset = (n) => Math.min(deals.length, Math.max(n * Math.floor(size / 3), n * size - regular.length));
  return {
    page, pages,
    deals: full ? deals.slice(offset(page - 1), offset(page)) : deals.slice(0, 3),
    regular: full ? regular.slice((page - 1) * size - offset(page - 1), page * size - offset(page)) : regular.slice(0, 3),
    regularTotal: regular.length,
  };
}
