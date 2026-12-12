import type { WaterLevelSource } from './local-harbours';
import { addAtlasHarbourGuides } from './atlas-harbour-content';
import { belgianCoastGuide, ijsselmeerGuide } from './low-countries';
import { iberianGuides } from './iberian-guides';
import { amalfiCilentoGuide } from './campania-amalfi-cilento';
import { sicilyGuide } from './sicily';
import { lazioGuide } from './lazio';
import { tuscanyGuide } from './tuscany';
import { liguriaGuide } from './liguria';
import { straitGuide } from './gibraltar';
import { solentGuide } from './solent';
import { mallorcaGuide } from './mallorca';
import type { GeoPhotoId } from './saronic-photos';
import { naplesAndLaRochelle } from './naples-la-rochelle';
import { westernMediterraneanGuides } from './western-mediterranean';

type Copy = [ru: string, ua: string, en: string];
type Note = [title: Copy, text: Copy];
type Link = [title: string, url: string];
type Place = {
  id: string;
  name: Copy;
  note: Copy;
  point: [lon: number, lat: number];
  url?: string;
  kind?: 'sight';
};
export type WorldGuide = {
  country: Copy;
  title: Copy;
  lead: Copy;
  cover: GeoPhotoId;
  shorePhoto: GeoPhotoId;
  plans: Note[];
  places: Place[];
  season: Note[];
  forecast: Link;
  waterLevel?: WaterLevelSource;
  charter: Note[];
  shore: Note[];
  sources: Link[];
};

const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];

export const worldSailingTitle = {
  ru: 'Яхтенные регионы мира',
  ua: 'Яхтові регіони світу',
  en: 'Sailing regions of the world',
};

export const worldGuides = addAtlasHarbourGuides({
  liguria: liguriaGuide,
  tuscany: tuscanyGuide,
  lazio: lazioGuide,
  'amalfi-cilento': amalfiCilentoGuide,
  sicily: sicilyGuide,
  'strait-of-gibraltar': straitGuide,
  ...iberianGuides,
  ijsselmeer: ijsselmeerGuide,
  'belgian-coast': belgianCoastGuide,
  solent: solentGuide,
  mallorca: mallorcaGuide,
  ...westernMediterraneanGuides,
  ...naplesAndLaRochelle,
  'stockholm-archipelago': {
    country: t('Швеция · Балтийское море', 'Швеція · Балтійське море', 'Sweden · Baltic Sea'),
    title: t('Стокгольмские шхеры под парусом', 'Стокгольмські шхери під вітрилами', 'Sailing the Stockholm archipelago'),
    lead: t(
      'Неделя среди островов от Ваксхольма и Гринды до Сандхамна. Где взять яхту, где ночевать и когда стоит остаться во внутренних шхерах.',
      'Тиждень серед островів від Ваксгольма й Гринди до Сандгамна. Де взяти яхту, де ночувати і коли варто залишитися у внутрішніх шхерах.',
      'A week among the islands from Vaxholm and Grinda to Sandhamn. Where to pick up a yacht, where to stop and when to stay in the inner archipelago.',
    ),
    cover: 'stockholm-vaxholm',
    shorePhoto: 'stockholm-sandhamn',
    plans: [
      [t('Неделя во внутренних шхерах', 'Тиждень у внутрішніх шхерах', 'A week in the inner archipelago'),
        t('Из района Стокгольма идите к Ваксхольму и Гринде. Сделайте одну ночёвку в гостевой гавани и одну в природной бухте. Чередуйте дни под парусом с прогулками, а последнюю ночь планируйте недалеко от базы.',
          'З району Стокгольма йдіть до Ваксгольма й Гринди. Заплануйте одну ночівлю в гостьовій гавані й одну в природній бухті. Чергуйте дні під вітрилами з прогулянками, а останню ніч проведіть неподалік від бази.',
          'From the Stockholm area, head for Vaxholm and Grinda. Spend one night in a guest harbour and another in a natural anchorage. Alternate sailing with time ashore and keep the last night close to base.')],
      [t('Дальше к Сандхамну', 'Далі до Сандгамна', 'Continue to Sandhamn'),
        t('Оставьте отдельный день на Сандхамн и резерв на обратный путь. Для первой недели удобнее выбрать наружную гавань как одну цель, а остальные ночи провести в защищённых водах.',
          'Залиште окремий день на Сандгамн і запас на зворотний шлях. Для першого тижня зручно обрати одну гавань у зовнішніх шхерах, решту ночей провести в захищених водах.',
          'Set aside a separate day for Sandhamn and keep a return buffer. For a first week, choose one harbour in the outer archipelago and spend the remaining nights in more sheltered waters.')],
    ],
    places: [
      { id: 'saltsjo-pir', name: t('Saltsjö Pir · Фисксэтра', 'Saltsjö Pir · Фісксетре', 'Saltsjö Pir · Fisksätra'), point: [18.26061, 59.29599],
        note: t('Один из районов выдачи яхт к востоку от Стокгольма. До оплаты сверьте название марины, адрес и время сдачи. Из аэропорта Арланда (ARN) сначала доберитесь в Стокгольм.',
          'Один із районів видачі яхт на схід від Стокгольма. До оплати звірте назву марини, адресу й час повернення. З аеропорту Арланда (ARN) спочатку дістаньтеся Стокгольма.',
          'One pickup area east of Stockholm. Confirm the marina name, address and return time before paying. From Arlanda Airport (ARN), travel into Stockholm first.') },
      { id: 'vaxholm', name: t('Ваксхольм', 'Ваксгольм', 'Vaxholm'), point: [18.355, 59.403],
        note: t('Гостевая гавань у центра города. Удобно пополнить запасы и осмотреть крепость. У входа следите за движением паромов и заранее уточняйте наличие мест.',
          'Гостьова гавань біля центру міста. Зручно поповнити запаси й оглянути фортецю. Біля входу стежте за поромами й заздалегідь уточніть наявність місць.',
          'Guest harbour by the town centre, handy for provisions and a visit to the fortress. Watch ferry traffic near the entrance and check berth availability ahead.') },
      { id: 'grinda', name: t('Гринда', 'Гринда', 'Grinda'), point: [18.560, 59.410],
        note: t('Лесистый остров для ночёвки и прогулки. Для марины и природных стоянок отдельно проверьте глубину, направление ветра и правила природной территории.',
          'Лісистий острів для ночівлі й прогулянки. Для марини та природних стоянок окремо перевірте глибину, напрямок вітру й правила природоохоронної території.',
          'A wooded island for an overnight stop and a walk. Check depth, wind direction and reserve rules separately for marina berths and natural anchorages.') },
      { id: 'sandhamn', name: t('Сандхамн', 'Сандгамн', 'Sandhamn'), point: [18.914, 59.289],
        note: t('Гостевая гавань KSSS на острове Сандён. Подходит для прогулки к пляжу Трувиль. В сезон сверяйте наличие места, а для возвращения во внутренние шхеры держите запас времени.',
          'Гостьова гавань KSSS на острові Санден. Звідси можна пройти до пляжу Трувіль. У сезон уточніть наявність місця й залиште час на повернення у внутрішні шхери.',
          'The KSSS guest harbour on Sandön is a starting point for the walk to Trouville beach. Confirm berths in season and allow time for the return to the inner archipelago.') },
    ],
    season: [
      [t('Июнь–август', 'Червень–серпень', 'June–August'), t('Длинный световой день даёт больше свободы для коротких переходов. Для выходных и пика лета заранее планируйте популярные гостевые гавани.', 'Довгий світловий день дає більше свободи для коротких переходів. На вихідні й у розпал літа заздалегідь плануйте популярні гостьові гавані.', 'Long daylight gives more flexibility for short passages. Plan ahead for popular guest harbours on weekends and in midsummer.')],
      [t('Май и сентябрь', 'Травень і вересень', 'May and September'), t('Меньше людей, прохладнее вода и короче дни. Уточните часы работы гостевых гаваней и магазинов на островах.', 'Менше людей, прохолодніша вода й коротші дні. Уточніть години роботи гостьових гаваней і крамниць на островах.', 'There are fewer visitors, cooler water and shorter days. Check guest harbour and island shop hours.')],
    ],
    forecast: ['SMHI · Marine weather', 'https://www.smhi.se/en/weather/sea-weather/sea-weather-forecast'],
    charter: [
      [t('Самостоятельная аренда', 'Самостійна оренда', 'Bareboat charter'),
        t('В районе Стокгольма есть парусные яхты без экипажа. Согласуйте с базой квалификацию, опыт и состав команды. На приёмке попросите показать местные знаки, ограничения акватории и порядок швартовки у скал.',
          'У районі Стокгольма є вітрильні яхти без екіпажу. Узгодьте з базою кваліфікацію, досвід і склад команди. Під час приймання попросіть показати місцеві знаки, межі акваторії й порядок швартування до скель.',
          'Bareboat sailing yachts are available in the Stockholm area. Confirm qualifications, experience and crew with the base. At handover, ask about local marks, cruising limits and how to moor at rocks.')],
    ],
    shore: [[t('Ваксхольм и Сандён', 'Ваксгольм і Санден', 'Vaxholm and Sandön'), t('В Ваксхольме выделите время на крепость на отдельном островке. В Сандхамне пройдите от гавани по лесным тропам к пляжу Трувиль на другой стороне Сандёна.', 'У Ваксгольмі виділіть час на фортецю на окремому острівці. У Сандгамні пройдіть від гавані лісовими стежками до пляжу Трувіль на іншому боці Сандена.', 'In Vaxholm, set aside time for the fortress on its own island. In Sandhamn, follow the woodland paths from the harbour to Trouville beach on the other side of Sandön.')]],
    sources: [['Yacht Charter Sweden · Saltsjö Pir', 'https://yachtchartersweden.se/documents/stockholm_base_info.pdf'], ['Navigare Yachting · Stockholm', 'https://www.navigare-yachting.com/en/destinations/sweden'], ['KSSS · Sandhamn', 'https://www.ksss.se/hamnar/sandhamn/'], ['Skärgårdsstiftelsen · Grinda', 'https://skargardsstiftelsen.se/omraden/grinda/'], ['Visit Stockholm · By boat', 'https://www.visitstockholm.com/see-do/activities/ship-ahoy-enjoy-stockholm-from-a-boat/']],
  },
  'seychelles-inner-islands': {
    country: t('Сейшелы · Индийский океан', 'Сейшели · Індійський океан', 'Seychelles · Indian Ocean'),
    title: t('Внутренние Сейшелы под парусом', 'Внутрішні Сейшели під вітрилами', 'Sailing the Seychelles Inner Islands'),
    lead: t('Маэ, Праслен, Ла-Диг и Кюрьёз. Как выбрать базу, собрать неделю на катамаране и учесть ветер и правила морских парков.',
      'Мае, Праслен, Ла-Діг і Кюр’єз. Як обрати базу, спланувати тиждень на катамарані й врахувати вітер та правила морських парків.',
      'Mahé, Praslin, La Digue and Curieuse. Choose a base, plan a catamaran week and account for wind and marine park rules.'),
    cover: 'seychelles-anse-lazio',
    shorePhoto: 'seychelles-la-digue',
    plans: [
      [t('Старт из Маэ', 'Старт із Мае', 'Start on Mahé'), t('Удобен после международного перелёта. Если выбран Праслен, закладывайте открытый переход к нему и обратно, оставляя день на погоду перед сдачей.', 'Зручний після міжнародного перельоту. Якщо обрали Праслен, закладіть відкритий перехід до нього й назад, залиште день на погоду перед поверненням яхти.', 'Convenient after an international flight. If Praslin is in the plan, allow for the open-water crossing both ways and keep a weather day before returning the boat.')],
      [t('Старт с Праслена', 'Старт із Праслена', 'Start on Praslin'), t('Даёт больше времени в группе Праслен — Ла-Диг — Кюрьёз. Совмещайте острова по прогнозу. Когда условия ухудшаются, оставьте запас на береговой день и дождитесь окна для следующего перехода.', 'Дає більше часу в групі Праслен, Ла-Діг і Кюр’єз. Поєднуйте острови за прогнозом. Якщо умови гіршають, залиште запас на день на березі й дочекайтеся вікна для наступного переходу.', 'Gives you more time around Praslin, La Digue and Curieuse. Choose the order by forecast. If conditions deteriorate, keep a shore day in reserve and wait for a suitable weather window.')],
    ],
    places: [
      { id: 'eden', name: t('Eden Island Marina · Маэ', 'Eden Island Marina · Мае', 'Eden Island Marina · Mahé'), point: [55.477, -4.639], note: t('Основная точка планирования для встречи экипажа после прилёта в SEZ. Уточните у оператора точный причал, часы приёмки и возможность заказать снабжение.', 'Основна точка планування зустрічі екіпажу після прильоту в SEZ. Уточніть в оператора точний причал, час приймання й можливість замовити постачання.', 'An arrival hub after flying into SEZ. Confirm the exact berth, check-in hours and provisioning arrangements with your operator.') },
      { id: 'praslin', name: t('Бэ-Сент-Анн · Праслен', 'Бе-Сент-Анн · Праслен', 'Baie Sainte Anne · Praslin'), point: [55.766, -4.352], note: t('Район порта и чартерной базы на востоке Праслена. Для старта здесь сравните паром с Маэ и внутренний перелёт до PRI, затем сверьте причал.', 'Район порту й чартерної бази на сході Праслена. Для старту тут порівняйте пором із Мае та внутрішній переліт до PRI, далі звірте причал.', 'Port and charter-base area on the east of Praslin. Compare the ferry from Mahé with the domestic flight to PRI, then confirm the pickup berth.') },
      { id: 'la-digue', name: t('Ла-Пас · Ла-Диг', 'Ла-Пас · Ла-Діг', 'La Passe · La Digue'), point: [55.828, -4.347], note: t('Гавань у посёлка и отправная точка для прогулок по острову. Уточните в базе, как организовать остановку и высадку с учётом паромного движения.', 'Гавань біля селища й відправна точка для прогулянок островом. Уточніть у базі, як спланувати зупинку та висадку з огляду на рух поромів.', 'Village harbour and a starting point for exploring the island. Ask the base about stopping and landing arrangements around ferry traffic.') },
      { id: 'curieuse', name: t('Кюрьёз · бухта Ларе', 'Кюр’єз · бухта Ларе', 'Curieuse · Laraie Bay'), point: [55.735, -4.279], note: t('Остановка у морского парка. Сверьте правила стоянки, высадки и билеты у администрации парка. Не переносите автоматически условия из одной бухты на другую.', 'Зупинка біля морського парку. Звірте правила стоянки, висадки й квитки в адміністрації парку. Умови в сусідніх бухтах можуть відрізнятися.', 'A stop in the marine park. Confirm anchoring, landing and ticket arrangements with the park authority. Conditions and permissions can differ between neighbouring bays.') },
    ],
    season: [
      [t('Юго-восточный пассат', 'Південно-східний пасат', 'Southeast trade winds'), t('Примерно с мая по октябрь. Бухты, открытые юго-востоку, и переход между Маэ и Прасленом требуют отдельной оценки ветра и волны.', 'Приблизно з травня до жовтня. Бухти, відкриті на південний схід, і перехід між Мае та Прасленом потребують окремої оцінки вітру й хвиль.', 'Roughly May to October. Assess wind and sea state separately for southeast-facing bays and the crossing between Mahé and Praslin.')],
      [t('Северо-западный сезон и смена ветра', 'Північно-західний сезон і зміна вітру', 'Northwest season and transitions'), t('Примерно с ноября по март ветер чаще северо-западный, с более влажной погодой. В переходные месяцы ветер переменчив. Для ночёвки ориентируйтесь на местный прогноз и укрытие бухты.', 'Приблизно з листопада до березня вітер частіше північно-західний, а погода вологіша. У перехідні місяці вітер мінливий. Для ночівлі зважайте на місцевий прогноз і захищеність бухти.', 'From roughly November to March, winds are more often northwesterly and conditions wetter. Winds vary during the transitions. Choose an overnight stop using the local forecast and the shelter it offers.')],
    ],
    forecast: ['Seychelles Meteorological Authority', 'https://www.meteo.gov.sc/'],
    charter: [[t('С экипажем или самостоятельно', 'З екіпажем або самостійно', 'Crewed or bareboat'), t('Оба формата доступны для внутренних островов. Запрашивайте разрешённую акваторию и условия ночёвок в парках до бронирования. Для внешних островов оформляют отдельную экспедиционную поездку.', 'Обидва формати доступні для внутрішніх островів. Запитайте про дозволену акваторію й умови ночівель у парках до бронювання. Для зовнішніх островів планують окрему експедиційну подорож.', 'Both formats are available in the Inner Islands. Ask about cruising limits and overnight stays in parks before booking. Treat the Outer Islands as a separate expedition.')]],
    shore: [[t('Ла-Диг и Кюрьёз', 'Ла-Діг і Кюр’єз', 'La Digue and Curieuse'), t('На Ла-Диге оставьте время на поездку к Анс-Сурс-д’Аржан. На Кюрьёзе можно совместить прогулку к гигантским черепахам с тропой через мангры. Высадку и билеты планируйте заранее.', 'На Ла-Дігу залиште час на поїздку до Анс-Сурс-д’Аржан. На Кюр’єзі можна поєднати прогулянку до гігантських черепах зі стежкою крізь мангри. Висадку й квитки плануйте заздалегідь.', 'On La Digue, allow time to visit Anse Source d’Argent. On Curieuse, combine a visit to the giant tortoises with a walk through the mangroves. Plan your landing and tickets ahead.')]],
    sources: [['Tourism Seychelles · Yachting', 'https://www.seychelles.com/blog-details/1920/highlights/yachting-adventures-seychelles'], ['Dream Yacht · Seychelles base guides', 'https://www.dreamyachtcharter.com/gb/destination/seychelles/'], ['SPGA · Curieuse', 'https://www.spga.gov.sc/parks/curieuse']],
  },
  'phuket-phang-nga': {
    country: t('Таиланд · Андаманское море', 'Таїланд · Андаманське море', 'Thailand · Andaman Sea'),
    title: t('Пхукет, Пхангнга и Краби под парусом', 'Пхукет, Пхангнга й Крабі під вітрилами', 'Sailing Phuket, Phang Nga Bay and Krabi'),
    lead: t('Где принять яхту на Пхукете, как выбрать между заливом Пхангнга и Пхи-Пхи и в каких случаях понадобится местный шкипер.',
      'Де прийняти яхту на Пхукеті, як обрати між затокою Пхангнга та Пхі-Пхі й у яких випадках знадобиться місцевий шкіпер.',
      'Where to pick up a Phuket charter, how to choose between Phang Nga Bay and Phi Phi, and when a local skipper may be needed.'),
    cover: 'thailand-phang-nga-aerial',
    shorePhoto: 'thailand-railay',
    plans: [
      [t('Защищённая неделя в Пхангнга', 'Захищений тиждень у Пхангнга', 'A sheltered week in Phang Nga Bay'),
        t('Начните с восточной стороны Пхукета и островов Ко-Яо. По пути к Краби выберите одну остановку для прогулки или поездки на каяке. В районе известняковых островов учитывайте прилив, доступность высадки и правила парка.',
          'Почніть зі східного узбережжя Пхукета й островів Ко-Яо. На шляху до Крабі оберіть одну зупинку для прогулянки або поїздки на каяку. Біля вапнякових островів зважайте на приплив, доступність висадки й правила парку.',
          'Start on Phuket’s east coast and explore the Ko Yao islands. On the way towards Krabi, pick a stop for a walk or kayak trip. Check tides, landing conditions and park rules around the limestone islands.')],
      [t('Краби и выход к Пхи-Пхи', 'Крабі й вихід до Пхі-Пхі', 'Krabi and the passage to Phi Phi'),
        t('Пхи-Пхи добавляйте, когда позволяют условия на открытой воде и договор. На случай свежего ветра оставьте вариант в заливе. Стройте неделю с возвращением на Пхукет и согласуйте время сдачи с базой.',
          'Пхі-Пхі додавайте, коли це дозволяють умови у відкритій воді й договір. На випадок свіжого вітру залиште варіант у затоці. Плануйте тиждень із поверненням на Пхукет і звірте час здавання з базою.',
          'Add Phi Phi when conditions on the open-water leg and your charter agreement allow. Keep a bay itinerary in reserve. Plan to return to Phuket and confirm the handback time with the base.')],
    ],
    places: [
      { id: 'yacht-haven', name: t('Phuket Yacht Haven', 'Phuket Yacht Haven', 'Phuket Yacht Haven'), point: [98.338, 8.170], note: t('База Dream Yacht на северо-востоке острова. Удобно добираться из аэропорта HKT. Снабжение и адрес причала уточните до трансфера.', 'База Dream Yacht на північному сході острова. Зручно діставатися з аеропорту HKT. Постачання й адресу причалу уточніть до трансферу.', 'Dream Yacht’s base on the northeast of Phuket, convenient from HKT airport. Confirm provisioning and the berth address before arranging your transfer.') },
      { id: 'ao-po', name: t('Ao Po Grand Marina', 'Ao Po Grand Marina', 'Ao Po Grand Marina'), point: [98.444, 8.070], note: t('База Sunsail с выходом к заливу Пхангнга. Сверьте название марины в подтверждении брони. На Пхукете несколько чартерных баз.', 'База Sunsail із виходом до затоки Пхангнга. Звірте назву марини в підтвердженні бронювання. На Пхукеті є кілька чартерних баз.', 'Sunsail’s base facing Phang Nga Bay. Check the marina name in your confirmation because Phuket has several charter bases.') },
      { id: 'ko-yao', name: t('Ко-Яо-Ной', 'Ко-Яо-Ной', 'Ko Yao Noi'), point: [98.607, 8.118], note: t('Точка в восточной части залива для более короткого круга. Берег для остановки выбирайте по ветру и приливу, а возможность высадки уточняйте на базе.', 'Точка в східній частині затоки для коротшого кола. Узбережжя для зупинки обирайте за вітром і припливом, а можливість висадки уточнюйте на базі.', 'An island in the eastern bay for a shorter loop. Choose a shore by wind and tide, and check landing arrangements with the base.') },
      { id: 'port-takola', name: t('Port Takola · Краби', 'Port Takola · Крабі', 'Port Takola · Krabi'), point: [98.9025, 8.04617], note: t('Вариант марины для остановки в районе Краби. Заранее узнайте порядок захода, фактическую глубину подхода и возможность заправки. Рейли — отдельная береговая остановка.', 'Варіант марини в районі Крабі. Заздалегідь уточніть порядок заходу, фактичну глибину підходу й можливість заправлення. Рейлі — окрема берегова зупинка.', 'A marina option in the Krabi area. Confirm approach procedures, current depths and fuel availability. Railay is a separate shore stop.') },
      { id: 'phi-phi-don', name: t('Пхи-Пхи-Дон · Тонсай', 'Пхі-Пхі-Дон · Тонсай', 'Phi Phi Don · Tonsai'), point: [98.771, 7.739], note: t('Гавань у посёлка с интенсивным движением пассажирских лодок. Уточните у базы варианты стоянки. Порядок посещения Майя-Бей на соседнем острове проверяйте отдельно.', 'Гавань біля селища з інтенсивним рухом пасажирських човнів. Уточніть у базі варіанти стоянки. Правила відвідування Майя-Бей на сусідньому острові перевіряйте окремо.', 'A busy harbour by the village with plenty of passenger traffic. Ask the base about stopping options. Check Maya Bay visitor rules on the neighbouring island separately.') },
    ],
    season: [
      [t('Ноябрь–апрель', 'Листопад–квітень', 'November–April'), t('Обычно суше, чем летом. Сверяйте прогноз для конкретного перехода, особенно на участке между Краби и островами Пхи-Пхи.', 'Зазвичай сухіше, ніж улітку. Звіряйте прогноз для конкретного переходу, особливо на ділянці між Крабі й островами Пхі-Пхі.', 'Generally drier than summer. Check the forecast for each leg, especially between Krabi and the Phi Phi islands.')],
      [t('Юго-западный муссон', 'Південно-західний мусон', 'Southwest monsoon'), t('В период примерно с мая по октябрь для открытых участков больше значат волна и шквалы. На брифинге уточните сезонные границы для вашей лодки и держите запасной план внутри залива.', 'Приблизно з травня до жовтня на відкритих ділянках більше значать хвилі й шквали. На брифінгу уточніть сезонні межі для вашої яхти й залиште запасний план у затоці.', 'From roughly May to October, swell and squalls matter more on exposed legs. Confirm seasonal limits for your boat at the briefing and keep a route inside the bay in reserve.')],
    ],
    forecast: ['Thai Meteorological Department', 'https://www.tmd.go.th/en/Weather'],
    charter: [
      [t('Самостоятельная аренда в районе Пхукета', 'Самостійна оренда в районі Пхукета', 'Bareboat charter around Phuket'),
        t('Sunsail и The Moorings указывают, что принимают заявки на чартер без шкипера после оценки опыта. Dream Yacht в инструкции для Пхукета указывает на удостоверение, признаваемое местными портовыми властями. До оплаты получите от базы письменное подтверждение, что она принимает ваши документы и опыт для выбранной яхты. Окончательное решение выдачи может зависеть от проверки на месте.',
          'Sunsail і The Moorings вказують, що приймають заявки на чартер без шкіпера після оцінювання досвіду. Dream Yacht в інструкції для Пхукета згадує посвідчення, яке визнає місцева портова влада. До оплати отримайте письмове підтвердження від бази, що вона приймає ваші документи й досвід для обраної яхти. Остаточне рішення про видачу може залежати від перевірки на місці.',
          'Sunsail and The Moorings advertise bareboat charter subject to an assessment of your experience. Dream Yacht’s Phuket guide refers to a certificate recognised by the local port authorities. Before paying, get written confirmation that the base accepts your documents and experience for the particular boat. Final approval can depend on an assessment at handover.')],
      [t('Выход из Таиланда под тайским флагом', 'Вихід із Таїланду під тайським прапором', 'Leaving Thailand on a Thai-flagged yacht'),
        t('Dream Yacht отдельно указывает, что при выходе из тайских вод на яхте под тайским флагом требуются оформление и тайский шкипер на борту. Для перехода в Малайзию заранее сверяйте флаг, разрешённый район, согласие базы и порядок оформления. Этот путеводитель описывает маршруты внутри Таиланда.',
          'Dream Yacht окремо зазначає, що для виходу з тайських вод на яхті під тайським прапором потрібні оформлення й тайський шкіпер на борту. Для переходу до Малайзії заздалегідь звірте прапор, дозволений район, згоду бази й порядок оформлення. Цей путівник описує маршрути в межах Таїланду.',
          'Dream Yacht separately states that leaving Thai waters on a Thai-flagged yacht requires clearance paperwork and a Thai skipper aboard. For a passage to Malaysia, confirm the flag, cruising limits, base consent and clearance procedure in advance. This guide covers itineraries within Thailand.')],
    ],
    shore: [[t('Рейли и Ко-Паньи', 'Рейлі й Ко-Паньї', 'Railay and Koh Panyi'), t('У Рейли выделите время на прогулку между пляжами среди известняковых стен. Ко-Паньи можно посетить на местной лодке. Отдельно согласуйте остановку яхты и высадку: мелководье и движение местных лодок влияют на выбор.', 'На Рейлі виділіть час на прогулянку між пляжами серед вапнякових скель. Ко-Паньї можна відвідати місцевим човном. Окремо узгодьте зупинку яхти й висадку: на вибір впливають мілководдя та рух місцевих човнів.', 'On Railay, allow time to walk between the beaches beneath the limestone cliffs. Visit Koh Panyi by local boat. Plan the yacht stop and landing separately around shallow water and local boat traffic.')]],
    sources: [['Sunsail · Phuket base and cruising area', 'https://www.sunsail.com/yacht-charter/thailand/phuket/useful-information'], ['The Moorings · Thailand charter requirements', 'https://www.moorings.com/destinations/exotics/thailand-yacht-charters/useful-information'], ['Dream Yacht · Phuket bareboat base guide', 'https://www.dreamyachtcharter.com/wp-content/uploads/nausys/base_documents/478045/BaseGuide_Bareboat_EN_Phuket_Thailand-Phuket.pdf'], ['Thai Government · Yacht entry and exit', 'https://www.thailand.go.th/public/issue-focus-detail/booming-marine-tourism-business-heres-how-to-navigate-yacht-entry-and-exit-in-thai-waters'], ['Ao Po Grand Marina', 'https://aopograndmarina.com/'], ['Port Takola · Location', 'https://www.porttakola.com/location']],
  },
  whitsundays: {
    country: t('Австралия · Квинсленд', 'Австралія · Квінсленд', 'Australia · Queensland'),
    title: t('Острова Уитсанди под парусом', 'Острови Вітсандей під вітрилами', 'Sailing the Whitsunday Islands'),
    lead: t('Эрли-Бич и остров Гамильтон как базы, Хук и Уайтхейвен как остановки. Как собрать неделю и разобраться с приливами, буйками и зонами рифа.',
      'Ерлі-Біч і острів Гамільтон як бази, Гук і Вайтгейвен як зупинки. Як спланувати тиждень і розібратися з припливами, буями й зонами рифу.',
      'Compare Airlie Beach and Hamilton Island, then plan a week around Hook Island and Whitehaven with tides, moorings and reef zones in mind.'),
    cover: 'australia-whitehaven',
    shorePhoto: 'australia-hamilton',
    plans: [
      [t('Первая неделя вокруг Хука', 'Перший тиждень навколо Гука', 'A first week around Hook Island'), t('Из Эрли-Бич выделите день на пересечение пролива, затем подберите стоянки на Хуке по ветру. Обсудите на брифинге запасной вариант в Нара-Инлет и держите запас на возвращение к материковой базе.', 'З Ерлі-Біч виділіть день на перетин протоки, потім оберіть стоянки біля Гука за вітром. На брифінгу обговоріть запасний варіант у Нара-Інлет і залиште час на повернення до материкової бази.', 'From Airlie Beach, allow a day for the channel crossing and choose Hook Island stops by wind. Discuss Nara Inlet as an alternative at the briefing and keep time in reserve for the mainland return.')],
      [t('Уайтхейвен и Хилл-Инлет', 'Вайтгейвен і Гілл-Інлет', 'Whitehaven and Hill Inlet'), t('Запланируйте Уайтхейвен отдельным днём. Для смотровой площадки Хилл-Инлет проверьте организованный доступ или согласуйте высадку с базой. День на берегу и ночёвка на якоре требуют разных условий.', 'Заплануйте Вайтгейвен на окремий день. Для оглядового майданчика Гілл-Інлет перевірте організований доступ або узгодьте висадку з базою. День на березі й ночівля на якорі потребують різних умов.', 'Allow a separate day for Whitehaven. For Hill Inlet lookout, check organised access or agree a landing plan with the base. A shore visit and an overnight anchorage call for different conditions.')],
    ],
    places: [
      { id: 'airlie', name: t('Coral Sea Marina · Эрли-Бич', 'Coral Sea Marina · Ерлі-Біч', 'Coral Sea Marina · Airlie Beach'), point: [148.708, -20.263], note: t('Материковый вариант для встречи экипажа и снабжения. Из аэропорта Прозерпайн (PPP) нужен трансфер. Сверьте марину в договоре: часть операторов работает из Шут-Харбора.', 'Материковий варіант для зустрічі екіпажу й постачання. З аеропорту Прозерпайн (PPP) потрібен трансфер. Звірте марину в договорі: частина операторів працює із Шут-Гарбора.', 'A mainland option for crew arrivals and provisioning. Arrange a transfer from Proserpine Airport (PPP). Check your contract because some operators depart from Shute Harbour.') },
      { id: 'hamilton', name: t('Hamilton Island Marina', 'Hamilton Island Marina', 'Hamilton Island Marina'), point: [148.952, -20.347], note: t('Остров с аэропортом HTI и мариной. Некоторые операторы могут организовать здесь старт или сдачу. Уточняйте это до покупки билетов.', 'Острів з аеропортом HTI та мариною. Деякі оператори можуть організувати тут старт або повернення. Уточніть це до купівлі квитків.', 'An island with an airport (HTI) and marina. Some operators can arrange pickup or return here. Confirm before buying flights.') },
      { id: 'nara-inlet', name: t('Нара-Инлет · остров Хук', 'Нара-Інлет · острів Гук', 'Nara Inlet · Hook Island'), point: [148.918, -20.134], note: t('Длинная бухта на юге Хука. Сверьте с базой глубины, прилив, действующие зоны и возможность высадки у культурного объекта народа нгаро.', 'Довга бухта на півдні Гука. Звірте з базою глибини, приплив, чинні зони й можливість висадки біля культурної пам’ятки народу нгаро.', 'A long inlet on the south of Hook Island. Check depths, tides, current zoning and access ashore to the Ngaro cultural site with the base.') },
      { id: 'whitehaven', name: t('Уайтхейвен', 'Вайтгейвен', 'Whitehaven Beach'), point: [149.037, -20.281], note: t('Открытая береговая остановка на востоке острова Уитсанди. Условия высадки и ночёвки оцените отдельно. Сверяйте правила якорных стоянок и размещение общественных буйков по картам парка.', 'Відкрита берегова зупинка на сході острова Вітсандей. Окремо оцініть умови висадки й ночівлі. Звіряйте правила якірних стоянок і розташування громадських буїв за картами парку.', 'An exposed shore stop on the east of Whitsunday Island. Assess landing and overnight conditions separately. Use the park maps to check anchoring rules and public mooring locations.') },
    ],
    season: [
      [t('Май–октябрь', 'Травень–жовтень', 'May–October'), t('В сухой сезон юго-восточный пассат может заметно усиливаться. Смотрите официальный морской прогноз и приливы к каждому переходу.', 'У сухий сезон південно-східний пасат може помітно посилюватися. Перевіряйте офіційний морський прогноз і припливи для кожного переходу.', 'The southeast trades can strengthen noticeably in the drier months. Check the official marine forecast and tides for every passage.')],
      [t('Ноябрь–апрель', 'Листопад–квітень', 'November–April'), t('В сезон тропических циклонов уточните у оператора порядок отмены, возвращения и укрытия. Сверяйте местные предупреждения, в том числе о морских жалящих организмах.', 'У сезон тропічних циклонів уточніть в оператора порядок скасування, повернення й укриття. Звіряйте місцеві попередження, зокрема щодо морських жалких організмів.', 'During cyclone season, confirm the operator’s cancellation, return and shelter procedures. Check local warnings, including marine stinger advice.')],
    ],
    forecast: ['Bureau of Meteorology · Queensland marine', 'https://www.bom.gov.au/marine/'],
    charter: [[t('Самостоятельная аренда и брифинг', 'Самостійна оренда й брифінг', 'Bareboat charter and briefing'), t('Местные операторы предлагают самостоятельную аренду после обязательного брифинга и оценки навыков. Для каждой лодки уточните границы района, время прибытия на стоянку и способы связи с базой. При необходимости согласуйте сопровождение Sail Guide.', 'Місцеві оператори пропонують самостійну оренду після обов’язкового брифінгу й оцінювання навичок. Для кожної яхти уточніть межі району, час прибуття на стоянку й способи зв’язку з базою. За потреби узгодьте супровід Sail Guide.', 'Local operators offer bareboat charter after a compulsory briefing and skills assessment. Confirm cruising limits, anchoring times and check-ins for your boat. Arrange a Sail Guide if needed.')]],
    shore: [[t('Хилл-Инлет и остров Гамильтон', 'Гілл-Інлет і острів Гамільтон', 'Hill Inlet and Hamilton Island'), t('У Хилл-Инлет главное впечатление — рисунок песчаных отмелей со смотровой площадки. Гамильтон подходит для неспешной остановки с прогулкой от марины и пополнением запасов.', 'У Гілл-Інлет головне враження — малюнок піщаних мілин з оглядового майданчика. Гамільтон підходить для неквапливої зупинки з прогулянкою від марини й поповненням запасів.', 'At Hill Inlet, the lookout is the place to see the patterns of the sandbanks. Hamilton Island suits a slower marina stop, a walk ashore and another provisioning run.')]],
    sources: [['Tourism Whitsundays · Bareboating', 'https://www.tourismwhitsundays.com.au/experiences/overnight-boating/bareboating'], ['Whitsunday Escape · Experience requirements', 'https://www.whitsundayescape.com/how-it-works/experience-requirements/'], ['Queensland Parks · Hill Inlet', 'https://parks.qld.gov.au/parks/whitsunday-islands/journeys/hill-inlet-lookout-track'], ['Queensland · Public moorings and no-anchoring areas', 'https://www.qld.gov.au/environment/coasts-waterways/marine-parks/public-moorings-reef-protection-areas'], ['Great Barrier Reef Marine Park Authority · Whitsundays', 'https://www.gbrmpa.gov.au/access/locations/townsvillewhitsundays-site-specific-management']],
  },
} satisfies Record<string, WorldGuide>);

export type WorldGuideId = string;
