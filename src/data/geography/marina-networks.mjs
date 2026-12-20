import { networkByCoastId, turkishNetworks } from './turkish-networks.mjs';
import { newGuides, locationPath } from '../../lib/coast-guides.mjs';
import { atlasHarbourBatches } from './atlas-harbour-batches.mjs';
import { regionalPlacePath, worldSailingPath } from '../../lib/world-sailing-paths.mjs';

export const marinaNetworks = {
  ...turkishNetworks,
  'd-marin': {
    name: 'D-Marin', website: 'https://www.d-marin.com/en/', domain: 'd-marin.com', cover: 'atlas-mandalina-marina',
    description: [
      'Международная сеть марин Средиземноморья и Персидского залива. В каталоге Navi собраны её марины с отдельными страницами, контактами и сведениями о стоянке.',
      'Міжнародна мережа марин Середземномор’я та Перської затоки. У каталозі Navi зібрано її марини з окремими сторінками, контактами й відомостями про стоянку.',
      'An international marina network across the Mediterranean and Gulf. Navi lists the marinas with dedicated guides, contacts and berthing information.',
    ],
  },
  aci: {
    name: 'ACI Marinas', website: 'https://aci-marinas.com/aci-booking/', domain: 'aci-marinas.com', cover: 'atlas-aci-rovinj',
    description: [
      'Adriatic Croatia International Club управляет сетью марин на материковом побережье и островах Хорватии. Гостевое место можно запросить через ACI Booking. Сезон работы и условия захода проверяйте у конкретной марины.',
      'Adriatic Croatia International Club керує мережею марин на материку й островах Хорватії. Гостьове місце можна запитати через ACI Booking. Сезон роботи й умови заходу перевіряйте в конкретній марині.',
      'Adriatic Croatia International Club operates mainland and island marinas in Croatia. Request a visitor berth through ACI Booking. Check seasons and arrival arrangements with each marina.',
    ],
  },
  'marina-21': {
    name: 'Marina 21', website: 'https://marina21.com/en/', domain: 'marina21.com', cover: 'hr-guide-marina-nautica',
    description: [
      'Оператор марин в Хорватии. Среди его объектов — Nautica в Новиграде и Korkyra в Вела-Луке на Корчуле. Сверяйте условия гостевой стоянки и наземный трансфер для каждой базы.',
      'Оператор марин у Хорватії. Серед його об’єктів — Nautica в Новіграді й Korkyra у Вела-Луці на Корчулі. Звіряйте умови гостьової стоянки й наземний трансфер для кожної бази.',
      'A marina operator in Croatia, including Nautica in Novigrad and Korkyra in Vela Luka on Korčula. Check visitor berthing and ground transfers for each base.',
    ],
  },
  'marina-frapa': {
    name: 'Marina Frapa', website: 'https://www.marinafrapa.hr/en', domain: 'marinafrapa.hr', cover: 'hr-guide-marina-frapa-rogoznica',
    description: [
      'Хорватский оператор двух марин: в бухте Солине у Рогозницы и в Груже в Дубровнике. Для бронирования и трансфера указывайте город и точный адрес марины.',
      'Хорватський оператор двох марин: у затоці Соліне біля Рогозниці й у Гружі в Дубровнику. Для бронювання й трансферу зазначайте місто та точну адресу марини.',
      'A Croatian operator with two marinas: Soline Bay in Rogoznica and Gruž in Dubrovnik. Use the town and the exact marina address for reservations and transfers.',
    ],
  },
  'plava-laguna': {
    name: 'Plava Laguna', website: 'https://www.plavalaguna.com/explore/marinas/', domain: 'plavalaguna.com', cover: 'hr-guide-marina-parentium',
    description: [
      'Plava Laguna управляет двумя маринами на побережье Истрии. Parentium находится к югу от Пореча, а Červar — в Червaр-Порате к северу от города.',
      'Plava Laguna керує двома маринами на узбережжі Істрії. Parentium розташована на південь від Пореча, а Červar — у Червaр-Пораті на північ від міста.',
      'Plava Laguna operates two marinas on the Istrian coast: Parentium south of Poreč and Červar at Červar Porat north of town.',
    ],
  },
};

const belongsTo = (url, domain) => {
  if (!url) return false;
  const host = new URL(url).hostname;
  return host === domain || host.endsWith('.' + domain);
};

const verifiedOperators = {
  'marina-polesana': 'marina-21',
  'sct-marina-trogir': 'marina-21',
  'marina-parentium': 'plava-laguna',
  'marina-cervar': 'plava-laguna',
};
const atlasMembers = Object.entries(atlasHarbourBatches).flatMap(([region, batch]) =>
  Object.entries(batch.ports).flatMap(([id, port]) => {
    if (port.kind === 'sight') return [];
    const operator = verifiedOperators[id] ?? Object.keys(marinaNetworks).find(key => belongsTo(port.marina[2], marinaNetworks[key].domain));
    return operator ? [{ id, region, country: batch.country, operator, title: port.name, lead: port.lead, cover: port.cover }] : [];
  }),
);

// These two D-Marin guides use the older Liguria data module.
export const marinaNetworkMembers = [
  ...atlasMembers,
  ...newGuides.filter(({place}) => networkByCoastId[place.id]).map(({place})=>({
    id:place.id, region:'locations', country:'turkiye', operator:networkByCoastId[place.id], place,
  })),
  { id: 'varazze', region: 'liguria', country: 'italy', operator: 'd-marin' },
  { id: 'la-spezia', region: 'liguria', country: 'italy', operator: 'd-marin' },
];
export const marinaNetworkCountries = operator => [...new Set(marinaNetworkMembers.filter(port => port.operator === operator).map(port => port.country))];
export const marinaNetworkMember = id => marinaNetworkMembers.find(port => port.id === id);
export const marinaNetworkPath = (locale, operator, country) =>
  `${worldSailingPath(locale)}marina-networks/${operator ? operator + '/' : ''}${country && !Object.hasOwn(turkishNetworks,operator) ? country + '/' : ''}`;
export const marinaNetworkRoutes = [
  [],
  ...Object.keys(marinaNetworks).flatMap(operator => [[operator], ...(Object.hasOwn(turkishNetworks,operator) ? [] : marinaNetworkCountries(operator).map(country => [operator, country]))]),
];
export const marinaNetworkMemberPath = (locale, entry) => entry.place ? locationPath(locale,entry.place) : regionalPlacePath(locale, entry.region, entry.id);
