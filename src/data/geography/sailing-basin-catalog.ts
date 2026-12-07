import { basinPath, mediterraneanIndexPath, sailingAtlasPath } from '../../lib/sailing-paths.mjs';
import { locales, type PilotLocale } from './saronic-guide';
import type { GeoPhotoId } from './saronic-photos';
import type { Copy } from './sailing-region-types';

type Region = [id: string, title: Copy, lon: number, lat: number, places: string];
type Destination = [id: string, title: Copy, regions: [Region, ...Region[]]];
type Subregion = [id: string, title: Copy, destinations: Destination[]];

const inAllLanguages = (name: string): Copy => [name, name, name];

const caribbean: Subregion[] = [
  ['virgins', ['Виргинские острова и Пуэрто-Рико', 'Віргінські острови й Пуерто-Рико', 'Virgin Islands and Puerto Rico'], [
    ['british-virgin-islands', ['Британские Виргинские острова', 'Британські Віргінські острови', 'British Virgin Islands'], [
      ['tortola', ['Тортола и пролив Фрэнсиса Дрейка', 'Тортола і протока Френсіса Дрейка', 'Tortola and Sir Francis Drake Channel'], -64.614, 18.421, 'Road Town · Nanny Cay · Norman Island'],
      ['virgin-gorda', inAllLanguages('Virgin Gorda'), -64.363, 18.497, 'The Baths · Spanish Town · North Sound'],
      ['jost-van-dyke', inAllLanguages('Jost Van Dyke'), -64.751, 18.445, 'Great Harbour · White Bay'],
      ['anegada', inAllLanguages('Anegada'), -64.386, 18.727, 'Setting Point · Loblolly Bay'],
    ]],
    ['us-virgin-islands', ['Американские Виргинские острова', 'Американські Віргінські острови', 'US Virgin Islands'], [
      ['st-thomas', inAllLanguages('St Thomas'), -64.938, 18.338, 'Charlotte Amalie · Red Hook'],
      ['st-john', inAllLanguages('St John'), -64.794, 18.333, 'Cruz Bay · Francis Bay'],
      ['st-croix', inAllLanguages('St Croix'), -64.706, 17.75, 'Christiansted · Frederiksted'],
    ]],
    ['puerto-rico', ['Пуэрто-Рико', 'Пуерто-Рико', 'Puerto Rico'], [
      ['fajardo-culebra', ['Фахардо и Кулебра', 'Фахардо й Кулебра', 'Fajardo and Culebra'], -65.63, 18.344, 'Fajardo · Culebra · Culebrita'],
      ['vieques', inAllLanguages('Vieques'), -65.479, 18.096, 'Isabel Segunda · Esperanza'],
    ]],
  ]],
  ['leewards', ['Подветренные острова', 'Підвітряні острови', 'Leeward Islands'], [
    ['saint-martin-sint-maarten', ['Сен-Мартен и Синт-Мартен', 'Сен-Мартен і Сінт-Мартен', 'Saint Martin and Sint Maarten'], [
      ['simpson-bay', inAllLanguages('Simpson Bay'), -63.096, 18.034, 'Simpson Bay Lagoon · Philipsburg'],
      ['marigot', inAllLanguages('Marigot'), -63.087, 18.068, 'Marigot · Grand Case · Îlet Tintamarre'],
    ]],
    ['anguilla', ['Ангилья', 'Ангілья', 'Anguilla'], [
      ['road-bay', inAllLanguages('Road Bay'), -63.095, 18.204, 'Sandy Ground · Sandy Island · Prickly Pear Cays'],
    ]],
    ['saint-barthelemy', ['Сен-Бартелеми', 'Сен-Бартельмі', 'Saint Barthélemy'], [
      ['gustavia', inAllLanguages('Gustavia'), -62.853, 17.898, 'Gustavia · Colombier · Saint-Jean'],
    ]],
    ['antigua-and-barbuda', ['Антигуа и Барбуда', 'Антигуа і Барбуда', 'Antigua and Barbuda'], [
      ['antigua', inAllLanguages('Antigua'), -61.767, 17.012, 'English Harbour · Falmouth · Jolly Harbour'],
      ['barbuda', inAllLanguages('Barbuda'), -61.835, 17.598, 'Codrington Lagoon · Low Bay'],
    ]],
    ['st-kitts-and-nevis', ['Сент-Китс и Невис', 'Сент-Кіттс і Невіс', 'Saint Kitts and Nevis'], [
      ['st-kitts', inAllLanguages('St Kitts'), -62.722, 17.292, 'Basseterre · White House Bay'],
      ['nevis', inAllLanguages('Nevis'), -62.627, 17.137, 'Charlestown · Pinney’s Beach'],
    ]],
    ['guadeloupe', ['Гваделупа', 'Гваделупа', 'Guadeloupe'], [
      ['grande-terre', inAllLanguages('Grande-Terre'), -61.529, 16.218, 'Pointe-à-Pitre · Saint-François'],
      ['iles-des-saintes', inAllLanguages('Îles des Saintes'), -61.581, 15.869, 'Terre-de-Haut · Terre-de-Bas'],
      ['marie-galante', inAllLanguages('Marie-Galante'), -61.317, 15.881, 'Grand-Bourg · Saint-Louis'],
    ]],
    ['dominica', ['Доминика', 'Домініка', 'Dominica'], [
      ['portsmouth', inAllLanguages('Portsmouth'), -61.463, 15.579, 'Prince Rupert Bay · Indian River · Cabrits'],
      ['roseau', inAllLanguages('Roseau'), -61.389, 15.296, 'Roseau · Soufrière · Scotts Head'],
    ]],
  ]],
  ['windwards', ['Наветренные острова', 'Навітряні острови', 'Windward Islands'], [
    ['martinique', ['Мартиника', 'Мартиніка', 'Martinique'], [
      ['le-marin', inAllLanguages('Le Marin'), -60.87, 14.467, 'Le Marin · Sainte-Anne'],
      ['fort-de-france', inAllLanguages('Fort-de-France'), -61.068, 14.594, 'Fort-de-France · Trois-Îlets · Saint-Pierre'],
    ]],
    ['saint-lucia', ['Сент-Люсия', 'Сент-Люсія', 'Saint Lucia'], [
      ['rodney-bay', inAllLanguages('Rodney Bay'), -60.953, 14.074, 'Rodney Bay · Pigeon Island · Castries'],
      ['soufriere', inAllLanguages('Soufrière'), -61.06, 13.854, 'Marigot Bay · Soufrière · Pitons'],
    ]],
    ['saint-vincent-and-the-grenadines', ['Сент-Винсент и Гренадины', 'Сент-Вінсент і Гренадини', 'Saint Vincent and the Grenadines'], [
      ['bequia', inAllLanguages('Bequia'), -61.239, 13.014, 'Kingstown · Admiralty Bay · Mustique'],
      ['tobago-cays', inAllLanguages('Tobago Cays'), -61.382, 12.632, 'Canouan · Mayreau · Tobago Cays · Union Island'],
    ]],
    ['grenada', ['Гренада', 'Гренада', 'Grenada'], [
      ['grenada-south', ['Юг Гренады', 'Південь Гренади', 'Southern Grenada'], -61.754, 12.047, 'St George’s · Prickly Bay · Clarkes Court Bay'],
      ['carriacou', inAllLanguages('Carriacou'), -61.49, 12.457, 'Tyrell Bay · Hillsborough · Petite Martinique'],
    ]],
  ]],
  ['southern-caribbean', ['Юг и восток Карибского бассейна', 'Південь і схід Карибського басейну', 'Southern and Eastern Caribbean'], [
    ['barbados', ['Барбадос', 'Барбадос', 'Barbados'], [
      ['bridgetown', inAllLanguages('Bridgetown'), -59.617, 13.094, 'Carlisle Bay · Bridgetown · Port St Charles'],
    ]],
    ['trinidad-and-tobago', ['Тринидад и Тобаго', 'Тринідад і Тобаго', 'Trinidad and Tobago'], [
      ['chaguaramas', inAllLanguages('Chaguaramas'), -61.626, 10.681, 'Chaguaramas · Scotland Bay'],
      ['tobago', inAllLanguages('Tobago'), -60.768, 11.179, 'Store Bay · Buccoo Reef · Charlotteville'],
    ]],
    ['aruba', ['Аруба', 'Аруба', 'Aruba'], [
      ['oranjestad', inAllLanguages('Oranjestad'), -70.039, 12.52, 'Oranjestad · Palm Beach'],
    ]],
    ['curacao', ['Кюрасао', 'Кюрасао', 'Curaçao'], [
      ['willemstad', inAllLanguages('Willemstad'), -68.934, 12.107, 'Willemstad · Spaanse Water · Westpunt'],
    ]],
    ['bonaire', ['Бонайре', 'Бонайре', 'Bonaire'], [
      ['kralendijk', inAllLanguages('Kralendijk'), -68.279, 12.15, 'Kralendijk · Klein Bonaire'],
    ]],
  ]],
  ['west-and-bahamas', ['Багамы и запад Карибского бассейна', 'Багами й захід Карибського басейну', 'Bahamas and the Western Caribbean'], [
    ['bahamas', ['Багамы', 'Багами', 'Bahamas'], [
      ['nassau-exuma', ['Нассау и Эксума', 'Нассау й Ексума', 'Nassau and the Exumas'], -77.32, 25.079, 'Nassau · Highbourne Cay · Staniel Cay'],
      ['abaco', inAllLanguages('Abaco'), -77.062, 26.546, 'Marsh Harbour · Hope Town · Green Turtle Cay'],
    ]],
    ['dominican-republic', ['Доминиканская Республика', 'Домініканська Республіка', 'Dominican Republic'], [
      ['samana', inAllLanguages('Samaná'), -69.331, 19.201, 'Santa Bárbara de Samaná · Los Haitises'],
      ['la-romana', inAllLanguages('La Romana'), -68.906, 18.407, 'La Romana · Bayahíbe · Saona'],
    ]],
    ['cuba', ['Куба', 'Куба', 'Cuba'], [
      ['cienfuegos', inAllLanguages('Cienfuegos'), -80.453, 22.122, 'Cienfuegos · Trinidad'],
      ['cayo-largo', inAllLanguages('Cayo Largo'), -81.555, 21.626, 'Cayo Largo · Canarreos'],
    ]],
    ['belize', ['Белиз', 'Беліз', 'Belize'], [
      ['placencia', inAllLanguages('Placencia'), -88.361, 16.512, 'Placencia · Laughing Bird Caye · Silk Cayes'],
    ]],
    ['mexico', ['Карибское побережье Мексики', 'Карибське узбережжя Мексики', 'Mexico’s Caribbean coast'], [
      ['isla-mujeres', inAllLanguages('Isla Mujeres'), -86.727, 21.237, 'Cancún · Isla Mujeres · Isla Contoy'],
      ['cozumel', inAllLanguages('Cozumel'), -86.953, 20.513, 'San Miguel de Cozumel · Puerto Aventuras'],
    ]],
    ['panama', ['Карибское побережье Панамы', 'Карибське узбережжя Панами', 'Panama’s Caribbean coast'], [
      ['guna-yala', inAllLanguages('Guna Yala'), -78.88, 9.561, 'El Porvenir · Cayos Limones · Cayos Holandeses'],
      ['bocas-del-toro', inAllLanguages('Bocas del Toro'), -82.242, 9.339, 'Isla Colón · Bastimentos'],
    ]],
  ]],
];

const europeanAtlantic: Subregion[] = [
  ['biscay', ['Бискайский залив', 'Біскайська затока', 'Bay of Biscay'], [
    ['france', ['Атлантическая Франция', 'Атлантична Франція', 'Atlantic France'], [
      ['la-rochelle', ['Ла-Рошель и Шарантские острова', 'Ла-Рошель і Шарантські острови', 'La Rochelle and the Charente islands'], -1.166, 46.145, 'Les Minimes · Île de Ré · Île d’Oléron · Île d’Aix'],
      ['southern-brittany', ['Южная Бретань', 'Південна Бретань', 'Southern Brittany'], -3.361, 47.727, 'Lorient · Belle-Île · Quiberon · Golfe du Morbihan'],
      ['western-brittany', ['Брест и море Ируаз', 'Брест і море Іруаз', 'Brest and the Iroise Sea'], -4.483, 48.383, 'Brest · Camaret · Douarnenez · Ouessant'],
      ['aquitaine', ['Аквитания и Страна Басков', 'Аквітанія та Країна Басків', 'Aquitaine and the French Basque coast'], -1.172, 44.662, 'Arcachon · Saint-Jean-de-Luz · Hendaye'],
    ]],
    ['northern-spain', ['Север Испании и Галисия', 'Північ Іспанії та Галісія', 'Northern Spain and Galicia'], [
      ['galicia', ['Галисия и Риас-Байшас', 'Галісія та Ріас-Байшас', 'Galicia and the Rías Baixas'], -8.724, 42.24, 'Vigo · Baiona · Cíes · Ons'],
      ['cantabria-basque-coast', ['Кантабрия и Страна Басков', 'Кантабрія та Країна Басків', 'Cantabria and the Basque coast'], -3.788, 43.45, 'Santander · Bilbao · Getaria'],
      ['asturias', ['Астурия', 'Астурія', 'Asturias'], -5.667, 43.546, 'Gijón · Avilés · Ribadesella'],
    ]],
  ]],
  ['iberia', ['Португалия и Кадисский залив', 'Португалія та Кадіська затока', 'Portugal and the Gulf of Cádiz'], [
    ['portugal', ['Континентальная Португалия', 'Континентальна Португалія', 'Mainland Portugal'], [
      ['tagus', ['Лиссабон, Кашкайш и Сетубал', 'Лісабон, Кашкайш і Сетубал', 'Lisbon, Cascais and Setúbal'], -9.408, 38.692, 'Lisboa · Cascais · Sesimbra · Setúbal'],
      ['algarve', ['Алгарве и Риа-Формоза', 'Алгарве й Ріа-Формоза', 'Algarve and Ria Formosa'], -8.674, 37.109, 'Lagos · Portimão · Vilamoura · Olhão'],
      ['leixoes-peniche', ['Порту и западное побережье', 'Порту та західне узбережжя', 'Porto and the west coast'], -8.705, 41.184, 'Leixões · Viana do Castelo · Peniche · Berlengas'],
    ]],
    ['atlantic-andalusia', ['Атлантическая Андалусия', 'Атлантична Андалусія', 'Atlantic Andalusia'], [
      ['cadiz', ['Кадисский залив', 'Кадіська затока', 'Bay of Cádiz'], -6.276, 36.531, 'Cádiz · Rota · El Puerto de Santa María'],
      ['tarifa', ['Тарифа и Гибралтарский пролив', 'Таріфа й Гібралтарська протока', 'Tarifa and the Strait of Gibraltar'], -5.602, 36.011, 'Barbate · Tarifa · Algeciras'],
    ]],
  ]],
  ['atlantic-islands', ['Атлантические архипелаги', 'Атлантичні архіпелаги', 'Atlantic archipelagos'], [
    ['canary-islands', ['Канарские острова · Испания', 'Канарські острови · Іспанія', 'Canary Islands · Spain'], [
      ['east-canaries', ['Восточные Канары', 'Східні Канари', 'Eastern Canaries'], -13.548, 28.961, 'Lanzarote · Fuerteventura · La Graciosa · Gran Canaria'],
      ['west-canaries', ['Западные Канары', 'Західні Канари', 'Western Canaries'], -16.243, 28.467, 'Tenerife · La Gomera · La Palma · El Hierro'],
    ]],
    ['madeira', ['Мадейра · Португалия', 'Мадейра · Португалія', 'Madeira · Portugal'], [
      ['madeira-south', ['Южный берег Мадейры', 'Південний берег Мадейри', 'Madeira’s south coast'], -16.911, 32.644, 'Funchal · Calheta · Machico'],
      ['porto-santo', inAllLanguages('Porto Santo'), -16.31, 33.061, 'Vila Baleira · Porto Santo Marina'],
    ]],
    ['azores', ['Азорские острова · Португалия', 'Азорські острови · Португалія', 'Azores · Portugal'], [
      ['central-azores', ['Центральная группа', 'Центральна група', 'Central group'], -28.625, 38.529, 'Horta · Pico · São Jorge · Terceira · Graciosa'],
      ['eastern-azores', ['Восточная группа', 'Східна група', 'Eastern group'], -25.663, 37.738, 'São Miguel · Santa Maria'],
      ['western-azores', ['Западная группа', 'Західна група', 'Western group'], -31.164, 39.386, 'Flores · Corvo'],
    ]],
  ]],
  ['channel-and-celtic-sea', ['Ла-Манш, Кельтское и Северное моря', 'Ла-Манш, Кельтське та Північне моря', 'English Channel, Celtic Sea and North Sea'], [
    ['channel-france', ['Северная Бретань и Нормандия', 'Північна Бретань і Нормандія', 'Northern Brittany and Normandy'], [
      ['saint-malo', inAllLanguages('Saint-Malo'), -2.02, 48.64, 'Saint-Malo · Dinard · Saint-Cast'],
      ['normandy', ['Котантен и залив Сены', 'Котантен і затока Сени', 'Cotentin and the Bay of Seine'], -1.621, 49.647, 'Cherbourg · Barfleur · Ouistreham · Le Havre'],
    ]],
    ['united-kingdom', ['Великобритания', 'Велика Британія', 'United Kingdom'], [
      ['solent', ['Солент и остров Уайт', 'Солент і острів Вайт', 'Solent and the Isle of Wight'], -1.3, 50.765, 'Gosport · Hamble · Cowes · Lymington'],
      ['devon-cornwall', ['Девон, Корнуолл и Силли', 'Девон, Корнуолл і Сіллі', 'Devon, Cornwall and the Isles of Scilly'], -4.148, 50.356, 'Plymouth · Dartmouth · Falmouth · St Mary’s'],
      ['west-scotland', ['Западная Шотландия', 'Західна Шотландія', 'Western Scotland'], -5.475, 56.416, 'Largs · Oban · Mull · Skye'],
    ]],
    ['ireland', ['Ирландия', 'Ірландія', 'Ireland'], [
      ['cork-kinsale', ['Корк и Кинсейл', 'Корк і Кінсейл', 'Cork and Kinsale'], -8.518, 51.701, 'Cork Harbour · Kinsale · Baltimore'],
      ['west-ireland', ['Запад Ирландии', 'Захід Ірландії', 'Western Ireland'], -9.052, 53.267, 'Dingle · Galway · Aran Islands'],
      ['dublin-bay', inAllLanguages('Dublin Bay'), -6.14, 53.301, 'Dún Laoghaire · Howth'],
    ]],
    ['belgium', ['Бельгия', 'Бельгія', 'Belgium'], [
      ['belgian-coast', ['Бельгийское побережье', 'Бельгійське узбережжя', 'Belgian coast'], 2.729, 51.151, 'Nieuwpoort · Oostende · Zeebrugge'],
    ]],
    ['netherlands', ['Нидерланды', 'Нідерланди', 'Netherlands'], [
      ['zeeland', inAllLanguages('Zeeland'), 3.872, 51.65, 'Grevelingenmeer · Oosterschelde · Veerse Meer'],
      ['wadden-sea', ['Ваттовое море и Фризские острова', 'Ватове море й Фризькі острови', 'Wadden Sea and the Frisian Islands'], 5.409, 53.174, 'Harlingen · Texel · Terschelling'],
    ]],
  ]],
  ['north-atlantic', ['Северная Атлантика', 'Північна Атлантика', 'North Atlantic'], [
    ['iceland', ['Исландия', 'Ісландія', 'Iceland'], [
      ['reykjavik', inAllLanguages('Reykjavík'), -21.94, 64.153, 'Reykjavík · Faxaflói'],
      ['westfjords', ['Западные фьорды', 'Західні фіорди', 'Westfjords'], -23.124, 66.071, 'Ísafjörður · Bolungarvík · Hornstrandir'],
    ]],
    ['faroe-islands', ['Фарерские острова', 'Фарерські острови', 'Faroe Islands'], [
      ['torshavn-klaksvik', inAllLanguages('Tórshavn · Klaksvík'), -6.766, 62.007, 'Streymoy · Eysturoy · Kalsoy'],
    ]],
  ]],
];

export const sailingAtlasIds = ['mediterranean', 'european-atlantic', 'caribbean'] as const;
export type SailingAtlasId = typeof sailingAtlasIds[number];
export type BasinId = Exclude<SailingAtlasId, 'mediterranean'>;

const atlases: Record<SailingAtlasId, { title: Copy; intro: Copy; cover: GeoPhotoId; point: [number, number] }> = {
  mediterranean: {
    title: ['Средиземноморье', 'Середземномор’я', 'Mediterranean'],
    intro: [
      'Путеводители по регионам Греции, Турции, Хорватии, Черногории и Албании.',
      'Путівники регіонами Греції, Туреччини, Хорватії, Чорногорії й Албанії.',
      'Guides to the sailing regions of Greece, Türkiye, Croatia, Montenegro and Albania.',
    ],
    cover: 'med-gokova', point: [18.5, 37.5],
  },
  'european-atlantic': {
    title: ['Европейская Атлантика', 'Європейська Атлантика', 'European Atlantic'],
    intro: [
      'От Бретани и Галисии до Алгарве, Канарских островов, Мадейры и Азор.',
      'Від Бретані й Галісії до Алгарве, Канарських островів, Мадейри й Азорів.',
      'From Brittany and Galicia to the Algarve, Canary Islands, Madeira and the Azores.',
    ],
    cover: 'atlantic-larochelle', point: [-13, 43.0],
  },
  caribbean: {
    title: ['Карибский бассейн и Багамы', 'Карибський басейн і Багами', 'Caribbean and the Bahamas'],
    intro: [
      'Виргинские и Малые Антильские острова, Багамы и побережье Центральной Америки.',
      'Віргінські й Малі Антильські острови, Багами й узбережжя Центральної Америки.',
      'The Virgin Islands, the Lesser Antilles, the Bahamas and the Central American coast.',
    ],
    cover: 'caribbean-tortola', point: [-72, 16],
  },
};

export function sailingAtlasEntry(locale: PilotLocale, id: SailingAtlasId) {
  const language = locales.indexOf(locale);
  const { title, intro, cover, point: [lon, lat] } = atlases[id];
  const href = id === 'mediterranean' ? mediterraneanIndexPath(locale) : basinPath(locale, id);
  return { title: title[language], lead: intro[language], photoId: cover, href, lon, lat };
}

export const atlasTitle = { ru: 'Яхтенные регионы мира', ua: 'Яхтові регіони світу', en: 'Sailing regions of the world' };

export const basinIds: BasinId[] = ['european-atlantic', 'caribbean'];

const basinGroups: Record<BasinId, Subregion[]> = { 'european-atlantic': europeanAtlantic, caribbean };
export function basinDirectory(locale: PilotLocale, basin: BasinId) {
  const language = locales.indexOf(locale);
  return basinGroups[basin].map(([id, title, destinations]) => ({
    id, title: title[language],
    destinations: destinations.map(([id, title, regions]) => {
      const href = basinPath(locale, basin, id);
      return {
        id, href, title: title[language], lon: regions[0][2], lat: regions[0][3],
        regions: regions.map(([id, title, lon, lat, places]) => ({ id, title: title[language], lon, lat, places, href: `${href}#${id}` })),
      };
    }),
  }));
}

export function previewAtlasParent(locale: PilotLocale) {
  return { title: atlasTitle[locale], href: sailingAtlasPath(locale) };
}
