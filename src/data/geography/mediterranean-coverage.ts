import type { Copy, ReferenceLink } from './sailing-region-types';
import type { MediterraneanRegion } from './mediterranean-regions';

const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];
const turkishPorts: ReferenceLink = ['Türkiye Ministry of Culture and Tourism · Marinas', 'https://www.ktb.gov.tr/EN-99329/marinas.html'];
const croatianPorts: ReferenceLink = ['Croatian Ministry of the Sea · Marinas', 'https://mmpi.gov.hr/sea/nautics/marinas/8483'];

const planned = {
  'istanbul-marmara': {
    title: t('Стамбул, Принцевы острова и Мраморное море', 'Стамбул, Принцеві острови й Мармурове море', 'Istanbul, the Princes’ Islands and the Sea of Marmara'),
    summary: t('Каламыш, Атакёй и Ялова. Сравнить городские базы и короткие выходы к островам с учётом паромного движения.', 'Каламиш, Атакьой і Ялова. Порівняти міські бази й короткі виходи до островів з огляду на рух поромів.', 'Kalamış, Ataköy and Yalova. Compare urban bases and short passages to the islands with ferry traffic in mind.'),
    source: turkishPorts,
  },
  'dardanelles-bozcaada': {
    title: t('Дарданеллы, Чанаккале и Бозджаада', 'Дарданелли, Чанаккале й Бозджаада', 'The Dardanelles, Çanakkale and Bozcaada'),
    summary: t('Чанаккале как точка ожидания. В отдельной справке проверить судоходство в проливе, погоду и заходы на Бозджааду и Гёкчеаду.', 'Чанаккале як точка очікування. В окремій довідці перевірити рух у протоці, погоду й заходи на Бозджааду та Гьокчеаду.', 'Use Çanakkale as the staging point. Verify strait traffic, weather and arrival information for Bozcaada and Gökçeada.'),
    source: ['Go Türkiye · Ports of call', 'https://goturkiye.com/cruising/cruising-turkiye'],
  },
  'ayvalik-north-aegean': {
    title: t('Айвалык и северная Эгеида', 'Айвалик і північна Егейська акваторія', 'Ayvalık and the North Aegean'),
    summary: t('Айвалык, Джунда и Дикили. Проверить гостевые причалы и правила посещения природного парка Айвалыкских островов.', 'Айвалик, Джунда й Дікілі. Перевірити гостьові причали й правила відвідування природного парку Айвалицьких островів.', 'Ayvalık, Cunda and Dikili. Verify visitor berths and the rules for the Ayvalık Islands nature park.'),
    source: turkishPorts,
  },
  'kusadasi-didim': {
    title: t('Кушадасы, Дилек и Дидим', 'Кушадаси, Ділек і Дідім', 'Kuşadası, Dilek and Didim'),
    summary: t('Сравнить базы Кушадасы и Дидима. Добавить поездки в Эфес и Милет и проверить правила у полуострова Дилек.', 'Порівняти бази Кушадаси й Дідіма. Додати поїздки до Ефеса й Мілета та перевірити правила біля півострова Ділек.', 'Compare the Kuşadası and Didim bases, add trips to Ephesus and Miletus, and verify rules off the Dilek Peninsula.'),
    source: turkishPorts,
  },
  'antalya-kemer': {
    title: t('Анталья, Кемер и Фаселис', 'Анталія, Кемер і Фаселіс', 'Antalya, Kemer and Phaselis'),
    summary: t('Анталья и Кемер как базы. Развести Фаселис, Чиралы и Олимпос как морские остановки и поездки по суше.', 'Анталія й Кемер як бази. Розділити Фаселіс, Чирали й Олімпос як морські зупинки та поїздки суходолом.', 'Compare the Antalya and Kemer bases. Distinguish stops by yacht from shore trips to Phaselis, Çıralı and Olympos.'),
    source: ['Go Türkiye · Turkish Riviera', 'https://goturkiye.com/turkishriviera/blue-voyage'],
  },
  'alanya-mersin': {
    title: t('Аланья, Анамур и Мерсин', 'Аланія, Анамур і Мерсін', 'Alanya, Anamur and Mersin'),
    summary: t('Длинные переходы восточного берега. Проверить, какие порты принимают яхты, и найти подтверждённые места для промежуточной остановки.', 'Довгі переходи східного узбережжя. Перевірити, які порти приймають яхти, і знайти підтверджені місця для проміжної зупинки.', 'Longer legs on the eastern coast. Confirm which ports accept visiting yachts and identify verified intermediate stops.'),
    source: turkishPorts,
  },
  'hvar-vis': {
    title: t('Хвар, Паклени, Вис и Комижа', 'Хвар, Паклені, Віс і Коміжа', 'Hvar, the Pakleni Islands, Vis and Komiža'),
    summary: t('Отдельная глава про внешние острова. Сравнить Хвар и Палмижану, порт Вис и Комижу, оставить запас для открытого перехода.', 'Окрема глава про зовнішні острови. Порівняти Хвар і Палміжану, порт Віс і Коміжу, залишити запас для відкритого переходу.', 'An outer-island guide comparing Hvar and Palmižana, Vis and Komiža, with time in reserve for exposed passages.'),
    source: croatianPorts,
  },
  'korcula-lastovo': {
    title: t('Корчула, Пелешац и Ластово', 'Корчула, Пелєшац і Ластово', 'Korčula, Pelješac and Lastovo'),
    summary: t('Корчула и Вела-Лука как разные заходы. Проверить правила стоянок природного парка Ластово и условия в Пелешацком канале.', 'Корчула й Вела-Лука як різні заходи. Перевірити правила стоянок у природному парку Ластово й умови в Пелєшацькому каналі.', 'Compare arrivals at Korčula and Vela Luka. Verify mooring rules in Lastovo Nature Park and conditions in the Pelješac Channel.'),
    source: croatianPorts,
  },
  'dubrovnik-mljet': {
    title: t('Дубровник, Элафитские острова и Млет', 'Дубровник, Елафітські острови й Млет', 'Dubrovnik, the Elaphiti Islands and Mljet'),
    summary: t('Дубровник и Слано как базы, Шипан и Лопуд как близкий круг, Млет как отдельный выход с правилами нацпарка.', 'Дубровник і Слано як бази, Шипан і Лопуд як близьке коло, Млет як окремий вихід із правилами нацпарку.', 'Use Dubrovnik or Slano as a base, Šipan and Lopud for a short circuit, and Mljet for a separate national park visit.'),
    source: ['Mljet National Park · Information for yachts', 'https://np-mljet.hr/information-for-yachtmen/?lang=en'],
  },
} satisfies Record<string, { title: Copy; summary: Copy; source: ReferenceLink }>;

type CoverageId = MediterraneanRegion | keyof typeof planned;
export const coverageOrder = {
  turkey: ['istanbul-marmara', 'dardanelles-bozcaada', 'ayvalik-north-aegean', 'cesme-sigacik', 'kusadasi-didim', 'bodrum-gokova', 'marmaris-datca', 'gocek-fethiye', 'kas-kekova', 'antalya-kemer', 'alanya-mersin'],
  croatia: ['istria', 'kvarner', 'kornati', 'sibenik-krka', 'split-islands', 'hvar-vis', 'korcula-lastovo', 'dubrovnik-mljet'],
  montenegro: ['boka-kotor', 'budva-bar'],
  albania: ['vlore-karaburun', 'albanian-riviera'],
} satisfies Record<string, readonly CoverageId[]>;

export const plannedSailingRegions: Partial<Record<CoverageId, { title: Copy; summary: Copy; source: ReferenceLink }>> = planned;
