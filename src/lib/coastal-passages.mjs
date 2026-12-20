// Port-to-port reference distances. Never derive mileage from the pin coordinates.
export const sources = {
  upc: [
    'UPC · 3',
    'https://upcommons.upc.edu/server/api/core/bitstreams/95a0129f-e6fb-4b07-b2dd-230040cbb022/content#page=82',
  ],
  netsel: ['Aquinox Yachting', 'https://aquinoxyachting.com/destinations/marmaris/'],
  sk: ['SK-Yachting', 'https://www.sk-yachting.com/sailingroutes'],
  yachting: ['Yachting.com', 'https://www.yachting.com/en-gb/destinations/turkey'],
};
const legs = new Map();
function pair(a, b, nm, source) {
  if (!(nm > 0 && nm <= 30)) throw Error('Invalid sea passage');
  for (const [from, to] of [
    [a, b],
    [b, a],
  ]) {
    if (!legs.has(from)) legs.set(from, new Map());
    legs.get(from).set(to, { nm, source });
  }
}
const ports = [
  'club-nautic-d-arenys-de-mar',
  'club-nautic-el-balis',
  'port-de-mataro',
  'marina-port-premia',
  'port-de-masnou',
  'marina-badalona',
  'marina-port-forum',
  'barcelona',
  'marina-port-vell',
  'port-ginesta',
  'club-nautic-garraf',
  'port-de-sitges-aiguadolc',
  'club-nautic-vilanova',
];
// UPC, table 3, p. 80. Upper triangle truncated at 30 NM.
const miles = [
  [2.7, 6.2, 10.3, 12.9, 16.7, 17.9, 19.9, 23.3],
  [3.6, 7.8, 10.4, 14.2, 15.4, 17.4, 20.8],
  [4.6, 7.2, 10.9, 12.1, 14.1, 17.6],
  [2.8, 6.6, 7.8, 9.9, 13.6, 27.3, 28.2],
  [4.1, 5.4, 7.6, 10.8, 25.3, 26.4, 30],
  [1.6, 3.8, 7.3, 21.9, 22.9, 27],
  [2.3, 3.9, 20.5, 21.5, 25.6],
  [2.1, 19.1, 20.2, 24.3, 28.9],
  [18.1, 19.3, 22.8, 27.1],
  [1.2, 4.9, 9.5],
  [3.7, 8.5],
  [4.5],
];
miles.forEach((row, i) => row.forEach((nm, j) => pair(ports[i], ports[i + j + 1], nm, 'upc')));
for (const [to, nm] of Object.entries({
  'turunc-bay': 5,
  kumlubuk: 6.5,
  'ciftlik-bay': 12,
  'gerbekse-koyu': 14,
  'ekincik-bay': 20,
  'serce-limani': 24,
}))
  pair('netsel-marina', to, nm, 'netsel');
pair('marmaris-yacht-marina', 'ciftlik-bay', 12, 'sk');
pair('ciftlik-bay', 'bozukkale', 16, 'sk');
pair('marmaris-harbour', 'ekincik-bay', 20, 'yachting');
export function passage(from, to) {
  return legs.get(from)?.get(to);
}
