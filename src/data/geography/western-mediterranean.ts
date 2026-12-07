import type { WorldGuide } from './world-sailing';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];
const portisco = 'https://www.igymarinas.com/locations/portisco-sardinia/';
const maddalenaPark = 'https://lamaddalenapark.iswebcloud.it/pagina191449_permit-to-enter-the-park.html';
const bonifacio = 'https://www.bonifacio-marina.corsica/fr/';
const corsicaReserve = 'https://www.oec.corsica/La-reserve-Naturelle-des-Bouches-de-Bonifacio-cartes-en-ligne_a5067.html';
const lavezzi = 'https://bonifacio.fr/decouvrir/bonifacio-grandeur-nature/larchipel-des-iles-lavezzi/';

export const westernMediterraneanGuides = {
  'northern-sardinia': {
    country: t('Италия · Сардиния', 'Італія · Сардинія', 'Italy · Sardinia'),
    title: t('Север Сардинии и Ла-Маддалена под парусом', 'Північ Сардинії та Ла-Маддалена під вітрилами', 'Sailing northern Sardinia and La Maddalena'),
    lead: t(
      'Где принять яхту после прилёта в Ольбию, как спланировать неделю вокруг Ла-Маддалены и когда отложить переход на Корсику.',
      'Де прийняти яхту після прильоту в Ольбію, як спланувати тиждень навколо Ла-Маддалени й коли відкласти перехід на Корсику.',
      'Where to pick up a yacht after flying into Olbia, how to plan a week around La Maddalena and when to leave the crossing to Corsica for another trip.',
    ),
    cover: 'maddalena-cala-gavetta',
    shorePhoto: 'spargi-cala-corsara',
    plans: [
      [t('Неделя в архипелаге', 'Тиждень в архіпелазі', 'A week in the islands'), t(
        'Из Портиско или Канниджоне посвятите первую часть недели Ла-Маддалене и Капрере. Запланируйте ночь в городской гавани, а Спарги оставьте на день с подходящими ветром и волной. Последнюю ночь проведите рядом с базой, чтобы успеть сдать яхту.',
        'З Портиско або Канніджоне присвятіть першу частину тижня Ла-Маддалені й Капрері. Заплануйте ніч у міській гавані, а Спарджі залиште на день зі сприятливими вітром і хвилею. Останню ніч проведіть поблизу бази, щоб вчасно повернути яхту.',
        'From Portisco or Cannigione, spend the first part of the week around La Maddalena and Caprera. Plan a night in the town harbour and save Spargi for a suitable wind and sea state. Spend the final night close to the base for handback.',
      )],
      [t('Переход в Бонифачо', 'Перехід до Боніфачо', 'Crossing to Bonifacio'), t(
        'Добавляйте Корсику при подходящем окне на оба перехода и после подтверждения района плавания у оператора. Сверьте правила двух заповедников и наличие места в порту. При устойчивом западном ветре запланируйте береговой день и оставьте ту же базу возврата.',
        'Додавайте Корсику за сприятливого вікна на обидва переходи й після підтвердження району плавання в оператора. Звірте правила двох заповідників і наявність місця в порту. За сталого західного вітру заплануйте день на березі й залиште ту саму базу повернення.',
        'Add Corsica when there is a suitable window for both crossings and the operator confirms the cruising area. Check both reserves’ rules and berth availability. In a sustained westerly, plan a day ashore and keep the original return base.',
      )],
    ],
    places: [
      { id: 'portisco', name: t('Марина Портиско', 'Марина Портиско', 'Portisco Marina'), point: [9.524, 41.033], url: portisco, note: t(
        'База к северу от Ольбии, в заливе Куньяна. Из аэропорта OLB закажите трансфер до точного понтона выдачи. Уточните у базы, где покупать продукты и заправляться к сдаче.',
        'База на північ від Ольбії, у затоці Куньяна. З аеропорту OLB замовте трансфер до точного понтона видачі. Уточніть на базі, де купувати продукти й заправлятися перед поверненням.',
        'A base north of Olbia, in the Gulf of Cugnana. Arrange a transfer from OLB to the exact handover pontoon. Ask the base where to provision and refuel before returning.',
      ) },
      { id: 'cannigione', name: t('Канниджоне', 'Канніджоне', 'Cannigione'), point: [9.442, 41.109], note: t(
        'База в глубине залива Арцакена, ближе к архипелагу. Уточните у оператора название марины: вдоль городского берега несколько причалов.',
        'База в глибині затоки Арцакена, ближче до архіпелагу. Уточніть в оператора назву марини: уздовж міського берега кілька причалів.',
        'A base inside the Gulf of Arzachena, closer to the islands. Ask your operator to name the marina since several piers line the town waterfront.',
      ) },
      { id: 'cala-gavetta', name: t('Кала-Гаветта · Ла-Маддалена', 'Кала-Гаветта · Ла-Маддалена', 'Cala Gavetta · La Maddalena'), point: [9.403, 41.211], note: t(
        'Городская гавань рядом со старым центром и магазинами. Если нужен вечер на берегу или пополнение запасов, сначала проверьте гостевые места здесь.',
        'Міська гавань біля старого центру й крамниць. Якщо потрібен вечір на березі або поповнення запасів, спочатку перевірте гостьові місця тут.',
        'The town harbour beside the old centre and shops. If you want an evening in town or need to restock, check for a visitor berth here first.',
      ) },
      { id: 'cala-corsara', name: t('Кала-Корсара · Спарги', 'Кала-Корсара · Спарджі', 'Cala Corsara · Spargi'), point: [9.341, 41.227], note: t(
        'Бухта на юге Спарги для дневной остановки. До выхода проверьте зону парка, разрешённые способы стоянки и состояние моря у входа.',
        'Бухта на півдні Спарджі для денної зупинки. До виходу перевірте зону парку, дозволені способи стоянки й стан моря біля входу.',
        'A bay on the south of Spargi for a daytime stop. Before leaving, check the park zone, permitted mooring options and sea state at the entrance.',
      ) },
    ],
    season: [
      [t('Май, июнь и сентябрь', 'Травень, червень і вересень', 'May, June and September'), t(
        'Выбирайте эти месяцы, если хочется больше свободы при выборе гаваней. Весной рассчитывайте на более прохладную воду. В любой месяц оставляйте запас на северо-западный ветер.',
        'Обирайте ці місяці, якщо хочете вільніше вибирати гавані. Навесні розраховуйте на прохолоднішу воду. У будь-який місяць залишайте запас на північно-західний вітер.',
        'Consider these months for more flexibility in choosing harbours. Expect cooler water in spring. Leave room for northwesterlies in any month.',
      )],
      [t('Июль и август', 'Липень і серпень', 'July and August'), t(
        'Заранее проверяйте места в городских гаванях и правила у популярных пляжей. Для пролива смотрите отдельный морской бюллетень, включая порывы и волну.',
        'Заздалегідь перевіряйте місця в міських гаванях і правила біля популярних пляжів. Для протоки переглядайте окремий морський бюлетень, зокрема пориви й хвилю.',
        'Check berths in town harbours and rules near popular beaches ahead of time. Read the separate marine bulletin for the strait, including gusts and swell.',
      )],
    ],
    forecast: ['Aeronautica Militare · Meteomar', 'https://www-static.meteoam.it/maps/index.html?flyto=40%2C14%2C5&map=meteomar'],
    charter: [[t('На приёмке яхты', 'Під час приймання яхти', 'At handover'), t(
      'Подтвердите время сдачи, разрешение на выход к Корсике и документы яхты. Для стоянок в Ла-Маддалене сверьте зону и оформите подходящее разрешение по правилам парка.',
      'Підтвердьте час повернення, дозвіл на вихід до Корсики й документи яхти. Для стоянок у Ла-Маддалені звірте зону й оформіть відповідний дозвіл за правилами парку.',
      'Confirm handback time, permission to sail to Corsica and the yacht’s documents. For stops in La Maddalena, check the zone and obtain the appropriate park permit.',
    )]],
    shore: [
      [t('Старый город Ла-Маддалены', 'Старе місто Ла-Маддалени', 'La Maddalena old town'), t(
        'Из Кала-Гаветты легко выйти на набережную и в старый центр. Если стоите на ночь и хотите отдельную поездку, оставьте время на дом-музей Гарибальди на соседней Капрере.',
        'З Кала-Гаветти легко вийти на набережну й до старого центру. Якщо стоїте на ніч і хочете окрему поїздку, залиште час на будинок-музей Гарібальді на сусідній Капрері.',
        'Walk from Cala Gavetta to the waterfront and old town. If staying overnight and looking for a separate outing, make time for Garibaldi’s house museum on nearby Caprera.',
      )],
    ],
    sources: [['IGY · Portisco', portisco], ['Aeroporto di Olbia', 'https://www.geasar.it/'], ['Parco Nazionale · Permits', maddalenaPark], ['Ministero della Cultura · Compendio Garibaldino', 'https://museisardegna.cultura.gov.it/musei/compendio-garibaldino-di-caprera/']],
  },
  'southern-corsica': {
    country: t('Франция · Корсика', 'Франція · Корсика', 'France · Corsica'),
    title: t('Южная Корсика под парусом', 'Південна Корсика під вітрилами', 'Sailing southern Corsica'),
    lead: t(
      'Бонифачо, острова Лавецци и Порто-Веккьо. Как выбрать берег для старта, где предусмотреть запасную стоянку и что посмотреть с причала.',
      'Боніфачо, острови Лавецці й Порто-Веккіо. Як обрати берег для старту, де передбачити запасну стоянку й що подивитися від причалу.',
      'Bonifacio, the Lavezzi Islands and Porto-Vecchio. Choose a coast to start from, plan a backup stop and see what is within reach of the quay.',
    ),
    cover: 'bonifacio-citadel-harbour',
    shorePhoto: 'corsica-lavezzi',
    plans: [
      [t('С запада · Аяччо и Проприано', 'Із заходу · Аяччо й Пропріано', 'From the west · Ajaccio and Propriano'), t(
        'При старте из Аяччо держите Проприано как промежуточную гавань. Сходите в Бонифачо, если прогноз позволяет вернуться вдоль западного берега в срок. При затяжном мистрале оставьте больше времени заливу Валинко.',
        'На старті з Аяччо тримайте Пропріано як проміжну гавань. Ідіть до Боніфачо, якщо прогноз дозволяє вчасно повернутися вздовж західного берега. За тривалого містралю залиште більше часу затоці Валінко.',
        'From Ajaccio, use Propriano as an intermediate harbour. Include Bonifacio when the forecast allows a timely return along the west coast. In a persistent mistral, spend more time around the Gulf of Valinco.',
      )],
      [t('С востока · Порто-Веккьо и Лавецци', 'Зі сходу · Порто-Веккіо й Лавецці', 'From the east · Porto-Vecchio and Lavezzi'), t(
        'Для старта на восточном берегу сначала подтвердите точку выдачи: в заливе несколько мест посадки. Бонифачо и Лавецци планируйте отдельными остановками. Если условия у островов ухудшаются, оставьте по плану подтверждённый причал на корсиканском берегу.',
        'Для старту на східному березі спочатку підтвердьте точку видачі: у затоці кілька місць посадки. Боніфачо й Лавецці плануйте окремими зупинками. Якщо умови біля островів погіршуються, залиште в плані підтверджений причал на корсиканському березі.',
        'For an east-coast departure, confirm the handover point first: there are several boarding locations in the gulf. Plan Bonifacio and Lavezzi as separate stops. If conditions deteriorate around the islands, keep a confirmed berth on the Corsican coast in your plan.',
      )],
    ],
    places: [
      { id: 'ajaccio', name: t('Аяччо · порт Тино-Росси', 'Аяччо · порт Тіно-Россі', 'Ajaccio · Port Tino Rossi'), point: [8.740, 41.919], url: 'https://ajaccio-tinorossi-port.cci.corsica/en/port/', note: t(
        'Ориентир в центре города. В Аяччо есть несколько портов и марин, поэтому до поездки из аэропорта AJA запросите у базы адрес выдачи.',
        'Орієнтир у центрі міста. В Аяччо є кілька портів і марин, тому до поїздки з аеропорту AJA запитайте на базі адресу видачі.',
        'A landmark in the town centre. Ajaccio has several ports and marinas, so ask the operator for the pickup address before travelling from AJA airport.',
      ) },
      { id: 'propriano', name: t('Проприано · залив Валинко', 'Пропріано · затока Валінко', 'Propriano · Gulf of Valinco'), point: [8.900, 41.678], url: 'https://www.port-de-propriano.com/', note: t(
        'Гавань на южном берегу залива Валинко. Здесь можно сделать остановку на западном маршруте и решить по обновлённому прогнозу, идти ли к южной оконечности.',
        'Гавань на південному березі затоки Валінко. Тут можна зупинитися на західному маршруті й вирішити за оновленим прогнозом, чи йти до південного краю острова.',
        'A harbour on the south side of the Gulf of Valinco. Use it as a stop on the west-coast route, then decide from the updated forecast whether to continue towards the southern tip.',
      ) },
      { id: 'bonifacio', name: t('Бонифачо', 'Боніфачо', 'Bonifacio'), point: [9.165, 41.388], url: bonifacio, note: t(
        'Гостевой порт в длинной известняковой бухте под цитаделью. Проверьте место у капитании до перехода. Входом пользуются паромы и экскурсионные суда.',
        'Гостьовий порт у довгій вапняковій бухті під цитаделлю. Перевірте місце в капітанії до переходу. Входом користуються пороми й екскурсійні судна.',
        'Visitor berths in a long limestone inlet below the citadel. Check your berth with the harbour office before passage. Ferries and excursion boats share the entrance.',
      ) },
      { id: 'lavezzi', name: t('Лавецци · Лавеццу', 'Лавецці · Лавеццу', 'Lavezzi · Lavezzu'), point: [9.255, 41.340], url: lavezzi, note: t(
        'Остров в заповеднике, без городской гавани. Для высадки и стоянки сверяйтесь с картой зон. Если морские условия не подходят для вашей яхты, из Бонифачо есть экскурсии.',
        'Острів у заповіднику без міської гавані. Для висадки й стоянки звіряйтеся з картою зон. Якщо морські умови для вашої яхти несприятливі, з Боніфачо є екскурсії.',
        'An island in the reserve with no town harbour. Check the zoning map for landing and mooring. Excursion boats run from Bonifacio if conditions are unsuitable for your own yacht.',
      ) },
      { id: 'porto-vecchio', name: t('Порто-Веккьо', 'Порто-Веккіо', 'Porto-Vecchio'), point: [9.285, 41.589], url: 'https://marina.portivechju.corsica/', note: t(
        'Городская марина в глубине залива. Удобна для остановки на востоке и прогулки в старый город. При выборе базы сравните трансфер из аэропорта Фигари (FSC) с фактическим местом выдачи.',
        'Міська марина в глибині затоки. Зручна для зупинки на сході й прогулянки до старого міста. Обираючи базу, звірте трансфер з аеропорту Фігарі (FSC) з фактичним місцем видачі.',
        'The town marina lies well inside the gulf. It is handy for an east-coast stop and a walk to the old town. When choosing a base, check the transfer from Figari Airport (FSC) against your actual pickup location.',
      ) },
    ],
    season: [
      [t('Конец весны и начало осени', 'Кінець весни й початок осені', 'Late spring and early autumn'), t(
        'Оставьте день резерва на сильный ветер и сверьте сезонный график портовых служб. При выборе берега смотрите по прогнозу, где будет меньше волна на переходе.',
        'Залиште день запасу на сильний вітер і звірте сезонний графік портових служб. Обираючи берег, дивіться за прогнозом, де на переході буде менша хвиля.',
        'Keep a weather day in hand and check seasonal harbour hours. Choose a coast by comparing the forecast sea state for the passages you want to make.',
      )],
      [t('Высокий сезон и пролив', 'Високий сезон і протока', 'High season and the strait'), t(
        'В июле и августе согласуйте место в Бонифачо заранее. Западный ветер может усиливаться в проливе даже при спокойной погоде у причала. Проверяйте условия для перехода и возврата отдельно.',
        'У липні й серпні погоджуйте місце в Боніфачо заздалегідь. Західний вітер може посилюватися у протоці навіть за тихої погоди біля причалу. Перевіряйте умови для переходу й повернення окремо.',
        'In July and August, arrange a Bonifacio berth ahead of time. Westerlies can accelerate in the strait while conditions at the quay are quiet. Check both the outward and return legs.',
      )],
    ],
    forecast: ['Météo-France · Bulletins marine', 'https://meteofrance.com/meteo-marine'],
    charter: [[t('Стоянки в заповеднике и переход в Италию', 'Стоянки в заповіднику й перехід до Італії', 'Reserve moorings and crossing to Italy'), t(
      'Перед стоянкой проверьте действующие границы и условия по карте заповедника Бонифачо. Для перехода на Сардинию подтвердите район плавания и страховое покрытие у оператора, затем проверьте итальянские правила отдельно.',
      'Перед стоянкою перевірте чинні межі й умови за картою заповідника Боніфачо. Для переходу на Сардинію підтвердьте район плавання і страхове покриття в оператора, далі окремо перевірте італійські правила.',
      'Check the current boundaries and conditions on the Bonifacio reserve map before stopping. For a Sardinia crossing, confirm the cruising area and insurance with the operator and check Italian rules separately.',
    )]],
    shore: [[t('Цитадель Бонифачо и Лавецци', 'Цитадель Боніфачо й Лавецці', 'Bonifacio citadel and the Lavezzi Islands'), t(
      'От причалов пройдите вверх в Верхний город к видам на известняковые скалы. На Лавеццу запланируйте отдельную прогулку среди гранитных глыб и возьмите воду с собой.',
      'Від причалів підніміться до Верхнього міста, звідки видно вапнякові скелі. На Лавеццу заплануйте окрему прогулянку серед гранітних брил і візьміть із собою воду.',
      'Walk uphill from the berths into the Upper Town for views of the limestone cliffs. On Lavezzu, allow time to walk among the granite boulders and bring drinking water.',
    )]],
    sources: [['Capitainerie de Bonifacio', bonifacio], ['Office de l’environnement de la Corse · Cartes de la réserve', corsicaReserve], ['Office de tourisme · Îles Lavezzi', lavezzi], ['Office de Tourisme · Accès depuis Figari', 'https://bonifacio.fr/sejourner/venir-en-corse-et-se-deplacer-a-bonifacio/venir-a-bonifacio/']],
  },
} satisfies Record<string, WorldGuide>;
