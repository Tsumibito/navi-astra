import type { SailingMapKind } from '~/lib/sailing-interactive-map';
import type { GeoPhotoId } from './saronic-photos';

type Copy = [ru: string, ua: string, en: string];
type Source = [title: string, url: string];
type Note = [heading: Copy, body: Copy, source?: Source];
type Stop = {
  id: string;
  kind: SailingMapKind;
  point: [lon: number, lat: number];
  name: Copy;
  note: Copy;
  source?: Source;
};
type Place = {
  name: Copy;
  title: Copy;
  lead: Copy;
  cover: GeoPhotoId;
  shorePhoto: GeoPhotoId;
  stops: Stop[];
  sailing: Note[];
  ashore: Note[];
  food: Note;
  foodPhotos: readonly [GeoPhotoId, GeoPhotoId];
  charter: Note[];
  sources: Source[];
};

const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];

const minimes: Source = ['Port de La Rochelle · Les Minimes', 'https://www.portlarochelle.com/basins-and-services/port-des-minimes-la-rochelle/'];
const oldPort: Source = ['Port de La Rochelle · Vieux Port', 'https://www.portlarochelle.com/bassins-et-services/vieux-port-2/'];
const localTides: Source = ['Ville de La Rochelle · Marées', 'https://www.larochelle.fr/marees-a-la-rochelle'];
const marineForecast: Source = ['Météo-France · Bulletins marine', 'https://meteofrance.com/meteo-marine'];
const hireList: Source = ['Port de La Rochelle · Loueurs de bateaux', 'https://www.portlarochelle.com/loisirs/loueurs-de-bateaux/'];
const catAndGo: Source = ['Cat & Go · Location à La Rochelle', 'https://cat-and-go.com/fr/location-de-bateaux/'];
const kelone: Source = ['Kelone · Location avec skipper', 'https://www.kelone.fr/location-voilier-skipper-la-rochelle/'];
const saintMartin: Source = ['Charente-Maritime · Port de Saint-Martin-de-Ré', 'https://la.charente-maritime.fr/ports-plaisance/saint-martin-de-re'];
const laFlotte: Source = ['Port de La Rochelle · La Flotte', 'https://www.portlarochelle.com/ports-environnants/la-flotte-en-re/'];
const saltMarsh: Source = ['Écomusée du Marais Salant · Loix', 'https://www.marais-salant.com/'];
const reOysters: Source = ['Destination Île de Ré · Dégustation à La Flotte', 'https://www.iledere.com/en/eating-out/restaurants-and-cabins/restaurants/bar-a-huitres-la-cabane-oceane-la-flotte-en-2674301/'];
const aixPort: Source = ['Charente-Maritime · Port de l’île d’Aix', 'https://la.charente-maritime.fr/ports-plaisance/port-lile-daix'];
const aixFerry: Source = ['Rochefort Océan · Horaires Fouras–Aix', 'https://www.rochefort-ocean.com/horaires-ile-d-aix'];
const liedot: Source = ['Rochefort Océan · Fort Liédot', 'https://www.rochefort-ocean.com/organiser/activites/visiter-les-sites-de-rochefort-ocean/fort-liedot-5712107'];
const napoleon: Source = ['Musée national de l’île d’Aix · Informations pratiques', 'https://musees-nationaux-malmaison.fr/musees-napoleonien-africain/informations-pratiques'];
const rochefortFood: Source = ['Rochefort Océan · Spécialités locales', 'https://www.rochefort-ocean.com/organiser/vie-locale/les-specialites-locales-saveurs-du-terroir'];
const boyardville: Source = ['Charente-Maritime · Port de Boyardville', 'https://la.charente-maritime.fr/ports-plaisance/port-boyardville'];
const saintDenis: Source = ['Saint-Denis-d’Oléron · Port de plaisance', 'https://www.port-oleron.com/'];
const chateauPort: Source = ['Le Château-d’Oléron · Espaces portuaires', 'https://www.lechateaudoleron.fr/tourisme/espaces-portuaires/'];
const oleronFood: Source = ['Île d’Oléron – Marennes · Route des Saveurs Maritimes', 'https://www.ile-oleron-marennes.com/la-route-des-saveurs-maritimes-un-road-trip-iode-a-marennes-oleron'];

export const charentePlaces = {
  'la-rochelle': {
    name: t('Ла-Рошель', 'Ла-Рошель', 'La Rochelle'),
    title: t('Ла-Рошель для яхтсменов', 'Ла-Рошель для яхтсменів', 'La Rochelle for sailors'),
    lead: t(
      'Где принимать яхту в Ле-Миним, чем отличается Старый порт и что успеть в городе до выхода к Шарантским островам.',
      'Де приймати яхту в Ле-Мінім, чим відрізняється Старий порт і що встигнути в місті до виходу до Шарантських островів.',
      'Where to collect a yacht in Les Minimes, how the Old Port differs and what to do in town before sailing to the Charente islands.',
    ),
    cover: 'atlantic-larochelle',
    shorePhoto: 'la-rochelle-minimes',
    stops: [
      { id: 'les-minimes', kind: 'harbour', name: t('Ле-Миним', 'Ле-Мінім', 'Les Minimes'), point: [-1.167, 46.145], source: minimes, note: t(
        'Главный яхтенный порт для приёмки. Запросите бассейн, номер понтона и точку встречи: у марины несколько входов с суши.',
        'Головний яхтовий порт для приймання. Запитайте басейн, номер понтона й точку зустрічі: до марини є кілька входів із суші.',
        'The main yacht harbour for handover. Ask for the basin, pontoon and meeting point: the marina has several shoreside entrances.',
      ) },
      { id: 'old-port', kind: 'harbour', name: t('Старый порт', 'Старий порт', 'Vieux Port'), point: [-1.153, 46.154], source: oldPort, note: t(
        'Центр для прогулок и отдельный комплекс гаваней. Для стоянки уточните, какой бассейн принимает гостей и когда доступен вход.',
        'Центр для прогулянок і окремий комплекс гаваней. Для стоянки уточніть, який басейн приймає гостей і коли доступний вхід.',
        'The centre for sightseeing and a separate group of basins. For a berth, check which basin takes visitors and when it is accessible.',
      ) },
      { id: 'market', kind: 'sight', name: t('Крытый рынок', 'Критий ринок', 'Marché central'), point: [-1.14959, 46.16183], note: t(
        'Ориентир для закупок и прогулки по городу. Рыбу, моллюсков и продукты на лодку удобнее купить перед выходом, сверив часы рынка.',
        'Орієнтир для закупів і прогулянки містом. Рибу, молюсків і продукти на яхту зручно купити до виходу, звіривши години ринку.',
        'A stop for provisions and a town walk. Buy fish, shellfish and supplies before leaving, after checking the market’s hours.',
      ) },
    ],
    sailing: [
      [t('Приёмка и короткий первый выход', 'Приймання й короткий перший вихід', 'Handover and a short first sail'), t(
        'Ла-Рошель — базовый порт Navi.training. До поездки уточните адрес выдачи: поезд приходит к центру, аэропорт находится в стороне от Ле-Миним. Если приёмка затянулась, первую ночь удобно провести на базе, а остров выбрать на следующее утро.',
        'Ла-Рошель — базовий порт Navi.training. До поїздки уточніть адресу видачі: потяг прибуває біля центру, а аеропорт розташований осторонь Ле-Мінім. Якщо приймання затягнулося, першу ніч зручно провести на базі, а острів обрати наступного ранку.',
        'La Rochelle is Navi.training’s home port. Check the handover address: the station is near the centre, while the airport is away from Les Minimes. If check-in runs late, spend the first night on base and choose your island the next morning.',
      ), ['Aéroport La Rochelle · Bus et cars', 'https://www.larochelle.aeroport.fr/en/acces-et-parking/transports-commun/']],
      [t('Прилив, ветер и возврат', 'Приплив, вітер і повернення', 'Tide, wind and return'), t(
        'Для выхода смотрите морской прогноз и фактическую глубину на своём маршруте. Время высоких вод Ла-Рошели пригодится для расчёта, но доступность Сен-Мартена или Бойярвиля проверяйте у порта назначения. На сдачу оставьте время на топливо и швартовку.',
        'Для виходу дивіться морський прогноз і фактичну глибину на маршруті. Час повної води в Ла-Рошелі стане в пригоді для розрахунку, а доступність Сен-Мартена чи Боярвіля перевіряйте в порту призначення. На повернення залиште час на пальне й швартування.',
        'Check the marine forecast and depths along your route. La Rochelle’s high water is useful for planning, while access to Saint-Martin or Boyardville must be checked with the destination port. Leave time to refuel and berth before handback.',
      ), localTides],
    ],
    ashore: [
      [t('Башни Старого порта', 'Вежі Старого порту', 'Old Port towers'), t(
        'Начните у входа в Vieux Port, между башнями Сен-Никола и де-ла-Шен. Затем пройдите по набережной Дюперре в старый город с аркадами и крытым рынком.',
        'Почніть біля входу до Vieux Port, між вежами Сен-Нікола й де-ла-Шен. Потім ідіть набережною Дюперре до старого міста з аркадами та критим ринком.',
        'Start at the entrance to the Vieux Port between the Saint-Nicolas and Chain towers. Follow Quai Duperré into the old town, its arcades and covered market.',
      ), ['La Rochelle Tourisme · Tour de la Chaîne', 'https://balades.larochelle-tourisme.com/explorer/loisirs/sites-et-monuments-historiques/f5b07f8b-f6f4-471e-8451-3bf7ef3e4412/tour-de-la-chaine']],
    ],
    foodPhotos: ['charente-mouclade', 'charente-rochelle-market-oysters'],
    food: [t('Муклад и местные устрицы', 'Муклад і місцеві устриці', 'Mouclade and local oysters'), t(
      'Попробуйте муклад — мидии в пряном соусе по-шарантски. На крытом рынке можно взять устрицы и посмотреть у продавца, из какого хозяйства партия.',
      'Скуштуйте муклад — мідії в пряному соусі по-шарантському. На критому ринку можна взяти устриці й запитати продавця, з якого господарства партія.',
      'Try mouclade, mussels in a spiced Charentais sauce. At the covered market, buy oysters and ask the seller which farm supplied them.',
    )],
    charter: [
      [t('Аренда парусной яхты', 'Оренда вітрильної яхти', 'Sailing yacht rental'), t(
        'У Cat & Go есть каталог парусных яхт в Ла-Рошели. Для самостоятельной аренды заранее уточняйте, нужен ли шкипер, какой опыт принимает оператор и где проходит граница района плавания.',
        'У Cat & Go є каталог вітрильних яхт у Ла-Рошелі. Для самостійної оренди заздалегідь уточніть, чи потрібен шкіпер, який досвід приймає оператор і де проходить межа району плавання.',
        'Cat & Go lists sailing yachts in La Rochelle. For an independent hire, confirm whether a skipper is required, what experience the operator accepts and the cruising limits.',
      ), catAndGo],
      [t('Выход со шкипером', 'Вихід зі шкіпером', 'Sail with a skipper'), t(
        'Kelone предлагает выходы из Ла-Рошели со шкипером. Для сравнения других местных операторов есть официальный список порта. Понтон отправления и программу проверяйте у выбранной компании.',
        'Kelone пропонує виходи з Ла-Рошелі зі шкіпером. Для порівняння інших місцевих операторів є офіційний список порту. Понтон відправлення й програму перевіряйте в обраної компанії.',
        'Kelone offers skippered sailing from La Rochelle. Compare other operators using the port’s directory. Confirm the departure pontoon and itinerary directly.',
      ), kelone],
    ],
    sources: [minimes, oldPort, localTides, marineForecast, hireList, rochefortFood],
  },
  'ile-de-re': {
    name: t('Остров Ре', 'Острів Ре', 'Île de Ré'),
    title: t('Остров Ре на яхте', 'Острів Ре на яхті', 'Île de Ré by yacht'),
    lead: t(
      'Сен-Мартен-де-Ре, гавань Ла-Флот и соляные марши у Луа. Как выбрать порт по приливу и провести день на острове.',
      'Сен-Мартен-де-Ре, гавань Ла-Флот і соляні марші біля Луа. Як обрати порт за припливом і провести день на острові.',
      'Saint-Martin-de-Ré, La Flotte and the salt marshes near Loix. Choose a harbour by the tide and make the most of a day ashore.',
    ),
    cover: 'saint-martin-re-harbour',
    shorePhoto: 're-la-flotte',
    stops: [
      { id: 'saint-martin', kind: 'harbour', name: t('Сен-Мартен-де-Ре', 'Сен-Мартен-де-Ре', 'Saint-Martin-de-Ré'), point: [-1.36683, 46.20548], source: saintMartin, note: t(
        'Гавань у укреплённого города. Окно входа за ворота внутреннего бассейна зависит от прилива. Проверьте расписание ворот и гостевые места отдельно.',
        'Гавань біля укріпленого міста. Вікно входу за ворота внутрішнього басейну залежить від припливу. Перевірте графік воріт і гостьові місця окремо.',
        'Harbour beside the fortified town. Access through the inner basin gate is tide-dependent. Check gate times and visitor berths separately.',
      ) },
      { id: 'la-flotte', kind: 'harbour', name: t('Ла-Флот', 'Ла-Флот', 'La Flotte'), point: [-1.324, 46.188], source: laFlotte, note: t(
        'Гавань рядом со старой деревней и рынком. Сравните доступность с Сен-Мартеном по своей осадке и времени захода.',
        'Гавань біля старого села й ринку. Порівняйте доступність із Сен-Мартеном за своєю осадкою й часом заходу.',
        'Harbour next to the old village and market. Compare access with Saint-Martin for your draught and arrival time.',
      ) },
      { id: 'loix', kind: 'sight', name: t('Луа и соляные марши', 'Луа й соляні марші', 'Loix and the salt marshes'), point: [-1.431, 46.223], source: saltMarsh, note: t(
        'Береговая поездка к экомузею и действующим соляным участкам. Из гавани добирайтесь по суше, например на велосипеде.',
        'Берегова поїздка до екомузею й діючих соляних ділянок. Із гавані діставайтеся суходолом, наприклад велосипедом.',
        'An ashore outing to the ecomuseum and working salt pans. Travel overland from the harbour, for example by bicycle.',
      ) },
    ],
    sailing: [[t('Вход и альтернативный день', 'Вхід і запасний день', 'Access and a fallback day'), t(
      'Из Ле-Миним проверьте доступность выбранного порта на дату захода и на утро выхода. В Сен-Мартене учитывайте работу ворот, а у Ла-Флот — глубину и состояние моря. Если подходящее окно исчезает, оставьте яхту в Ла-Рошели и съездите на остров по мосту.',
      'З Ле-Мінім перевірте доступність обраного порту на дату заходу й на ранок виходу. У Сен-Мартені зважайте на роботу воріт, біля Ла-Флот — на глибину й стан моря. Якщо придатне вікно зникає, залиште яхту в Ла-Рошелі та їдьте на острів мостом.',
      'From Les Minimes, check access for both arrival and the morning departure. In Saint-Martin, watch gate times; at La Flotte, check depth and sea state. If there is no suitable window, leave the yacht in La Rochelle and visit via the bridge.',
    ), saintMartin]],
    ashore: [[t('От крепостных стен до соляных полей', 'Від фортечних мурів до соляних полів', 'From ramparts to salt pans'), t(
      'От причала Сен-Мартена можно пройти к укреплениям Вобана и по старым улицам вокруг порта. День подольше оставьте на Луа: там можно увидеть соляные участки и узнать, как собирают fleur de sel.',
      'Від причалу Сен-Мартена можна пройти до укріплень Вобана й старими вулицями навколо порту. Довший день залиште на Луа: там можна побачити соляні ділянки й дізнатися, як збирають fleur de sel.',
      'From the Saint-Martin quay, walk to Vauban’s fortifications and through the old streets around the harbour. With more time, head to Loix to see salt pans and how fleur de sel is gathered.',
    ), saltMarsh]],
    foodPhotos: ['charente-re-oyster-tasting', 'charente-re-salt-harvest'],
    food: [t('Устрицы Ла-Флот и fleur de sel', 'Устриці Ла-Флот і fleur de sel', 'La Flotte oysters and fleur de sel'), t(
      'У Ла-Флот работают устричные хозяйства с дегустацией. Соляные фермы у Луа — место, где можно взять fleur de sel у производителя.',
      'Біля Ла-Флот працюють устричні господарства з дегустацією. На соляних фермах біля Луа можна взяти fleur de sel у виробника.',
      'Oyster growers around La Flotte offer tastings. At the salt farms near Loix, look for fleur de sel from the producer.',
    ), reOysters],
    charter: [[t('Яхта из Ле-Миним', 'Яхта з Ле-Мінім', 'Yacht from Les Minimes'), t(
      'Для самостоятельной поездки на Ре сравните выдачу яхт в Ла-Рошели. Подтвердите возможность ночёвки в выбранной гавани до бронирования, особенно если сдача лодки утром.',
      'Для самостійної поїздки на Ре порівняйте видачу яхт у Ла-Рошелі. Підтвердьте можливість ночівлі в обраній гавані до бронювання, особливо якщо повернення човна вранці.',
      'For an independent trip to Ré, compare yacht handovers in La Rochelle. Confirm the overnight berth before booking, particularly for a morning boat return.',
    ), hireList]],
    sources: [saintMartin, laFlotte, saltMarsh, localTides, marineForecast, ['Destination Île de Ré', 'https://www.iledere.com/']],
  },
  'ile-d-aix': {
    name: t('Остров Экс', 'Острів Екс', 'Île d’Aix'),
    title: t('Остров Экс на яхте', 'Острів Екс на яхті', 'Île d’Aix by yacht'),
    lead: t(
      'Как спланировать дневную стоянку и высадку на небольшом острове между Ла-Рошелью и Олероном. Деревня, музей Наполеона и форт Льедо.',
      'Як спланувати денну стоянку й висадку на невеликому острові між Ла-Рошеллю та Олероном. Село, музей Наполеона й форт Льєдо.',
      'Plan a day stop and landing on the small island between La Rochelle and Oléron. Explore the village, Napoleon museum and Fort Liédot.',
    ),
    cover: 'aix-fort-rade',
    shorePhoto: 'aix-island-shore',
    stops: [
      { id: 'aix-port', kind: 'harbour', name: t('Порт и паромный причал', 'Порт і поромний причал', 'Harbour and ferry pier'), point: [-1.175, 46.008], source: aixPort, note: t(
        'У порта уточните гостевые варианты стоянки и высадки для вашей осадки. Подходы используются паромами, поэтому сверяйте зону стоянки отдельно от места высадки.',
        'У порту уточніть гостьові варіанти стоянки й висадки для вашої осадки. Підходами користуються пороми, тому звіряйте зону стоянки окремо від місця висадки.',
        'Ask the port about visitor moorings and landing options for your draught. Ferries use the approaches, so confirm the mooring area separately from the landing point.',
      ) },
      { id: 'village', kind: 'sight', name: t('Деревня и музей Наполеона', 'Село й музей Наполеона', 'Village and Napoleon Museum'), point: [-1.174, 46.012], source: napoleon, note: t(
        'От паромной пристани можно дойти до укреплённой деревни и музея. Уточните дни работы перед выходом.',
        'Від поромної пристані можна дійти до укріпленого села й музею. Уточніть дні роботи до виходу.',
        'Walk from the ferry pier to the fortified village and museum. Check opening days before leaving.',
      ) },
      { id: 'fort-liedot', kind: 'sight', name: t('Форт Льедо', 'Форт Льєдо', 'Fort Liédot'), point: [-1.165, 46.021], source: liedot, note: t(
        'Крепость в лесу на северной половине острова. На неё удобно продолжить прогулку, если время высадки и возврата оставляет запас.',
        'Фортеця в лісі на північній половині острова. До неї зручно продовжити прогулянку, якщо час висадки й повернення залишає запас.',
        'A wooded fort on the north half of the island. Carry on here if your landing and return times allow.',
      ) },
    ],
    sailing: [[t('Высадка и запасной вариант', 'Висадка й запасний варіант', 'Landing and fallback'), t(
      'Оцените прилив и зыбь для самой стоянки и для высадки с лодки. Если условия не позволяют спокойно высадить экипаж и вернуться на яхту, перенесите визит или возьмите паром из Фураса. Форт Бояр удобно рассматривать с воды как отдельную цель.',
      'Оцініть приплив і хвилювання для стоянки та висадки з човна. Якщо умови не дають спокійно висадити екіпаж і повернутися на яхту, перенесіть візит або скористайтеся поромом із Фураса. Форт Бояр зручно оглядати з води як окрему ціль.',
      'Assess the tide and swell at your mooring and landing. If the crew cannot land and return comfortably, postpone or take the ferry from Fouras. Fort Boyard is a separate sight to see from the water.',
    ), aixFerry]],
    ashore: [[t('Пешком от причала', 'Пішки від причалу', 'Ashore from the pier'), t(
      'На короткой остановке хватит деревни и её укреплений. Если есть больше времени, добавьте музей Наполеона или лесную прогулку до Льедо; оба варианта оставляют время вернуться к причалу.',
      'На короткій зупинці вистачить села та його укріплень. Якщо часу більше, додайте музей Наполеона або лісову прогулянку до Льєдо з запасом на повернення до причалу.',
      'For a short stop, explore the village and its fortifications. With more time, add the Napoleon Museum or the woodland walk to Liédot, keeping a buffer to return to the pier.',
    ), liedot]],
    foodPhotos: ['charente-fouras-oysters', 'charente-mussels-harvest'],
    food: [t('Устрицы и мидии Шаранты', 'Устриці та мідії Шаранти', 'Charentais oysters and mussels'), t(
      'На берегу ищите местные устрицы и мидии. У небольших заведений проверяйте сезон и часы кухни, особенно если на высадку отведено всего несколько часов.',
      'На березі шукайте місцеві устриці й мідії. У невеликих закладів перевіряйте сезон і години кухні, особливо якщо на висадку є лише кілька годин.',
      'Look for local oysters and mussels ashore. Check seasonal and kitchen hours at small restaurants, especially if you only have a few hours on the island.',
    ), rochefortFood],
    charter: [[t('Где искать лодку', 'Де шукати човен', 'Where to find a boat'), t(
      'Сравнивайте аренду в Ла-Рошели и выходы со шкипером у местных операторов. У экскурсионных рейсов уточняйте, предусматривают ли они высадку на Экс или только осмотр острова с воды.',
      'Порівнюйте оренду в Ла-Рошелі й виходи зі шкіпером у місцевих операторів. В екскурсійних рейсів уточнюйте, чи передбачають вони висадку на Екс, чи лише огляд острова з води.',
      'Compare charter from La Rochelle and local skippered outings. For sightseeing boats, check whether you land on Aix or view the island from the water.',
    ), hireList]],
    sources: [aixPort, aixFerry, napoleon, liedot, localTides, marineForecast],
  },
  'ile-d-oleron': {
    name: t('Остров Олерон', 'Острів Олерон', 'Île d’Oléron'),
    title: t('Остров Олерон на яхте', 'Острів Олерон на яхті', 'Île d’Oléron by yacht'),
    lead: t(
      'Сравните Бойярвиль и Сен-Дени для стоянки, а Шато-д’Олерон и Форт-Руайе — для прогулок, устричных хозяйств и обеда на берегу.',
      'Порівняйте Боярвіль і Сен-Дені для стоянки, а Шато-д’Олерон і Форт-Руає — для прогулянок, устричних господарств й обіду на березі.',
      'Compare Boyardville and Saint-Denis for a berth, and Le Château-d’Oléron and Fort Royer for walks, oyster farms and lunch ashore.',
    ),
    cover: 'oleron-boyardville',
    shorePhoto: 'oleron-cabanes',
    stops: [
      { id: 'boyardville', kind: 'harbour', name: t('Бойярвиль', 'Боярвіль', 'Boyardville'), point: [-1.240, 45.967], source: boyardville, note: t(
        'Приливный порт на востоке острова. Проверяйте окно доступа и глубину в канале для своей осадки, а условия выхода — отдельно от захода.',
        'Припливний порт на сході острова. Перевіряйте вікно доступу й глибину в каналі для своєї осадки, а умови виходу — окремо від заходу.',
        'Tidal harbour on the east coast. Check the access window and channel depth for your draught, and check departure separately from arrival.',
      ) },
      { id: 'saint-denis', kind: 'harbour', name: t('Сен-Дени-д’Олерон', 'Сен-Дені-д’Олерон', 'Saint-Denis-d’Oléron'), point: [-1.376, 46.034], source: saintDenis, note: t(
        'Северная марина и альтернатива Бойярвилю. Перед выбором стоянки проверьте уровень воды, состояние на входе и инструкцию капитании.',
        'Північна марина й альтернатива Боярвілю. Перед вибором стоянки перевірте рівень води, стан на вході та інструкцію капітанії.',
        'A northern marina and an alternative to Boyardville. Check water levels, conditions at the entrance and harbour instructions before committing.',
      ) },
      { id: 'chateau', kind: 'sight', name: t('Шато-д’Олерон', 'Шато-д’Олерон', 'Le Château-d’Oléron'), point: [-1.192, 45.886], source: chateauPort, note: t(
        'Цитадель и цветные бывшие устричные домики. Это хороший береговой выезд из выбранной марины. Перед заходом на яхте согласуйте местные условия порта и осадку.',
        'Цитадель і кольорові колишні устричні будиночки. Це добра берегова поїздка з обраної марини. Перед заходом на яхті узгодьте місцеві умови порту й осадку.',
        'The citadel and colourful former oyster huts make a good trip from your marina. Before approaching by yacht, confirm local port access and your draught.',
      ) },
    ],
    sailing: [[t('Островная стоянка по приливу', 'Острівна стоянка за припливом', 'Timing an island berth'), t(
      'Из Ле-Миним сначала сравните доступность Бойярвиля и Сен-Дени именно на ваши даты. Для Бойярвиля проверьте актуальную схему канала и окно входа. У северной оконечности смотрите ветер, волнение и приливные течения, прежде чем менять порт.',
      'З Ле-Мінім спочатку порівняйте доступність Боярвіля й Сен-Дені саме на ваші дати. Для Боярвіля перевірте актуальну схему каналу й вікно входу. Біля північного краю перевірте вітер, хвилювання й припливні течії, перш ніж міняти порт.',
      'From Les Minimes, compare access to Boyardville and Saint-Denis for your dates. For Boyardville, check the current channel plan and access window. Around the northern tip, check wind, sea state and tidal streams before switching ports.',
    ), boyardville]],
    ashore: [[t('Устричные домики и цитадель', 'Устричні будиночки й цитадель', 'Oyster huts and the citadel'), t(
      'От Бойярвиля можно выделить время на устричный район Форт-Руайе. Для отдельной поездки подойдут цитадель и мастерские в цветных домиках Шато-д’Олерона. От Сен-Дени добавьте маяк Шассирон по суше.',
      'Від Боярвіля можна виділити час на устричний район Форт-Руає. Для окремої поїздки підійдуть цитадель і майстерні в кольорових будиночках Шато-д’Олерона. Від Сен-Дені додайте маяк Шассірон суходолом.',
      'From Boyardville, make time for the oyster area at Fort Royer. Set aside a separate outing for the citadel and the workshops in the former huts of Le Château-d’Oléron. From Saint-Denis, visit Chassiron lighthouse overland.',
    ), chateauPort]],
    foodPhotos: ['charente-oleron-oysters', 'charente-oleron-eclade'],
    food: [t('Маренн-Олерон и эклад из мидий', 'Маренн-Олерон і еклад із мідій', 'Marennes–Oléron oysters and éclade'), t(
      'Попробуйте устрицы Маренн-Олерон у производителя. Если есть в меню, возьмите эклад — местное блюдо из мидий, которые запекают под слоем сосновых иголок.',
      'Скуштуйте устриці Маренн-Олерон у виробника. Якщо є в меню, візьміть еклад — місцеву страву з мідій, які запікають під шаром соснових голок.',
      'Taste Marennes–Oléron oysters at a producer’s stand. In season, look for éclade, mussels cooked under a layer of pine needles.',
    ), oleronFood],
    charter: [[t('Местный выход или переход из Ла-Рошели', 'Місцевий вихід або перехід із Ла-Рошелі', 'Local outings and charter from La Rochelle'), t(
      'Для многодневной парусной поездки сравните предложения Ле-Миним и уточните возврат. Прогулки от Бойярвиля в сторону форта Бояр проверяйте отдельно по местным операторам и программе.',
      'Для багатоденної вітрильної поїздки порівняйте пропозиції Ле-Мінім і уточніть повернення. Прогулянки від Боярвіля до форту Бояр перевіряйте окремо за місцевими операторами й програмою.',
      'For a multiday sailing trip, compare offers from Les Minimes and confirm handback. For short outings from Boyardville towards Fort Boyard, check local operators and their routes separately.',
    ), hireList]],
    sources: [boyardville, saintDenis, chateauPort, oleronFood, localTides, marineForecast],
  },
} satisfies Record<string, Place>;

export type CharentePlaceId = keyof typeof charentePlaces;
