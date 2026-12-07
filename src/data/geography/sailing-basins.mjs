/**
 * @typedef {[string, string, string]} Copy Russian, Ukrainian, English.
 * @typedef {{parent?: string, point: [number, number], name: Copy, introduction: Copy, planning: Copy, cover?: string, acrossDateLine?: boolean}} Basin
 */

/** @type {Record<string, Basin>} */
export const sailingBasins = {
  'atlantic-ocean': {
    point: [-43, 26], cover: 'atlantic-headland',
    name: ['Атлантический океан', 'Атлантичний океан', 'Atlantic Ocean'],
    introduction: ['Европейские берега, острова открытой Атлантики, Карибы и побережья Америк.', 'Європейські береги, острови відкритої Атлантики, Кариби й узбережжя Америк.', 'European shores, offshore Atlantic islands, the Caribbean and the coasts of the Americas.'],
    planning: ['Для прибрежной недели выбирайте одну акваторию. У открытых архипелагов оценивайте океанскую зыбь, а на европейском шельфе — время прилива и течения.', 'Для прибережного тижня оберіть одну акваторію. Біля відкритих архіпелагів оцінюйте океанські хвилі, а на європейському шельфі — час припливу й течії.', 'Choose one cruising ground for a coastal week. Check ocean swell around offshore archipelagos and tides and streams on the European shelf.'],
  },
  'mediterranean': {
    parent: 'atlantic-ocean', point: [15.3, 35.8], cover: 'saronic-coast',
    name: ['Средиземное море', 'Середземне море', 'Mediterranean Sea'],
    introduction: ['От Гибралтара и Балеарских островов до Адриатики, Греции и турецких берегов.', 'Від Гібралтару й Балеарських островів до Адріатики, Греції та турецьких берегів.', 'From Gibraltar and the Balearics to the Adriatic, Greece and the Turkish coast.'],
    planning: ['Сравните западные острова, защищённые маршруты в Ионическом море и открытые переходы в Эгейском. При одинаковых датах выбор берега часто важнее расстояния до аэропорта.', 'Порівняйте західні острови, захищені маршрути в Іонічному морі та відкриті переходи в Егейському. За однакових дат вибір берега часто важливіший за відстань до аеропорту.', 'Compare the western islands, sheltered Ionian options and exposed Aegean passages. For the same dates, the choice of coastline often matters more than proximity to an airport.'],
  },
  'western-mediterranean': {
    parent: 'mediterranean', point: [4.1, 39.9], cover: 'bonifacio-citadel-harbour',
    name: ['Западное Средиземноморье', 'Західне Середземномор’я', 'Western Mediterranean'],
    introduction: ['Балеарские острова, французское побережье, Корсика, Сардиния и западный берег Италии.', 'Балеарські острови, французьке узбережжя, Корсика, Сардинія й західний берег Італії.', 'The Balearics, French coast, Corsica, Sardinia and the west coast of Italy.'],
    planning: ['Выберите островную группу или участок берега. Для планов между материком и островами отдельно закладывайте время на обратный переход и ветер в проливах.', 'Оберіть групу островів або ділянку берега. Для переходів між материком і островами окремо закладайте час на повернення та вітер у протоках.', 'Choose an island group or stretch of coast. For mainland-to-island plans, leave extra time for the return and check winds in the straits.'],
  },
  'french-riviera': {
    parent: 'western-mediterranean', point: [7.23, 43.56], cover: 'riviera-villefranche',
    name: ['Лазурный Берег', 'Лазуровий Берег', 'French Riviera'],
    introduction: ['Канны, Антиб, Ницца, Вильфранш и Монако на юго-востоке Франции.', 'Канни, Антіб, Ніцца, Вільфранш і Монако на південному сході Франції.', 'Cannes, Antibes, Nice, Villefranche and Monaco on the coast of southeastern France.'],
    planning: ['Каннский залив удобен для коротких выходов к Леринским островам, а восточнее можно сравнить остановки у Вильфранша и Монако. В сезон заранее проверяйте гостевые места и местные ограничения якорной стоянки.', 'Каннська затока зручна для коротких виходів до Лерінських островів, а східніше можна порівняти зупинки біля Вільфранша й Монако. У сезон заздалегідь перевіряйте гостьові місця й місцеві обмеження якірної стоянки.', 'Cannes Bay suits short outings to the Lérins Islands. Farther east, compare Villefranche and Monaco. In season, check visitor berths and local anchoring restrictions early.'],
  },
  'balearic-islands': {
    parent: 'western-mediterranean', point: [2.77, 39.28], cover: 'balearics-mallorca',
    name: ['Балеарские острова', 'Балеарські острови', 'Balearic Islands'],
    introduction: ['Майорка, Менорка, Ибица и Форментера. Пальма и Ибица удобны как ориентиры при выборе базы.', 'Майорка, Менорка, Ібіца й Форментера. Пальма та Ібіца зручні як орієнтири для вибору бази.', 'Mallorca, Menorca, Ibiza and Formentera. Palma and Ibiza are useful starting points when comparing bases.'],
    planning: ['Разделите планы на Майорку с соседними островами и отдельную неделю Ибица — Форментера. Перед стоянкой проверьте зоны посидонии и правила Кабреры, если включаете её в план.', 'Розділіть плани на Майорку із сусідніми островами й окремий тиждень Ібіца — Форментера. Перед стоянкою перевірте зони посидонії та правила Кабрери, якщо включаєте її в план.', 'Compare a Mallorca-based trip with a separate Ibiza–Formentera week. Check seagrass anchoring restrictions and Cabrera rules if including the latter.'],
  },
  'tyrrhenian-sea': {
    parent: 'western-mediterranean', point: [11.95, 40.12], cover: 'maddalena-cala-gavetta',
    name: ['Тирренское море', 'Тірренське море', 'Tyrrhenian Sea'],
    introduction: ['Воды между западным берегом Италии, Корсикой, Сардинией и Сицилией.', 'Води між західним берегом Італії, Корсикою, Сардинією та Сицилією.', 'The waters between western Italy, Corsica, Sardinia and Sicily.'],
    planning: ['Для недели определите один район: Эльба и Тосканский архипелаг, север Сардинии, Неаполитанский залив или Эолийские острова. Переход на другой берег меняет запас времени на возврат.', 'Для тижня оберіть один район: Ельба й Тосканський архіпелаг, північ Сардинії, Неаполітанська затока або Еолійські острови. Перехід на інший берег змінює запас часу на повернення.', 'For a week, pick one area: Elba and the Tuscan Archipelago, northern Sardinia, the Bay of Naples or the Aeolians. Crossing to another coast changes the return margin.'],
  },
  'adriatic-sea': {
    parent: 'mediterranean', point: [15.6, 43.2], cover: 'med-kornati',
    name: ['Адриатическое море', 'Адріатичне море', 'Adriatic Sea'],
    introduction: ['Итальянский берег, острова Хорватии и побережье Словении, Черногории и Албании до пролива Отранто.', 'Італійський берег, острови Хорватії та узбережжя Словенії, Чорногорії й Албанії до протоки Отранто.', 'The Italian shore, Croatian islands and the coasts of Slovenia, Montenegro and Albania down to the Otranto Strait.'],
    planning: ['Для островной недели сравните Истрию, Кварнер и Далмацию. В Черногории можно спланировать отдельный выход из Которского залива. Перед выбором стоянки проверяйте прогноз боры и сирокко.', 'Для острівного тижня порівняйте Істрію, Кварнер і Далмацію. У Чорногорії можна спланувати окремий вихід із Которської затоки. Перед вибором стоянки перевіряйте прогноз бори й сироко.', 'Compare Istria, Kvarner and Dalmatia for an island week. In Montenegro, consider a separate trip out of the Bay of Kotor. Check bora and sirocco forecasts before choosing an overnight stop.'],
  },
  'ionian-sea': {
    parent: 'mediterranean', point: [19.9, 38.05], cover: 'greece-corfu-old-town',
    name: ['Ионическое море', 'Іонічне море', 'Ionian Sea'],
    introduction: ['Запад Греции, юг Албании и ионические берега Италии и Сицилии.', 'Захід Греції, південь Албанії та іонічні береги Італії й Сицилії.', 'Western Greece, southern Albania and the Ionian shores of Italy and Sicily.'],
    planning: ['В Греции районы Корфу и Лефкады различаются стартом и длиной переходов. Для международного рейса в Албанию или Италию сначала подтвердите разрешённый район плавания.', 'У Греції райони Корфу й Лефкади різняться стартом і довжиною переходів. Для міжнародного рейсу до Албанії або Італії спочатку підтвердьте дозволений район плавання.', 'In Greece, Corfu and Lefkas offer different bases and passage lengths. For an international trip to Albania or Italy, confirm the permitted cruising area first.'],
  },
  'aegean-sea': {
    parent: 'mediterranean', point: [25.1, 38.1], cover: 'greece-cyclades',
    name: ['Эгейское море', 'Егейське море', 'Aegean Sea'],
    introduction: ['Греческие острова и запад Турции. Киклады, Спорады и Додеканес дают разные варианты недели.', 'Грецькі острови й захід Туреччини. Кіклади, Споради й Додеканес дають різні варіанти тижня.', 'Greek islands and western Türkiye. The Cyclades, Sporades and Dodecanese offer different cruising weeks.'],
    planning: ['Летом отдельно оценивайте мельтеми и открытые переходы. Для короткой первой недели сравните более закрытые воды Саронического залива с Кикладами.', 'Улітку окремо оцінюйте мельтемі та відкриті переходи. Для першого короткого тижня порівняйте більш закриті води Саронічної затоки з Кікладами.', 'In summer, assess the meltemi and exposed passages. For a first short week, compare the more sheltered Saronic Gulf with the Cyclades.'],
  },
  'eastern-mediterranean': {
    parent: 'mediterranean', point: [32.4, 33.25], cover: 'med-kekova',
    name: ['Восточное Средиземноморье', 'Східне Середземномор’я', 'Eastern Mediterranean'],
    introduction: ['Южное побережье Турции, Кипр и левантийские берега.', 'Південне узбережжя Туреччини, Кіпр і левантійські береги.', 'Southern Türkiye, Cyprus and the Levantine shores.'],
    planning: ['Для прибрежной недели рассмотрите юг Турции или Кипр по отдельности. Для переходов между ними сначала проверьте разрешения оператора, документы и пограничные процедуры.', 'Для прибережного тижня розгляньте південь Туреччини або Кіпр окремо. Для переходів між ними спочатку перевірте дозволи оператора, документи й прикордонні процедури.', 'Consider southern Türkiye and Cyprus separately for a coastal week. For passages between them, first confirm operator permissions, documentation and border procedures.'],
  },
  'european-atlantic': {
    parent: 'atlantic-ocean', point: [-13, 46.5], cover: 'atlantic-larochelle',
    name: ['Европейская Атлантика', 'Європейська Атлантика', 'European Atlantic'],
    introduction: ['Атлантические берега от Португалии и севера Испании до Бретани, Британских островов и Северного моря.', 'Атлантичні береги від Португалії й півночі Іспанії до Бретані, Британських островів і Північного моря.', 'Atlantic coasts from Portugal and northern Spain to Brittany, the British Isles and the North Sea.'],
    planning: ['Сравните открытые атлантические берега с приливными районами Ла-Манша и нидерландскими внутренними водами. Доступность порта по приливу проверяйте раньше, чем бронируете даты маршрута.', 'Порівняйте відкриті атлантичні береги з припливними районами Ла-Маншу й нідерландськими внутрішніми водами. Доступність порту за припливом перевіряйте до бронювання дат маршруту.', 'Compare exposed Atlantic shores with tidal Channel waters and the Dutch inland cruising areas. Check tidal access before committing to a timetable.'],
  },
  biscay: {
    parent: 'european-atlantic', point: [-4.3, 45.7], cover: 'la-rochelle-minimes',
    name: ['Бискайский залив', 'Біскайська затока', 'Bay of Biscay'],
    introduction: ['Атлантическое побережье западной Франции и северной Испании. Ла-Рошель, Шарантские острова и порты северной Испании.', 'Атлантичне узбережжя західної Франції та північної Іспанії. Ла-Рошель, Шарантські острови й порти північної Іспанії.', 'The Atlantic shores of western France and northern Spain, including La Rochelle, the Charente islands and northern Spanish ports.'],
    planning: ['Прибрежная неделя из Ла-Рошели и пересечение залива требуют разного планирования. У островных гаваней проверяйте окно захода, а на открытых участках — западную зыбь и погодный резерв.', 'Прибережний тиждень із Ла-Рошелі та перетин затоки потребують різного планування. Біля острівних гаваней перевіряйте вікно заходу, а на відкритих ділянках — західні хвилі й запас на погоду.', 'A coastal week from La Rochelle and a crossing of Biscay call for different planning. Check island harbour access windows and allow for westerly swell and weather delays on exposed legs.'],
  },
  'english-channel': {
    parent: 'european-atlantic', point: [-1.77, 50.03], cover: 'channel-dover',
    name: ['Ла-Манш', 'Ла-Манш', 'English Channel'],
    introduction: ['Юг Великобритании, север Бретани и Нормандия, Нормандские острова.', 'Південь Великої Британії, північ Бретані й Нормандія, Нормандські острови.', 'Southern Britain, northern Brittany and Normandy, and the Channel Islands.'],
    planning: ['Солент подходит для поездки на одном берегу. Если план перехода ведёт к другому берегу, отдельно рассчитайте приливные течения, видимость и пересечение судоходных путей.', 'Солент підходить для поїздки уздовж одного берега. Якщо план веде на інший берег, окремо врахуйте припливні течії, видимість і перетин судноплавних шляхів.', 'The Solent suits a trip on one side of the Channel. For a crossing, plan around tidal streams, visibility and shipping routes.'],
  },
  'north-sea': {
    parent: 'european-atlantic', point: [3.7, 54.5], cover: 'north-sea-wadden',
    name: ['Северное море', 'Північне море', 'North Sea'],
    introduction: ['Побережья Великобритании, Бельгии, Нидерландов, Германии, Дании и Норвегии.', 'Узбережжя Великої Британії, Бельгії, Нідерландів, Німеччини, Данії й Норвегії.', 'The coasts of Britain, Belgium, the Netherlands, Germany, Denmark and Norway.'],
    planning: ['На мелководье Ваттового моря рассчитывайте глубины по приливу. Для открытых переходов учитывайте волнение, изменение ветра и интенсивное судоходство.', 'На мілинах Ватового моря розраховуйте глибину за припливом. Для відкритих переходів зважайте на хвилювання, зміну вітру та інтенсивне судноплавство.', 'Work out tide-dependent depths in the Wadden Sea. On exposed legs, allow for sea state, shifting winds and heavy shipping.'],
  },
  baltic: {
    parent: 'european-atlantic', point: [19.1, 57.4], cover: 'stockholm-vaxholm',
    name: ['Балтийское море', 'Балтійське море', 'Baltic Sea'],
    introduction: ['Южная Балтика, датские проливы и скандинавские шхеры от Швеции до Финляндии.', 'Південна Балтика, данські протоки й скандинавські шхери від Швеції до Фінляндії.', 'The southern Baltic, Danish straits and the skerries of Sweden and Finland.'],
    planning: ['Шхеры позволяют оставаться среди островов, но требуют аккуратной навигации. Неделя в южной Балтике или на датских островах даст другой баланс портов и открытых участков.', 'Шхери дають змогу залишатися серед островів, але потребують уважної навігації. Тиждень у південній Балтиці або серед данських островів дасть інше поєднання портів і відкритих ділянок.', 'The skerries offer island shelter and require careful pilotage. A week in the southern Baltic or among the Danish islands has a different mix of ports and exposed legs.'],
  },
  'northeast-atlantic': {
    parent: 'european-atlantic', point: [-5.8, 63.0], cover: 'norwegian-sea-lofoten',
    name: ['Северо-Восточная Атлантика', 'Північно-Східна Атлантика', 'Northeast Atlantic'],
    introduction: ['Норвежское море, западное побережье Норвегии, Фареры и Исландия.', 'Норвезьке море, західне узбережжя Норвегії, Фарери й Ісландія.', 'The Norwegian Sea, western Norway, the Faroe Islands and Iceland.'],
    planning: ['Прибрежные фьорды и океанские переходы между островами требуют разной подготовки. Даже летом сверяйте погодное окно, запасные порты и фактическую доступность формата аренды.', 'Прибережні фіорди й океанські переходи між островами потребують різної підготовки. Навіть улітку звіряйте погодне вікно, запасні порти й доступність формату оренди.', 'Coastal fjords and ocean passages between islands require different preparation. Even in summer, check weather windows, fallback ports and what type of charter is available.'],
  },
  macaronesia: {
    parent: 'atlantic-ocean', point: [-23.8, 29.5], cover: 'atlantic-madeira',
    name: ['Атлантические архипелаги', 'Атлантичні архіпелаги', 'Atlantic archipelagos'],
    introduction: ['Канарские и Азорские острова, Мадейра и Кабо-Верде. Районы открытой Атлантики с разными сезонами.', 'Канарські й Азорські острови, Мадейра та Кабо-Верде. Райони відкритої Атлантики з різними сезонами.', 'The Canary Islands, Azores, Madeira and Cabo Verde. Offshore Atlantic cruising grounds with different seasons.'],
    planning: ['Для одной недели выбирайте один архипелаг. Учитывайте океанскую зыбь, ускорение ветра между островами и запас времени на возвращение к базе.', 'На один тиждень обирайте один архіпелаг. Враховуйте океанські хвилі, посилення вітру між островами й запас часу на повернення до бази.', 'Pick one archipelago for a week. Allow for ocean swell, acceleration zones between islands and a return buffer.'],
  },
  caribbean: {
    parent: 'atlantic-ocean', point: [-66.7, 15.1], cover: 'caribbean-tortola',
    name: ['Карибский бассейн и Багамы', 'Карибський басейн і Багами', 'Caribbean and Bahamas'],
    introduction: ['Виргинские острова, Малые Антильские острова и запад Карибского моря. Багамы лежат в Атлантике севернее Карибского моря.', 'Віргінські острови, Малі Антильські острови й захід Карибського моря. Багами лежать в Атлантиці північніше Карибського моря.', 'The Virgin Islands, Lesser Antilles and western Caribbean. The Bahamas lie in the Atlantic north of the Caribbean Sea.'],
    planning: ['Сравните короткие переходы на Виргинских островах, открытые проливы Малых Антил, рифы Белиза и мелководье Багам. Сезон тропических циклонов и пограничные формальности влияют на выбор дат и островов.', 'Порівняйте короткі переходи на Віргінських островах, відкриті протоки Малих Антил, рифи Белізу й мілини Багам. Сезон тропічних циклонів і прикордонні формальності впливають на вибір дат та островів.', 'Compare short Virgin Islands legs, exposed Lesser Antilles channels, Belize reefs and Bahamian shallows. Tropical cyclone season and clearance can affect dates and islands.'],
  },
  'virgin-islands': {
    parent: 'caribbean', point: [-64.75, 18.28], cover: 'caribbean-tortola',
    name: ['Виргинские острова', 'Віргінські острови', 'Virgin Islands'],
    introduction: ['Британские и Американские Виргинские острова. В западной части района рядом находятся острова Пуэрто-Рико.', 'Британські й Американські Віргінські острови. У західній частині району поруч розташовані острови Пуерто-Рико.', 'The British and US Virgin Islands, with the Puerto Rican islands nearby to the west.'],
    planning: ['В пределах одной юрисдикции легче собрать короткую неделю. При переходе между британскими и американскими островами заранее проверьте правила въезда и район плавания по договору.', 'У межах однієї юрисдикції легше спланувати короткий тиждень. Для переходу між британськими й американськими островами перевірте правила в’їзду та район плавання за договором.', 'A single jurisdiction makes a short week easier to plan. For a crossing between the British and US islands, confirm entry rules and the permitted cruising area.'],
  },
  'lesser-antilles': {
    parent: 'caribbean', point: [-61.77, 15.0], cover: 'lesser-antilles-saintes',
    name: ['Малые Антильские острова', 'Малі Антильські острови', 'Lesser Antilles'],
    introduction: ['От Сен-Мартена и Антигуа до Мартиники, Сент-Люсии и Гренадин.', 'Від Сен-Мартена й Антигуа до Мартиніки, Сент-Люсії та Гренадин.', 'From Saint Martin and Antigua to Martinique, Saint Lucia and the Grenadines.'],
    planning: ['Определите, проведёте ли неделю возле одной базы или пойдёте по цепочке островов. Межостровные проливы могут быть заметно более открытыми, чем стоянки с подветренной стороны.', 'Визначте, чи проведете тиждень біля однієї бази, чи підете ланцюжком островів. Міжострівні протоки можуть бути значно відкритішими за стоянки з підвітряного боку.', 'Decide between a week around one base and a chain of islands. Inter-island channels can be substantially more exposed than stops on the leeward coasts.'],
  },
  'southern-caribbean': {
    parent: 'caribbean', point: [-67.8, 12.26], cover: 'southern-caribbean-curacao',
    name: ['Южные Карибы', 'Південні Кариби', 'Southern Caribbean'],
    introduction: ['Аруба, Кюрасао, Бонайре и воды к востоку до Тринидада и Тобаго.', 'Аруба, Кюрасао, Бонайре й води на схід до Тринідаду і Тобаго.', 'Aruba, Curaçao, Bonaire and the waters east towards Trinidad and Tobago.'],
    planning: ['Выберите одну отправную базу и проверьте местные правила стоянки у рифов. Между островами сравнивайте ветер, дистанцию и оформление, даже если на карте они кажутся близкими.', 'Оберіть одну стартову базу й перевірте місцеві правила стоянки біля рифів. Між островами порівнюйте вітер, відстань і оформлення, навіть якщо на мапі вони здаються близькими.', 'Choose one starting base and check mooring rules near reefs. Compare winds, distance and clearance for inter-island legs even where the islands look close on a map.'],
  },
  'western-caribbean': {
    parent: 'caribbean', point: [-83.85, 17.86], cover: 'western-caribbean-belize',
    name: ['Запад Карибского моря', 'Захід Карибського моря', 'Western Caribbean'],
    introduction: ['Карибские берега Мексики, Белиза и Центральной Америки, южные берега Кубы.', 'Карибські береги Мексики, Белізу й Центральної Америки, південні береги Куби.', 'The Caribbean coasts of Mexico, Belize and Central America, and Cuba’s southern shores.'],
    planning: ['В Белизе важны осадка и проходы через рифы. В Мексике и Панаме сравнивайте короткие местные выходы и многодневную аренду отдельно.', 'У Белізі важливі осадка й проходи крізь рифи. У Мексиці й Панамі порівнюйте короткі місцеві виходи та багатоденну оренду окремо.', 'Draught and reef passes matter in Belize. In Mexico and Panama, compare short local outings and multiday charter separately.'],
  },
  'north-american-atlantic': {
    parent: 'atlantic-ocean', point: [-66, 39], cover: 'north-atlantic-chesapeake',
    name: ['Атлантическая Северная Америка', 'Атлантична Північна Америка', 'Atlantic North America'],
    introduction: ['Восточные берега США и Канады. Чесапик, Новая Англия, Флорида и канадские Приморские провинции.', 'Східні береги США й Канади. Чесапік, Нова Англія, Флорида й канадські Приморські провінції.', 'Eastern US and Canadian shores, from Florida and Chesapeake Bay to New England and the Canadian Maritimes.'],
    planning: ['Для внутренних вод Чесапика, островов Новой Англии и Флориды выбирайте базы и сезон отдельно. Ниже по широте учитывайте активность тропических циклонов, а на севере — короткий летний сезон.', 'Для внутрішніх вод Чесапіка, островів Нової Англії та Флориди обирайте бази й сезон окремо. На півдні зважайте на тропічні циклони, а на півночі — на короткий літній сезон.', 'Choose bases and seasons separately for Chesapeake Bay, New England and Florida. Allow for tropical cyclones farther south and a short summer season in the north.'],
  },
  'south-atlantic': {
    parent: 'atlantic-ocean', point: [-22.3, -23.2], cover: 'south-atlantic-ilha-grande',
    name: ['Южная Атлантика', 'Південна Атлантика', 'South Atlantic'],
    introduction: ['Атлантические берега Южной Америки и юга Африки. Бразилия и район Кейптауна дают совершенно разные условия.', 'Атлантичні береги Південної Америки й півдня Африки. Бразилія й район Кейптауна дають зовсім різні умови.', 'The Atlantic shores of South America and southern Africa. Brazil and the Cape Town area offer very different conditions.'],
    planning: ['Для отдыха на яхте выбирайте отдельную прибрежную базу. Океанские переходы и Южная Атлантика как этап кругосветного плавания требуют отдельной подготовки.', 'Для відпочинку на яхті оберіть окрему прибережну базу. Океанські переходи й Південна Атлантика як етап навколосвітнього плавання потребують окремої підготовки.', 'Choose a specific coastal base for a sailing holiday. Ocean crossings and the South Atlantic as a leg of a circumnavigation require separate preparation.'],
  },
  'black-sea': {
    point: [33.7, 43.3], cover: 'black-sea-sozopol',
    name: ['Чёрное море', 'Чорне море', 'Black Sea'],
    introduction: ['Обзор берегов и яхтенных направлений от Болгарии и Румынии до Турции и Грузии.', 'Огляд берегів і яхтових напрямків від Болгарії й Румунії до Туреччини та Грузії.', 'An overview of the cruising coasts from Bulgaria and Romania to Türkiye and Georgia.'],
    planning: ['Проверяйте действующие предупреждения, статус портов и доступность услуг по выбранной стране и дате. Доступ к одной части побережья не определяет условия в других водах.', 'Перевіряйте чинні попередження, стан портів і доступність послуг для обраної країни й дати. Доступ до однієї частини узбережжя не визначає умов в інших водах.', 'Check current notices, port status and services for the country and date. Access to one stretch of coast does not establish access elsewhere.'],
  },
  'indian-ocean': {
    point: [73.3, -5.3], cover: 'seychelles-anse-lazio',
    name: ['Индийский океан', 'Індійський океан', 'Indian Ocean'],
    introduction: ['Сейшелы и Маскаренские острова, Мальдивы, Андаманское и Красное моря.', 'Сейшели й Маскаренські острови, Мальдіви, Андаманське та Червоне моря.', 'The Seychelles and Mascarenes, the Maldives, and the Andaman and Red seas.'],
    planning: ['Сезон муссонов зависит от района. На Сейшелах выбор берега меняет характер перехода, а на Мальдивах особенно важны рифовые проходы и формат аренды.', 'Сезон мусонів залежить від району. На Сейшелах вибір берега змінює характер переходу, а на Мальдівах особливо важливі рифові проходи й формат оренди.', 'Monsoon seasons vary by area. Coast choice changes the character of Seychelles passages, while reef passes and charter format are particularly important in the Maldives.'],
  },
  'western-indian-ocean': {
    parent: 'indian-ocean', point: [54.5, -12], cover: 'seychelles-anse-lazio',
    name: ['Запад Индийского океана', 'Захід Індійського океану', 'Western Indian Ocean'],
    introduction: ['Сейшельские острова, Маврикий и Мадагаскар, включая Мозамбикский пролив.', 'Сейшельські острови, Маврикій і Мадагаскар, включно з Мозамбіцькою протокою.', 'The Seychelles, Mauritius and Madagascar, including the Mozambique Channel.'],
    planning: ['Внутренние Сейшелы и острова у северо-запада Мадагаскара — разные акватории для отдельных поездок. Перед выбором берегов сравните прогноз по ветру, сезон и допуски морских парков.', 'Внутрішні Сейшели й острови біля північного заходу Мадагаскару — різні акваторії для окремих поїздок. Перед вибором берегів порівняйте прогноз вітру, сезон і правила морських парків.', 'The Inner Seychelles and the islands off northwestern Madagascar are separate cruising grounds. Compare winds, seasons and marine park rules before choosing a coast.'],
  },
  'maldives-and-south-asia': {
    parent: 'indian-ocean', point: [74.9, 7.3], cover: 'indian-ocean-maldives',
    name: ['Мальдивы и воды Южной Азии', 'Мальдіви й води Південної Азії', 'Maldives and South Asian waters'],
    introduction: ['Мальдивские атоллы и прибрежные районы Шри-Ланки и Индии.', 'Мальдівські атоли й прибережні райони Шрі-Ланки та Індії.', 'The Maldivian atolls and coastal cruising areas of Sri Lanka and India.'],
    planning: ['У атоллов уточняйте районы, доступные с выбранной базой, и формат поездки. Для Шри-Ланки сравните разные берега по сезону муссонов.', 'Біля атолів уточнюйте райони, доступні з обраної бази, і формат поїздки. Для Шрі-Ланки порівняйте різні береги за сезоном мусонів.', 'In the atolls, confirm the cruising area and charter format for the base. For Sri Lanka, compare coastlines by monsoon season.'],
  },
  'red-sea': {
    parent: 'indian-ocean', point: [36.8, 23.2], cover: 'red-sea-el-gouna',
    name: ['Красное море', 'Червоне море', 'Red Sea'],
    introduction: ['Рифы, прибрежные марины и острова между Африкой и Аравийским полуостровом.', 'Рифи, прибережні марини й острови між Африкою та Аравійським півостровом.', 'Reefs, coastal marinas and islands between Africa and the Arabian Peninsula.'],
    planning: ['Прибрежные прогулки и дальние переходы планируются отдельно. Уточняйте ограничения морских парков, правила входа и актуальные предупреждения по выбранным водам.', 'Прибережні прогулянки й далекі переходи плануються окремо. Уточнюйте обмеження морських парків, правила входу й актуальні попередження для обраних вод.', 'Plan coastal outings separately from long passages. Check marine park restrictions, entry rules and current notices for the chosen waters.'],
  },
  andaman: {
    parent: 'indian-ocean', point: [95.75, 10.1], cover: 'thailand-phang-nga',
    name: ['Андаманское море', 'Андаманське море', 'Andaman Sea'],
    introduction: ['Западное побережье Таиланда, Лангкави и острова севернее Малаккского пролива.', 'Західне узбережжя Таїланду, Лангкаві й острови північніше Малаккської протоки.', 'Western Thailand, Langkawi and the islands north of the Strait of Malacca.'],
    planning: ['Рассмотрите защищённые воды Пхангнга отдельно от открытых островов. Для международного выхода сверяйте разрешение оператора, сезон и местные правила доступа.', 'Розгляньте захищені води Пхангнга окремо від відкритих островів. Для міжнародного виходу звіряйте дозвіл оператора, сезон і місцеві правила доступу.', 'Compare the shelter of Phang Nga with the exposed islands offshore. For international sailing, confirm operator permission, season and local access rules.'],
  },
  'arabian-gulf': {
    parent: 'indian-ocean', point: [55.15, 25.82], cover: 'gulf-of-oman-musandam',
    name: ['Персидский и Оманский заливы', 'Перська й Оманська затоки', 'Arabian and Gulf of Oman waters'],
    introduction: ['Городские марины ОАЭ и Катара, побережье Маската и Мусандам.', 'Міські марини ОАЕ й Катару, узбережжя Маската та Мусандам.', 'City marinas in the UAE and Qatar, Muscat’s coast and the Musandam Peninsula.'],
    planning: ['Для короткой аренды выберите берег и формат выхода. Уточняйте ограничения по району плавания и действующие морские предупреждения перед любым переходом между странами.', 'Для короткої оренди оберіть берег і формат виходу. Уточнюйте межі району плавання й чинні морські попередження перед будь-яким переходом між країнами.', 'Pick a coastline and trip format for a short charter. Confirm the cruising limits and current marine notices before any international passage.'],
  },
  'pacific-ocean': {
    point: [-150, 6], acrossDateLine: true, cover: 'australia-whitehaven',
    name: ['Тихий океан', 'Тихий океан', 'Pacific Ocean'],
    introduction: ['Южная часть Тихого океана, воды Юго-Восточной Азии и тихоокеанские берега Америк.', 'Південна частина Тихого океану, води Південно-Східної Азії й тихоокеанські береги Америк.', 'The South Pacific, Southeast Asian cruising grounds and the Pacific coasts of the Americas.'],
    planning: ['Внутри одного океана разнятся и сезоны, и характер плавания. Лагуны Океании, Калифорнийский залив и проливы у Британской Колумбии стоит рассматривать как отдельные поездки.', 'У межах одного океану різняться і сезони, і характер плавання. Лагуни Океанії, Каліфорнійську затоку й протоки біля Британської Колумбії варто розглядати як окремі поїздки.', 'Seasons and conditions vary across the ocean. Treat Oceanian lagoons, the Gulf of California and the straits of British Columbia as separate trips.'],
  },
  'south-pacific': {
    parent: 'pacific-ocean', point: [-167.5, -20.5], acrossDateLine: true, cover: 'australia-whitehaven',
    name: ['Южная часть Тихого океана', 'Південна частина Тихого океану', 'South Pacific'],
    introduction: ['Восток Австралии, Новая Зеландия, Фиджи, Новая Каледония, Тонга и Французская Полинезия.', 'Схід Австралії, Нова Зеландія, Фіджі, Нова Каледонія, Тонга та Французька Полінезія.', 'Eastern Australia, New Zealand, Fiji, New Caledonia, Tonga and French Polynesia.'],
    planning: ['Сравните рифовые районы Квинсленда, лагуны Полинезии и бухты Новой Зеландии. Островные группы разделены океаном, поэтому для короткой аренды выбирайте одну из них.', 'Порівняйте рифові райони Квінсленду, лагуни Полінезії й бухти Нової Зеландії. Острівні групи розділені океаном, тож для короткої оренди обирайте одну з них.', 'Compare Queensland reef waters, Polynesian lagoons and New Zealand bays. Ocean distances separate the island groups, so pick one for a short charter.'],
  },
  'southeast-asia': {
    parent: 'pacific-ocean', point: [112.4, 9.0], cover: 'southeast-asia-halong',
    name: ['Моря Юго-Восточной Азии', 'Моря Південно-Східної Азії', 'Southeast Asian seas'],
    introduction: ['Сиамский залив, Южно-Китайское море и острова Филиппин, Малайзии и Индонезии. Андаманское море доступно через Индийский океан.', 'Сіамська затока, Південнокитайське море й острови Філіппін, Малайзії та Індонезії. Андаманське море доступне через Індійський океан.', 'The Gulf of Thailand, South China Sea and the islands of the Philippines, Malaysia and Indonesia. The Andaman Sea is listed under the Indian Ocean.'],
    planning: ['Проверяйте сезон для конкретного берега, лицензии и формат аренды по стране. Переход между островными государствами требует отдельного согласования.', 'Перевіряйте сезон для конкретного берега, ліцензії та формат оренди в кожній країні. Перехід між острівними державами потребує окремого узгодження.', 'Check the season for the specific coast, and confirm licences and charter format by country. Passages between island states require separate checks.'],
  },
  'east-asian-waters': {
    parent: 'pacific-ocean', point: [130.2, 30.0], cover: 'east-asia-seto',
    name: ['Моря Восточной Азии', 'Моря Східної Азії', 'East Asian waters'],
    introduction: ['Японские и корейские берега, острова Рюкю и прибрежные воды Тайваня.', 'Японські й корейські береги, острови Рюкю й прибережні води Тайваню.', 'Japanese and Korean coasts, the Ryukyu Islands and the coastal waters of Taiwan.'],
    planning: ['Внутреннее море Японии, острова Окинавы и Корейский пролив различаются по ветру, течениям и базам. Для поездки уточняйте сезон тайфунов и местный порядок аренды.', 'Внутрішнє море Японії, острови Окінави й Корейська протока різняться за вітром, течіями та базами. Для поїздки уточнюйте сезон тайфунів і місцевий порядок оренди.', 'Japan’s Inland Sea, the Okinawa islands and the Korea Strait differ in wind, currents and bases. Check typhoon season and local charter arrangements.'],
  },
  'american-pacific': {
    parent: 'pacific-ocean', point: [-111, 21.9], cover: 'american-pacific-balandra',
    name: ['Тихоокеанское побережье Америк', 'Тихоокеанське узбережжя Америк', 'Pacific Americas'],
    introduction: ['От Британской Колумбии и северо-запада США до Калифорнийского залива, Панамы и юга Чили.', 'Від Британської Колумбії й північного заходу США до Каліфорнійської затоки, Панами та півдня Чилі.', 'From British Columbia and the Pacific Northwest to the Gulf of California, Panama and southern Chile.'],
    planning: ['Защищённые воды у острова Ванкувер, пустынные берега Калифорнийского залива и каналы Патагонии требуют разных сезонов, опыта и формата поездки.', 'Захищені води біля острова Ванкувер, пустельні береги Каліфорнійської затоки й канали Патагонії потребують різних сезонів, досвіду й формату поїздки.', 'The sheltered waters off Vancouver Island, desert shores of the Gulf of California and Patagonian channels call for different seasons, experience and trip formats.'],
  },
};
