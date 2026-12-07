type Copy = [ru: string, ua: string, en: string];
type Stop = { name: Copy; detail: Copy; href: string; photo?: string };

export const biscayCoasts: Record<string, { title: Copy; description: Copy; cover: string; stops: Stop[] }> = {
  france: {
    title: ['Французский берег Бискайского залива', 'Французький берег Біскайської затоки', 'French coast of the Bay of Biscay'],
    description: [
      'Арзон и залив Морбиан, Ла-Рошель и Шарантские острова, Аркашон и французская Страна Басков. Сравните четыре района для самостоятельной поездки.',
      'Арзон і затока Морбіан, Ла-Рошель і Шарантські острови, Аркашон і французька Країна Басків. Порівняйте чотири райони для окремої подорожі.',
      'Arzon and the Gulf of Morbihan, La Rochelle and the Charente islands, Arcachon and the French Basque coast. Compare four areas for separate trips.',
    ],
    cover: 'biscay-arcachon',
    stops: [
      { name: ['Арзон и Пор-дю-Круэсти', 'Арзон і Пор-дю-Круесті', 'Arzon and Port du Crouesty'],
        detail: ['Сравните выход к островам залива Киберон с маршрутом внутрь Морбиана. Для входа в Морбиан рассчитайте время приливного течения.', 'Порівняйте вихід до островів затоки Кіберон із маршрутом углиб Морбіана. Для входу в Морбіан розрахуйте час припливної течії.', 'Compare the islands of Quiberon Bay with a trip into the Gulf of Morbihan. Plan the entrance around the tidal stream.'],
        href: 'https://port-du-crouesty.com/', photo: 'biscay-arzon' },
      { name: ['Ла-Рошель и Шарантские острова', 'Ла-Рошель і Шарантські острови', 'La Rochelle and the Charente islands'],
        detail: ['Из Ле-Миним удобно выбрать одну островную цель. Для Сен-Мартен-де-Ре и Бойярвиля заранее проверяйте окна доступа в гавани.', 'З Ле-Мінім зручно обрати одну острівну ціль. Для Сен-Мартен-де-Ре й Боярвіля заздалегідь перевіряйте вікна доступу до гаваней.', 'Pick one island destination from Les Minimes. Check tidal access windows for Saint-Martin-de-Ré and Boyardville ahead.'],
        href: 'la-rochelle-charente-islands', photo: 'la-rochelle-minimes' },
      { name: ['Аркашон и Кап-Ферре', 'Аркашон і Кап-Ферре', 'Arcachon and Cap Ferret'],
        detail: ['Внутри лагуны можно посвятить день Аркашону и Кап-Ферре. Проход со стороны океана зависит от меняющихся песчаных банок, зыби и прилива. Планируйте его отдельно.', 'Усередині лагуни можна присвятити день Аркашону й Кап-Ферре. Прохід з океану залежить від мінливих піщаних банок, хвиль і припливу. Плануйте його окремо.', 'Spend a day inside the lagoon around Arcachon and Cap Ferret. Plan any entrance from the ocean separately around shifting sandbanks, swell and tide.'],
        href: 'https://www.arcachon.com/port/', photo: 'biscay-arcachon' },
      { name: ['Сен-Жан-де-Люз и баскский берег', 'Сен-Жан-де-Люз і баскське узбережжя', 'Saint-Jean-de-Luz and the Basque coast'],
        detail: ['Для короткой остановки сравните Сен-Жан-де-Люз — Сибур и Андай. Обращайте внимание на западную зыбь и актуальные условия входа.', 'Для короткої зупинки порівняйте Сен-Жан-де-Люз і Сібур з Андаєм. Зважайте на західне хвилювання й актуальні умови входу.', 'Compare Saint-Jean-de-Luz and Ciboure with Hendaye for a short stop. Check westerly swell and current harbour access.'],
        href: 'https://www.saint-jean-de-luz.com/' },
    ],
  },
  spain: {
    title: ['Испанский берег Бискайского залива', 'Іспанський берег Біскайської затоки', 'Spanish coast of the Bay of Biscay'],
    description: [
      'Астурия, Кантабрия и Страна Басков. Где начать знакомство с берегом между Хихоном, Сантандером, Бильбао и Гетарией.',
      'Астурія, Кантабрія та Країна Басків. Де почати знайомство з берегом між Хіхоном, Сантандером, Більбао й Гетарією.',
      'Asturias, Cantabria and the Basque Country. Where to start exploring the coast between Gijón, Santander, Bilbao and Getaria.',
    ],
    cover: 'biscay-santander',
    stops: [
      { name: ['Хихон', 'Хіхон', 'Gijón'], detail: ['Городская марина в Астурии. Перед выходом на открытый берег проверяйте зыбь и условия входа в следующий порт.', 'Міська марина в Астурії. Перед виходом на відкритий берег перевіряйте хвилювання й умови входу до наступного порту.', 'City marina in Asturias. Before an exposed coastal leg, check swell and access to your next harbour.'],
        href: 'https://puertodeportivogijon.es/' },
      { name: ['Сантандер', 'Сантандер', 'Santander'], detail: ['Большой залив с несколькими причалами. Выберите конкретную марину по осадке, погоде и планам на берегу.', 'Велика затока з кількома причалами. Обирайте конкретну марину за осадкою, погодою й планами на березі.', 'A large bay with several berthing options. Choose a specific marina for your draught, weather and shore plans.'],
        href: 'https://turismo.santander.es/', photo: 'biscay-santander' },
      { name: ['Бильбао и Гечо', 'Більбао й Гечо', 'Bilbao and Getxo'], detail: ['Гечо находится у устья Нервьона. Для знакомства с Бильбао удобно оставить яхту у устья и продолжить по суше.', 'Гечо розташоване біля гирла Нервіона. Для знайомства з Більбао зручно залишити яхту біля гирла й продовжити суходолом.', 'Getxo sits at the mouth of the Nervión. Leave the yacht near the mouth for a shore visit to Bilbao.'],
        href: 'https://www.getxo.eus/' },
      { name: ['Гетария', 'Гетарія', 'Getaria'], detail: ['Рыбацкий город на баскском побережье. Если условия подходят для захода, можно совместить стоянку с прогулкой по старому городу.', 'Рибальське місто на баскському узбережжі. Якщо умови підходять для заходу, можна поєднати стоянку з прогулянкою старим містом.', 'A fishing town on the Basque coast. If conditions suit the approach, combine a stop with a walk through the old town.'],
        href: 'https://turismo.euskadi.eus/en/cultural-heritage/the-port-of-getaria/webtur00-content/en/' },
    ],
  },
};
