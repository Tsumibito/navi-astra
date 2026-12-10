import frenchOverlays from './i18n/tag-guides-fr.json' with { type: 'json' };
import germanOverlays from './i18n/tag-guides-de.json' with { type: 'json' };

/** @typedef {Record<'ru' | 'ua' | 'en', string> & Partial<Record<'fr' | 'de', string>>} Localized */
/** @typedef {{ title: Localized, text: Localized, href?: string, terms?: string[] }} Section */
/** @typedef {{
 *   title: Localized, intro: Localized, sections: Section[], sectionsTitle?: Localized,
 *   posts?: string[], questions?: { q: Localized, a: Localized }[]
 * }} TagGuide */

/** @param {string} ru @param {string} ua @param {string} en */
const tr = (ru, ua, en) => ({ ru, ua, en });

/** @type {Record<string, TagGuide | undefined>} */
const baseTagGuides = {
  'sailing-routes': {
    sectionsTitle: tr('Куда пойти', 'Куди піти', 'Where to sail'),
    title: tr('Яхтенные маршруты по дням', 'Яхтові маршрути за днями', 'Sailing itineraries by day'),
    intro: tr(
      'Выберите акваторию, стартовую марину и длительность. Сверьте мили по каждому переходу и оставьте время на погоду и возврат лодки.',
      'Оберіть акваторію, стартову марину й тривалість. Звірте милі на кожному переході та залиште час на погоду й повернення човна.',
      'Choose a cruising area, departure marina and trip length. Check the mileage for each leg and leave time for weather and returning the boat.',
    ),
    sections: [
      {
        title: tr('Саронический залив за неделю', 'Саронічна затока за тиждень', 'A week in the Saronic Gulf'),
        text: tr('Алимос, Эгина, Порос и Идра. В плане есть переходы по дням, расстояния в [[nautical mile|морских милях]] и вариант с дополнительной ночью на Поросе.', 'Алімос, Егіна, Порос та Ідра. У плані є переходи за днями, відстані в [[nautical mile|морських милях]] і варіант із додатковою ніччю на Поросі.', 'Alimos, Aegina, Poros and Hydra, with daily legs, distances in [[nautical mile|nautical miles]] and an option to spend an extra night in Poros.'),
        href: '/yacht-routes/greece/saronic-gulf/alimos-aegina-poros-hydra/',
        terms: ['nautical mile', 'waypoint'],
      },
      {
        title: tr('Эльба из Скарлино или Пунта-Ала', 'Ельба зі Скарліно або Пунта-Ала', 'Elba from Scarlino or Punta Ala'),
        text: tr('Сравните базы, выберите первую гавань на Эльбе и оставьте запас на обратный переход.', 'Порівняйте бази, оберіть першу гавань на Ельбі й залиште запас на зворотний перехід.', 'Compare charter bases, pick your first harbour on Elba and leave time for the return crossing.'),
        href: '/yacht-routes/italy/tuscany/elba-from-scarlino/',
      },
      {
        title: tr('Выбрать акваторию', 'Обрати акваторію', 'Choose a cruising area'),
        text: tr('Сравните страны и побережья на карте. Проверьте, где можно принять лодку и какие гавани есть в пределах дневного перехода.', 'Порівняйте країни й узбережжя на карті. Перевірте, де можна прийняти човен і які гавані є в межах денного переходу.', 'Compare countries and coasts on the map. Find a charter base and nearby ports within a day’s sail.'),
        href: '/sailing-regions/',
      },
    ],
  },
  'yacht-charter': {
    sectionsTitle: tr('Что проверить до бронирования', 'Що перевірити до бронювання', 'What to check before booking'),
    title: tr('Подготовка к чартеру яхты', 'Підготовка до чартеру яхти', 'Preparing for a yacht charter'),
    intro: tr(
      'Проверьте документы экипажа, сравните форматы аренды и соберите список вопросов по депозиту, приёмке и возврату яхты.',
      'Перевірте документи екіпажу, порівняйте формати оренди й підготуйте запитання про депозит, приймання та повернення яхти.',
      'Check crew paperwork, compare charter formats and prepare questions about the deposit, handover and return.',
    ),
    posts: ['kakie-yahtennye-prava-nuzhny-dlya-chartera', 'katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya', 'yahtennaya-marina-eto-i-chem-otlichaetsya-port-ot-mariny-dlya-yaht', 'den-na-yahte-podrobnyy-gayd-dlya-novichkov'],
    sections: [
      {
        title: tr('Документы шкипера', 'Документи шкіпера', 'Skipper qualifications'),
        text: tr('До предоплаты отправьте оператору копии удостоверений и уточните, нужен ли второй член экипажа с подтверждённым опытом.', 'До передоплати надішліть операторові копії посвідчень і з’ясуйте, чи потрібен другий член екіпажу з підтвердженим досвідом.', 'Send the operator copies of your qualifications before paying. Ask whether a second crew member needs documented experience.'),
        href: '/blog/kakie-yahtennye-prava-nuzhny-dlya-chartera/',
      },
      {
        title: tr('Бюджет и приёмка', 'Бюджет і приймання', 'Budget and handover'),
        text: tr('Попросите полную разбивку цены и условия депозита. Запишите время приёмки, крайний срок возврата и контакт базы в [[marina|марине]] на случай поломки.', 'Попросіть повний розрахунок ціни й умови депозиту. Запишіть час приймання, крайній строк повернення та контакт бази в [[marina|марині]] на випадок поломки.', 'Ask for an itemised price and the deposit terms. Record the handover time, return deadline and the [[marina|marina]] base’s breakdown contact.'),
        href: '/charter/',
        terms: ['catamaran', 'marina'],
      },
    ],
  },
  mooring: {
    sectionsTitle: tr('Выберите манёвр', 'Оберіть маневр', 'Choose a manoeuvre'),
    title: tr('Швартовка яхты у причала', 'Швартування яхти біля причалу', 'Mooring a yacht at a dock'),
    intro: tr(
      'Сравните швартовку лагом и кормой. Подготовьте концы и кранцы до захода, оцените боковой ветер и заранее выберите вариант отхода.',
      'Порівняйте швартування бортом і кормою. Підготуйте кінці й кранці до заходу, оцініть бічний вітер і заздалегідь оберіть варіант відходу.',
      'Compare alongside and stern-to mooring. Set out lines and fenders before the approach, assess crosswind and agree on an escape plan.',
    ),
    sections: [
      {
        title: tr('Лагом к понтону', 'Бортом до понтона', 'Alongside a pontoon'),
        text: tr('Выставьте [[fender|кранцы]] по высоте понтона. Подготовьте носовой и кормовой концы и [[spring line|шпринг]], который ограничит движение яхты вдоль причала.', 'Виставте [[fender|кранці]] на висоті понтона. Підготуйте носовий і кормовий кінці та [[spring line|шпринг]], який обмежить рух яхти вздовж причалу.', 'Set [[fender|fenders]] at pontoon height. Prepare bow and stern lines and a [[spring line|spring]] to limit fore-and-aft movement.'),
        href: '/blog/shvartovka-lagom-eto-prosto/',
        terms: ['fender', 'spring line', 'mooring line'],
      },
      {
        title: tr('Кормой и при боковом ветре', 'Кормою та за бічного вітру', 'Stern-to and in a crosswind'),
        text: tr('Уточните способ крепления носа. При боковом ветре согласуйте, какой конец подаётся первым, и обозначьте момент, когда экипаж прекращает заход и повторяет манёвр.', 'З’ясуйте спосіб кріплення носа. За бічного вітру погодьте, який кінець подається першим, і визначте момент, коли екіпаж припиняє захід і повторює маневр.', 'Confirm how the bow will be secured. In a crosswind, agree which line goes ashore first and when the crew will call off the approach and try again.'),
        href: '/blog/populyarnye-vidy-shvartovok-dlya-bezopasnoy-stoyanki-parusnyh-yaht/',
      },
    ],
  },
  anchoring: {
    title: tr('Якорная стоянка на яхте', 'Якірна стоянка на яхті', 'Anchoring a yacht'),
    intro: tr('Выберите место по грунту, глубине и укрытию. Оцените пространство для разворота яхты и проверьте, держит ли якорь.', 'Оберіть місце за ґрунтом, глибиною й укриттям. Оцініть простір для розвороту яхти та перевірте, чи тримає якір.', 'Choose a spot by seabed, depth and shelter. Check swinging room and confirm the anchor has set.'),
    sections: [
      {
        title: tr('Место и постановка', 'Вибір місця й постановка', 'Choosing a spot and setting the anchor'),
        text: tr('Сверьте прогноз и ограничения на карте. Учитывайте изменение глубины при расчёте [[anchor scope|длины вытравленной цепи]] и держите запас до берега и соседних лодок на случай смены ветра.', 'Звірте прогноз та обмеження на карті. Зважайте на зміну глибини, коли визначаєте [[anchor scope|довжину витравленого ланцюга]], й залиште запас до берега та сусідніх човнів на випадок зміни вітру.', 'Check the forecast and charted restrictions. Allow for depth changes when calculating [[anchor scope|scope]], and leave room from shore and other boats if the wind shifts.'),
        href: '/blog/postanovka-yahty-na-yakor-rukovodstvo-dlya-novichkov/',
        terms: ['anchor', 'anchor scope', 'anchor chain'],
      },
      {
        title: tr('Подбор якоря', 'Вибір якоря', 'Choosing an anchor'),
        text: tr('Сравните форму лап, тип грунта и совместимость якоря с носовым роульсом. Проверьте, удобно ли его поднимать и фиксировать на ходу.', 'Порівняйте форму лап, тип ґрунту й сумісність якоря з носовим роульсом. Перевірте, чи зручно його підіймати та фіксувати на ходу.', 'Compare fluke shape, seabed compatibility and fit on the bow roller. Check whether it is easy to retrieve and secure underway.'),
        href: '/blog/vidy-yakorey-na-sovremennoy-parusnoy-yahte/',
      },
    ],
  },
  'yacht-reviews': {
    title: tr('Обзоры яхт и сравнение типов', 'Огляди яхт і порівняння типів', 'Yacht reviews and boat comparisons'),
    intro: tr(
      'Сравните однокорпусные яхты и катамараны по планировке, осадке и работе экипажа, прежде чем составлять список моделей для осмотра.',
      'Порівняйте однокорпусні яхти й катамарани за плануванням, осадкою та роботою екіпажу, перш ніж складати список моделей для огляду.',
      'Compare monohulls and catamarans by layout, draught and crew workload before shortlisting models to inspect.',
    ),
    sectionsTitle: tr('Что проверить на борту', 'Що перевірити на борту', 'What to check aboard'),
    questions: [{
      q: tr('Что сравнить у двух версий одной модели?', 'Що порівняти у двох версіях однієї моделі?', 'What should I compare between two versions of the same model?'),
      a: tr('Сверьте год, планировку кают, вариант киля и осадку, парусное вооружение и список опций. Даже при одинаковом названии модели эти параметры могут различаться.', 'Звірте рік, планування кают, варіант кіля й осадку, вітрильне озброєння та список опцій. Навіть за однакової назви моделі ці параметри можуть різнитися.', 'Check the year, cabin layout, keel option and draught, rig and equipment list. Boats with the same model name can differ on each of these points.'),
    }],
    posts: ['katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya', 'vidy-parusnyh-yaht---raznovidnosti-i-otlichiya', 'vidy-kiley-parusnoy-yahty-kak-razobratsya', 'zachem-na-yahte-dva-shturvala-podrobnyy-gid-dlya-novichkov'],
    sections: [
      {
        title: tr('Сравните планировку и размеры', 'Порівняйте планування й розміри', 'Compare layout and dimensions'),
        text: tr('Сверьте число отдельных кают и проходы по палубе. Спросите о ширине места в марине и проверьте [[draught|осадку]] для мелководных стоянок.', 'Звірте кількість окремих кают і проходи палубою. Запитайте про ширину місця в марині й перевірте [[draught|осадку]] для мілководних стоянок.', 'Count the separate cabins and check access along the deck. Ask about berth width and check the [[draught|draught]] for shallow stops.'),
        terms: ['catamaran', 'monohull', 'draught'],
      },
      {
        title: tr('Что проверить с места рулевого', 'Що перевірити з місця стернового', 'What to check from the helm'),
        text: tr('Сядьте за штурвал и проверьте видимость носа, кормы и борта. Попросите показать, как экипаж подаёт концы и добирается до лебёдок.', 'Сядьте за штурвал і перевірте видимість носа, корми й борту. Попросіть показати, як екіпаж подає кінці та дістається до лебідок.', 'Sit at the helm and check the view of bow, stern and side deck. Ask the crew to show how they lead dock lines and reach the winches.'),
        terms: ['cockpit', 'keel'],
      },
    ],
  },
  'yacht-shows': {
    title: tr('Яхтенные выставки Европы', 'Яхтові виставки Європи', 'European boat shows'),
    intro: tr(
      'Три выставки сезона 2027 для сравнения лодок и оборудования. Перед поездкой проверьте список участников, билеты и правила доступа на борт у организатора.',
      'Три виставки сезону 2027 для порівняння човнів та обладнання. Перед поїздкою перевірте перелік учасників, квитки й правила доступу на борт у організатора.',
      'Three 2027 shows for comparing boats and equipment. Check the exhibitors, tickets and boarding arrangements with the organiser before travelling.',
    ),
    sectionsTitle: tr('Выставки и даты', 'Виставки й дати', 'Shows and dates'),
    questions: [{
      q: tr('Как выбрать выставку для осмотра парусной яхты?', 'Як обрати виставку для огляду вітрильної яхти?', 'Which show should I choose to inspect a sailing yacht?'),
      a: tr('Проверьте, будет ли на выставке нужная модель и можно ли осмотреть её изнутри. В Каннах парусная зона находится в Port Canto. В Дюссельдорфе ищите павильон по каталогу экспонентов.', 'Перевірте, чи буде на виставці потрібна модель і чи можна оглянути її зсередини. У Каннах вітрильна зона розташована в Port Canto. У Дюссельдорфі шукайте павільйон у каталозі учасників.', 'Check whether the model you want is listed and whether you can go aboard. In Cannes the Sailing Area is at Port Canto. In Düsseldorf use the exhibitor directory to find the hall.'),
    }],
    posts: ['vidy-parusnyh-yaht---raznovidnosti-i-otlichiya', 'katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya'],
    sections: [
      {
        title: tr('boot Düsseldorf · 23–31 января 2027', 'boot Düsseldorf · 23–31 січня 2027', 'boot Düsseldorf · 23–31 January 2027'),
        text: tr('Павильоны Messe Düsseldorf. Найдите на плане залы парусных яхт и поставщиков оборудования, если хотите совместить осмотр лодок и подбор оснащения.', 'Павільйони Messe Düsseldorf. Знайдіть на плані зали вітрильних яхт і постачальників обладнання, якщо хочете поєднати огляд човнів і вибір оснащення.', 'An indoor show at Messe Düsseldorf. Use the hall plan to find sailing yachts and equipment suppliers in the same visit.'),
        href: 'https://www.boot.com/en/Exhibit/Information/Data_Facts',
      },
      {
        title: tr('Cannes Yachting Festival · 7–12 сентября 2027', 'Cannes Yachting Festival · 7–12 вересня 2027', 'Cannes Yachting Festival · 7–12 September 2027'),
        text: tr('Выставка на воде в двух портах. Для парусных яхт и катамаранов начните с Port Canto. Согласуйте с верфью время осмотра интересующих моделей.', 'Виставка на воді у двох портах. Для вітрильних яхт і катамаранів почніть із Port Canto. Узгодьте з верф’ю час огляду потрібних моделей.', 'An afloat show across two harbours. Start at Port Canto for sailing yachts and catamarans. Ask the builder about appointments for your shortlisted models.'),
        href: 'https://www.cannesyachtingfestival.com/en-gb/practical-information/plan-your-visit.html',
      },
      {
        title: tr('Southampton International Boat Show · 18–25 сентября 2027', 'Southampton International Boat Show · 18–25 вересня 2027', 'Southampton International Boat Show · 18–25 September 2027'),
        text: tr('Выставка у городской набережной, вход со стороны Mayflower Park. Сверьте список лодок и программу на воде, прежде чем выбирать день посещения.', 'Виставка біля міської набережної, вхід із боку Mayflower Park. Звірте список човнів і програму на воді, перш ніж обрати день відвідування.', 'A waterfront show with access from Mayflower Park. Check the boat list and on-water programme before choosing which day to visit.'),
        href: 'https://www.southamptonboatshow.com/',
      },
      {
        title: tr('Подготовьтесь к осмотру', 'Підготуйтеся до огляду', 'Prepare for a viewing'),
        text: tr('Выберите несколько моделей заранее. На борту запишите, видно ли причал с места рулевого, удобно ли спускаться в каюты и что входит в базовую комплектацию.', 'Оберіть кілька моделей заздалегідь. На борту запишіть, чи видно причал з місця стернового, чи зручно спускатися в каюти та що входить до базової комплектації.', 'Shortlist a few models in advance. On board, note visibility from the helm, access to the cabins and what comes in the standard specification.'),
        href: '/tags/yacht-reviews/',
      },
    ],
  },
};

function addTranslatedLocales(source, french, german) {
  if (Array.isArray(source)) {
    return source.map((value, index) => addTranslatedLocales(value, french?.[index], german?.[index]));
  }
  if (!source || typeof source !== 'object') return source;
  if ('ru' in source && 'ua' in source && 'en' in source && typeof french === 'string' && typeof german === 'string') {
    return { ...source, fr: french, de: german };
  }
  return Object.fromEntries(Object.entries(source).map(([key, value]) => [
    key,
    addTranslatedLocales(value, french?.[key], german?.[key]),
  ]));
}

/** @type {Record<string, TagGuide | undefined>} */
export const tagGuides = Object.fromEntries(Object.entries(baseTagGuides).map(([slug, guide]) => [
  slug,
  addTranslatedLocales(guide, frenchOverlays.tagGuides[slug], germanOverlays.tagGuides[slug]),
]));
