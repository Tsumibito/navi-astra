import { blueDream, dreamYachtPozzuoli, naplesPorts } from './naples-ports';
import type { WorldGuide } from './world-sailing';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];
const procida = 'https://marinedi.com/en/marina-di-procida/';
const nettuno = 'https://nettunoamp.it/area-protetta.php';
const minimes = 'https://www.portlarochelle.com/basins-and-services/port-des-minimes-la-rochelle/';
const saintMartin = 'https://la.charente-maritime.fr/ports-plaisance/saint-martin-de-re';
const aix = 'https://la.charente-maritime.fr/ports-plaisance/port-lile-daix';
const boyardville = 'https://www.portlarochelle.com/en/surrounding-ports/boyardville/';
const meteofrance = 'https://meteofrance.com/meteo-marine';

export const naplesAndLaRochelle = {
  'gulf-of-naples': {
    country: t('Италия · Кампания', 'Італія · Кампанія', 'Italy · Campania'),
    title: t('Неаполитанский залив под парусом', 'Неаполітанська затока під вітрилами', 'Sailing the Bay of Naples'),
    lead: t(
      'Неделя на яхте вокруг Прочиды и Искьи. Где начать, стоит ли добавлять Капри и как выбрать остановку у островов.',
      'Тиждень на яхті навколо Прочиди та Іскії. Де почати, чи варто додавати Капрі та як обрати зупинку біля островів.',
      'A sailing week around Procida and Ischia. Where to start, whether to add Capri and how to choose an island stop.',
    ),
    cover: 'procida-corricella',
    shorePhoto: 'ischia-aragonese-castle',
    plans: [
      [t('Прочида и Искья', 'Прочида та Іскія', 'Procida and Ischia'), t(
        'Начните с Прочиды или подтвердите выдачу на материковом берегу залива. Оставьте день на Корричеллу и старый город Прочиды, затем выберите гавань Искьи по погоде и планам на берегу. Если прогноз ухудшится, ограничьте неделю двумя островами.',
        'Почніть із Прочиди або підтвердьте видачу на материковому березі затоки. Залиште день на Корричеллу й старе місто Прочиди, далі оберіть гавань Іскії за погодою та планами на березі. Якщо прогноз погіршиться, обмежте тиждень двома островами.',
        'Start on Procida or confirm handover on the mainland shore of the bay. Spend a day on Corricella and Procida old town, then choose an Ischia harbour based on weather and plans ashore. Keep the week to two islands if the forecast deteriorates.',
      )],
      [t('Капри как отдельная остановка', 'Капрі як окрема зупинка', 'Capri as a separate stop'), t(
        'Если экипаж хочет добавить Капри, проверьте гостевые места и оставьте день на возврат к базе. При старте в западной части залива поездка на побережье Амальфи потребует отдельного плана по времени и погоде.',
        'Якщо екіпаж хоче додати Капрі, перевірте гостьові місця й залиште день на повернення до бази. На старті в західній частині затоки поїздка на узбережжя Амальфі потребуватиме окремого плану за часом і погодою.',
        'To add Capri, check visitor berths and keep a day in reserve to return to base. From the western bay, a trip to the Amalfi coast needs its own time and weather plan.',
      )],
    ],
    places: [
      { id: 'procida-marina', name: t('Прочида · Марина-Гранде', 'Прочида · Марина-Гранде', 'Procida · Marina Grande'), point: [14.027, 40.768], url: procida,
        note: t('Гостевая марина у главного порта острова. При прилёте в Неаполь (NAP) сначала сверьте нужный паромный терминал и рейс, затем понтон выдачи яхты.', 'Гостьова марина біля головного порту острова. Після прильоту в Неаполь (NAP) спочатку звірте поромний термінал і рейс, потім понтон видачі яхти.', 'Visitor marina beside the island’s main port. After flying into Naples (NAP), check your ferry terminal and sailing, then confirm the yacht handover pontoon.') },
      { id: 'pozzuoli', name: naplesPorts.pozzuoli.name, point: naplesPorts.pozzuoli.point, note: naplesPorts.pozzuoli.lead },
      { id: 'corricella', name: t('Корричелла', 'Корричелла', 'Corricella'), point: [14.032, 40.761],
        note: t('Рыбацкая гавань под холмом Терра-Мурата. Сюда удобно прийти пешком после швартовки в Марина-Гранде, оставив яхту на подтверждённом месте.', 'Рибальська гавань під пагорбом Терра-Мурата. Сюди зручно прийти пішки після швартування в Марина-Гранде, залишивши яхту на підтвердженому місці.', 'Fishing harbour below Terra Murata. Walk here after berthing in Marina Grande, leaving the yacht at its confirmed berth.') },
      { id: 'ischia-porto', name: t('Искья-Порто', 'Іскія-Порто', 'Ischia Porto'), point: [13.940, 40.745],
        note: t('Городской порт с паромным движением. Проверьте гостевой причал и правила захода, затем планируйте поездку в Искья-Понте к Арагонскому замку.', 'Міський порт із поромним рухом. Перевірте гостьовий причал і правила заходу, далі плануйте поїздку до Іскія-Понте й Арагонського замку.', 'Town harbour with ferry traffic. Confirm a visitor berth and entry instructions, then plan the trip to Ischia Ponte and the Aragonese Castle.') },
      { id: 'casamicciola', name: t('Искья · Казамиччола', 'Іскія · Казаміччола', 'Ischia · Casamicciola'), point: [13.909, 40.7507], url: 'https://www.marinadicasamicciola.it/en/marina.html',
        note: t('Гостевая марина на северном берегу. Сравните с Искья-Порто по месту стоянки и планам на берегу.', 'Гостьова марина на північному березі. Порівняйте з Іскія-Порто за місцем стоянки й планами на березі.', 'Visitor marina on the north coast. Compare it with Ischia Porto for berthing and your plans ashore.') },
      { id: 'capri', name: t('Капри · Марина-Гранде', 'Капрі · Марина-Гранде', 'Capri · Marina Grande'), point: [14.242, 40.558],
        note: t('Порт под городом Капри. Сверьте наличие мест заранее и оставьте Прочиду или Искью в исходном плане, если подтверждения нет.', 'Порт під містом Капрі. Звірте наявність місць заздалегідь і залиште Прочиду або Іскію в початковому плані, якщо підтвердження немає.', 'Harbour below Capri town. Check availability ahead and keep Procida or Ischia in the original plan if you cannot confirm a berth.') },
    ],
    season: [[t('Весна, лето и начало осени', 'Весна, літо й початок осені', 'Spring, summer and early autumn'), t(
      'В июле и августе согласовывайте популярные гавани заранее. Весной и осенью проверяйте работу служб по датам поездки. Для открытого участка к Капри смотрите ветер и волну отдельно от прогноза в Неаполе.',
      'У липні й серпні погоджуйте популярні гавані заздалегідь. Навесні й восени перевіряйте роботу служб на дати поїздки. Для відкритої ділянки до Капрі дивіться вітер і хвилю окремо від прогнозу в Неаполі.',
      'Book popular harbours ahead in July and August. Check service hours for your dates in spring and autumn. For the open leg to Capri, check wind and sea state separately from the Naples city forecast.',
    )]],
    forecast: ['Aeronautica Militare · Meteomar', 'https://www-static.meteoam.it/maps/index.html?flyto=40%2C14%2C5&map=meteomar'],
    charter: [[t('Район плавания и охраняемые зоны', 'Район плавання й охоронні зони', 'Cruising area and protected zones'), t(
      'До поездки уточните адрес выдачи, место возврата и документы экипажа. У Прочиды, Искьи и Вивары сверяйте зонирование морского парка Regno di Nettuno для конкретной бухты.',
      'До поїздки уточніть адресу видачі, місце повернення й документи екіпажу. Біля Прочиди, Іскії та Вівари звіряйте зонування морського парку Regno di Nettuno для конкретної бухти.',
      'Confirm the pickup address, return location and crew paperwork before travelling. Around Procida, Ischia and Vivara, check the Regno di Nettuno rules for the specific bay.',
    )]],
    shore: [[t('Терра-Мурата и Арагонский замок', 'Терра-Мурата й Арагонський замок', 'Terra Murata and the Aragonese Castle'), t(
      'На Прочиде совместите подъём к Терра-Мурате с прогулкой по Корричелле. На Искье выделите время отдельно на Искья-Понте и замок, до которого ведёт дамба.',
      'На Прочиді поєднайте підйом до Терра-Мурати з прогулянкою Корричеллою. На Іскії виділіть час окремо на Іскія-Понте й замок, до якого веде дамба.',
      'On Procida, pair the climb to Terra Murata with a walk through Corricella. On Ischia, set aside time for Ischia Ponte and the castle at the end of the causeway.',
    )]],
    sources: [['Marinedi · Marina di Procida', procida], ['Blue Dream Charter · Procida', blueDream], ['Dream Yacht Worldwide · Pozzuoli base', dreamYachtPozzuoli], ['Regno di Nettuno · Zoning', nettuno], ['Ministero della Cultura · Procida', 'https://capitalidellacultura.cultura.gov.it/procida/']],
  },
  'la-rochelle-charente-islands': {
    country: t('Франция · Бискайский залив', 'Франція · Біскайська затока', 'France · Bay of Biscay'),
    title: t('Ла-Рошель и Шарантские острова под парусом', 'Ла-Рошель і Шарантські острови під вітрилами', 'Sailing La Rochelle and the Charente islands'),
    lead: t(
      'Порт Ле-Миним, острова Ре, Экс и Олерон. На какие приливные окна смотреть и где оставить резерв на возвращение.',
      'Порт Ле-Мінім, острови Ре, Екс і Олерон. На які припливні вікна зважати й де залишити запас на повернення.',
      'Port des Minimes and the islands of Ré, Aix and Oléron. Which tidal windows to check and where to keep a return buffer.',
    ),
    cover: 'la-rochelle-minimes',
    shorePhoto: 'saint-martin-re-harbour',
    plans: [
      [t('Короткий выход из Ле-Миним', 'Короткий вихід із Ле-Мінім', 'A short trip from Les Minimes'), t(
        'Для первого выхода выберите одну цель и время возврата. Если окно входа в островную гавань не подходит, останьтесь ближе к базе и прогуляйтесь по старому порту Ла-Рошели.',
        'Для першого виходу оберіть одну ціль і час повернення. Якщо вікно входу в острівну гавань незручне, залишіться ближче до бази й прогуляйтеся старим портом Ла-Рошелі.',
        'Choose one destination and a return time for the first outing. If the island harbour’s access window is awkward, stay nearer the base and walk around La Rochelle’s old port.',
      )],
      [t('Два района за неделю', 'Два райони за тиждень', 'Two areas in one week'), t(
        'Выделите отдельные дни на северный выход к Ре и южный к Экс и восточному берегу Олерона. Для захода в Сен-Мартен и Бойярвиль проверьте ограничения каждой гавани, остаток глубины и запасной вариант до выхода.',
        'Виділіть окремі дні на північний вихід до Ре та південний до Екса й східного берега Олерона. Для заходу в Сен-Мартен і Боярвіль перевірте обмеження кожної гавані, запас глибини й запасний варіант до виходу.',
        'Plan separate days for Ré to the north and for Aix and the east coast of Oléron to the south. Check each harbour’s access restrictions, under-keel clearance and fallback option before setting off for Saint-Martin or Boyardville.',
      )],
    ],
    places: [
      { id: 'les-minimes', name: t('Ла-Рошель · Ле-Миним', 'Ла-Рошель · Ле-Мінім', 'La Rochelle · Les Minimes'), point: [-1.167, 46.145], url: minimes,
        note: t('Основная яхтенная гавань. Сверьте схему порта и номер понтона выдачи: старый порт и Ле-Миним — разные места. Из вокзала или аэропорта LRH сравните автобус и такси по дате приезда.', 'Головна яхтова гавань. Звірте схему порту й номер понтона видачі: старий порт і Ле-Мінім — різні місця. З вокзалу або аеропорту LRH порівняйте автобус і таксі на дату приїзду.', 'The main yacht harbour. Check the marina plan and your handover pontoon, as the Old Port and Les Minimes are different locations. From the station or LRH airport, compare bus and taxi for your arrival date.') },
      { id: 'saint-martin', name: t('Сен-Мартен-де-Ре', 'Сен-Мартен-де-Ре', 'Saint-Martin-de-Ré'), point: [-1.365, 46.207], url: saintMartin,
        note: t('Гавань у исторического центра. До перехода проверьте с капитанией доступ во внутренний бассейн и возможности стоянки для вашей осадки.', 'Гавань біля історичного центру. До переходу перевірте з капітанією доступ до внутрішнього басейну й можливості стоянки для вашої осадки.', 'Harbour beside the historic centre. Before the passage, check access to the inner basin and berthing options for your draught with the harbour office.') },
      { id: 'ile-aix', name: t('Остров Экс', 'Острів Екс', 'Île d’Aix'), point: [-1.177, 46.009], url: aix,
        note: t('Остров у южного входа в пролив Антиош. Уточните у порта пригодный вариант стоянки и высадки с учётом осадки, прилива и движения паромов.', 'Острів біля південного входу в протоку Антіош. Уточніть у порту придатний варіант стоянки й висадки з огляду на осадку, приплив і пороми.', 'An island by the southern entrance to the Pertuis d’Antioche. Ask the port about mooring and landing options for your draught, the tide and ferry traffic.') },
      { id: 'boyardville', name: t('Бойярвиль · Олерон', 'Боярвіль · Олерон', 'Boyardville · Oléron'), point: [-1.240, 45.967], url: boyardville,
        note: t('Приливная гавань на восточном берегу Олерона. Сверьте окно доступа, осадку и инструкции порта для подхода по каналу.', 'Припливна гавань на східному березі Олерона. Звірте вікно доступу, осадку й інструкції порту для підходу каналом.', 'Tidal harbour on the east coast of Oléron. Confirm the access window, your draught and the harbour’s instructions for the channel approach.') },
    ],
    season: [[t('Высокий сезон и межсезонье', 'Високий сезон і міжсезоння', 'Peak and shoulder seasons'), t(
      'Летом заранее согласовывайте популярные гавани. В межсезонье учитывайте меньшее светлое время и окна между фронтами. В любой месяц выбирайте время выхода по приливам и морскому прогнозу.',
      'Улітку заздалегідь погоджуйте популярні гавані. У міжсезоння враховуйте меншу тривалість дня й вікна між фронтами. У будь-який місяць обирайте час виходу за припливами й морським прогнозом.',
      'Arrange popular harbours ahead in summer. In shoulder months, allow for shorter daylight and windows between fronts. In any month, time departure by the tide and marine forecast.',
    )]],
    forecast: ['Météo-France · Bulletins marine', meteofrance],
    charter: [[t('Осадка и время сдачи', 'Осадка й час повернення', 'Draught and handback time'), t(
      'У оператора уточните фактическую осадку яхты, район плавания и расположение заправки. Перед сдачей держите вечер на базе, чтобы последний приливный заход не определял время возврата.',
      'В оператора уточніть фактичну осадку яхти, район плавання й розташування заправки. Перед поверненням тримайте вечір на базі, щоб останній припливний захід не визначав час здачі.',
      'Ask the operator about the boat’s actual draught, cruising area and fuel berth. Spend the evening before handback at the base so your return time does not depend on one last tidal entrance.',
    )]],
    shore: [[t('Старый порт и укрепления Ре', 'Старий порт і укріплення Ре', 'The Old Port and the fortifications of Ré'), t(
      'В Ла-Рошели сходите к башням у входа в Старый порт. В Сен-Мартен-де-Ре от причала можно пройти к укреплениям Вобана и продолжить прогулку по набережной.',
      'У Ла-Рошелі сходіть до веж біля входу в Старий порт. У Сен-Мартен-де-Ре від причалу можна пройти до укріплень Вобана й продовжити прогулянку набережною.',
      'In La Rochelle, see the towers at the entrance to the Old Port. In Saint-Martin-de-Ré, walk from the quay to Vauban’s fortifications and on along the waterfront.',
    )]],
    sources: [['Port de La Rochelle · Les Minimes', minimes], ['Port de La Rochelle · Loueurs de bateaux', 'https://www.portlarochelle.com/loisirs/loueurs-de-bateaux/'], ['Ville de La Rochelle · Marées', 'https://www.larochelle.fr/marees-a-la-rochelle'], ['Aéroport La Rochelle · Accès', 'https://www.larochelle.aeroport.fr/en/acces-et-parking/transports-commun/']],
  },
} satisfies Record<string, WorldGuide>;
