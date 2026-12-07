import { locales, hrefFor, type PilotLocale } from './saronic-guide';

import type { Copy, RegionalCopy } from './sailing-region-types';

const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];

export const greeceRegions = {
  'north-ionian': {
    title: t('Северные Ионические острова под парусом','Північні Іонічні острови під вітрилами','Sailing the North Ionian from Corfu'),
    lead: t('Неделя из Гувьи с выбором между Паксосом и материковым берегом Эпира. Где начать, как разделить переходы и что посмотреть в Гайосе и Корфу.','Тиждень із Гувії з вибором між Паксосом і материковим берегом Епіру. Де почати, як поділити переходи й що побачити в Гайосі та Корфу.','A week from Gouvia, with a choice between Paxos and the Epirus coast. Where to start, how to break up passages and what to see in Gaios and Corfu.'),
    base: [
      [t('Гувья и аэропорт CFU','Гувія й аеропорт CFU','Gouvia and CFU airport'),t('Марина находится севернее города Корфу. Для такси возьмите геометку офиса оператора. При поздней приёмке первый вечер удобно провести на базе.','Марина розташована на північ від міста Корфу. Для таксі візьміть геомітку офісу оператора. Якщо приймання пізнє, перший вечір зручно провести на базі.','The marina is north of Corfu Town. Give the driver the operator’s office pin. If handover runs late, spend the first evening at the base.')],
      [t('Если часть команды прилетает позже','Якщо частина команди прилітає пізніше','If crew fly in later'),t('Назначьте встречу в Гувье или заранее согласуйте другой порт. Проверьте расписание паромов и время от аэропорта до причала для каждого пересаживающегося.','Призначте зустріч у Гувії або заздалегідь узгодьте інший порт. Перевірте розклад поромів і час від аеропорту до причалу для кожного, хто пересідає.','Meet in Gouvia or agree another port in advance. Check ferry departures and the transfer from the airport to the quay for each person joining later.')],
    ],
    choices: [
      [t('Паксос с остановкой на юге Корфу','Паксос із зупинкою на півдні Корфу','Paxos via southern Corfu'),t('Из Гувьи начните с Петрити на юго-востоке Корфу. На Паксосе выберите Лакку для тихого дня у воды или Гайос ради прогулки по городу. Место на ночь уточняйте отдельно.','З Гувії почніть із Петріті на південному сході Корфу. На Паксосі виберіть Лакку для дня біля води або Гайос заради прогулянки містом. Місце на ніч уточнюйте окремо.','Start from Gouvia with Petriti on Corfu’s southeast coast. On Paxos, compare Lakka for a day by the water with Gaios for a town walk. Check overnight space separately.')],
      [t('Сивота и берег Эпира','Сівота й берег Епіру','Sivota and the Epirus coast'),t('Если экипажу важнее материковые деревни, выберите Сивоту основным направлением. Паргу добавляйте, когда остаётся окно на обратный переход в Гувью.','Якщо екіпажу цікавіші материкові селища, виберіть Сівоту основним напрямком. Паргу додавайте, коли лишається вікно для повернення в Гувію.','Choose Sivota as your main destination if the crew prefers mainland villages. Add Parga if you can keep a window for the return passage to Gouvia.')],
    ],
    decision: t('Перед выходом с Корфу отдельно проверьте пролив до Паксоса и обратный ветер. Если сроки сжались, выберите один берег на эту неделю и сохраните день перед сдачей.','Перед виходом з Корфу окремо перевірте протоку до Паксоса й вітер на зворотному шляху. Якщо часу менше, виберіть один берег і збережіть день перед здаванням.','Check the crossing to Paxos and the wind for the return separately. If time is tight, choose one coast for the week and keep a day before handback.'),
    points: [
      [t('Гувья','Гувія','Gouvia'),t('Марина и старт недели','Марина й старт тижня','Marina and departure base')],
      [t('Петрити','Петріті','Petriti'),t('Порт на юго-востоке Корфу','Порт на південному сході Корфу','Harbour on southeast Corfu')],
      [t('Сивота','Сівота','Sivota'),t('Остановка на материковом берегу','Зупинка на материку','Mainland stop')],
      [t('Лакка','Лакка','Lakka'),t('Гавань на севере Паксоса','Гавань на півночі Паксоса','Harbour at the north of Paxos')],
      [t('Гайос','Гайос','Gaios'),t('Порт и город на Паксосе','Порт і місто на Паксосі','Paxos harbour town')],
      [t('Парга','Парга','Parga'),t('Материковый город и крепость','Материкове місто й фортеця','Mainland town and castle')],
    ],
    shore: [
      [t('Гайос от набережной','Гайос від набережної','Gaios from the waterfront'),t('Прогуляйтесь по набережной до главной площади. Островок Айос-Николаос виден прямо напротив входа в гавань.','Пройдіться набережною до головної площі. Острівець Айос-Ніколаос видно навпроти входу в гавань.','Follow the waterfront to the main square. You can see the islet of Agios Nikolaos at the harbour entrance.')],
      [t('Старый Корфу отдельным вечером','Старе місто Корфу окремим вечором','An evening in Corfu Old Town'),t('Из Гувьи выделите отдельную поездку на Спианаду и к Старой крепости. Сколько времени оставить, решите до приёмки яхты.','З Гувії виділіть окрему поїздку до Спіанади й Старої фортеці. Вирішіть до приймання яхти, скільки часу залишити.','Allow a separate trip from Gouvia to the Spianada and the Old Fortress. Decide how much time you have before handover.')],
    ],
    sources: [['D-Marin Gouvia','https://www.d-marin.com/en/marinas/gouvia/'],['Visit Greece · Paxi','https://www.visitgreece.gr/en/mainland/greece/paxi'],['Corfu Old Town · UNESCO','https://whc.unesco.org/en/list/978/']],
  },
  'south-ionian': {
    title: t('Южные Ионические острова под парусом','Південні Іонічні острови під вітрилами','Sailing the South Ionian from Lefkada'),
    lead: t('Лефкада, Меганиси, Итака и север Кефалонии. Как выбрать между неделей с короткими переходами и более дальним выходом из внутренней акватории.','Лефкада, Меганісі, Ітака й північ Кефалонії. Як вибрати між тижнем з короткими переходами й дальшим виходом із внутрішньої акваторії.','Lefkada, Meganisi, Ithaca and northern Kefalonia. Choose between short passages and a longer week beyond the inner Ionian.'),
    base: [
      [t('Лефкас или Нидри','Лефкас або Нідрі','Lefkas or Nidri'),t('Городская марина Лефкас и Нидри находятся у разных участков восточного берега. Перед заказом трансфера из аэропорта Актион (PVK) проверьте, где именно ждёт яхта.','Міська марина Лефкас і Нідрі розташовані на різних ділянках східного берега. Перед замовленням трансферу з аеропорту Актіон (PVK) перевірте, де саме чекає яхта.','Lefkas town marina and Nidri are on different stretches of the east coast. Confirm the exact base before booking a transfer from Aktion Airport (PVK).')],
      [t('Приёмка в Превезе','Приймання в Превезі','Handover in Preveza'),t('Уточните, назначена ли встреча в городе Превеза или на стороне Актиона. Пользуйтесь геометкой оператора, особенно если экипаж едет разными машинами.','Уточніть, чи зустріч у місті Превеза, чи з боку Актіона. Використовуйте геомітку оператора, особливо якщо екіпаж їде різними машинами.','Check whether you are meeting in Preveza town or on the Aktion side. Share the operator’s pin if the crew are arriving separately.')],
    ],
    choices: [
      [t('Первый круг вокруг Меганиси','Перше коло біля Меганісі','A first loop around Meganisi'),t('Из Лефкаса или Нидри выберите одну из остановок у восточного берега и Вати на Меганиси. Оставьте день на берегу, если команда хочет подниматься в деревни, а не каждый день менять порт.','З Лефкаса або Нідрі виберіть одну зупинку біля східного берега й Ваті на Меганісі. Залиште день на березі, якщо команда хоче підніматися до сіл і не змінювати порт щодня.','From Lefkas or Nidri, pick a stop on the east coast and Vathy on Meganisi. Keep a shore day if the crew want to walk up to the villages.')],
      [t('Итака и Фискардо','Ітака й Фіскардо','Ithaca and Fiskardo'),t('Выберите, что важнее экипажу: прогулка из Вати на Итаке или вечер в Фискардо на Кефалонии. Добавляйте обе остановки только если сохраняется день на возвращение к базе.','Виберіть, що важливіше екіпажу: прогулянка з Ваті на Ітаці чи вечір у Фіскардо на Кефалонії. Додавайте обидві зупинки, якщо зберігається день на повернення до бази.','Choose a walk from Vathy on Ithaca or an evening in Fiskardo on Kefalonia. Include both only if you can leave a day for returning to base.')],
    ],
    decision: t('Вати есть и на Меганиси, и на Итаке. Запишите остров рядом с названием порта в плане экипажа. При ухудшении прогноза сократите круг до восточной Лефкады и Меганиси.','Ваті є і на Меганісі, і на Ітаці. Запишіть острів поруч із назвою порту в плані екіпажу. Якщо прогноз погіршився, скоротіть коло до східної Лефкади й Меганісі.','There is a Vathy on Meganisi and another on Ithaca. Put the island name in the crew plan. If the outlook deteriorates, shorten the loop to east Lefkada and Meganisi.'),
    points: [
      [t('Актион (PVK)','Актіон (PVK)','Aktion (PVK)'),t('Аэропорт для Превезы и Лефкады','Аеропорт для Превези й Лефкади','Airport for Preveza and Lefkada')],
      [t('Лефкас','Лефкас','Lefkas'),t('Городская марина','Міська марина','Town marina')],
      [t('Нидри','Нідрі','Nidri'),t('База на восточном берегу Лефкады','База на східному березі Лефкади','Base on eastern Lefkada')],
      [t('Меганиси','Меганісі','Meganisi'),t('Отмечен Вати на Меганиси','Позначено Ваті на Меганісі','Vathy on Meganisi')],
      [t('Фискардо','Фіскардо','Fiskardo'),t('Порт на севере Кефалонии','Порт на півночі Кефалонії','Harbour in northern Kefalonia')],
      [t('Вати, Итака','Ваті, Ітака','Vathy, Ithaca'),t('Город в глубине залива Итаки','Місто в глибині затоки Ітаки','Town at the head of Ithaca’s bay')],
    ],
    shore: [
      [t('Меганиси · Вати и Катомери','Меганісі · Ваті й Катомері','Meganisi · Vathy and Katomeri'),t('От Вати можно подняться в Катомери. Если стоите у Спартохори, составьте прогулку от своего причала: это другой конец острова.','З Ваті можна піднятися до Катомері. Якщо стоїте біля Спартохорі, сплануйте прогулянку від свого причалу: це інша частина острова.','Walk uphill from Vathy to Katomeri. If you are near Spartochori, plan from your own quay on a different part of the island.')],
      [t('Итака · прогулка из Вати','Ітака · прогулянка з Ваті','Ithaca · a walk from Vathy'),t('На береговой день посмотрите маршрут к пляжу Гидаки. Сверьте начало тропы и время на обратную дорогу.','На береговий день розгляньте маршрут до пляжу Гідакі. Звірте початок стежки й час на дорогу назад.','For a shore day, look at the path towards Gidaki Beach. Check the trailhead and allow time for the return walk.')],
    ],
    sources: [['D-Marin Lefkas','https://www.d-marin.com/en/marinas/lefkas/'],['Aktion Airport','https://www.pvk-airport.gr/en'],['Visit Greece · Meganisi','https://www.visitgreece.gr/en/islands/ionian-islands/meganisi'],['Ithaca walking routes','https://www.visitgreece.gr/en/experiences/activities/eco-tourism-activities/hiking-routes-of-ithaca']],
  },
  'cyclades': {
    title: t('Киклады под парусом','Кіклади під вітрилами','Sailing the Cyclades'),
    lead: t('Лаврион для западных островов, Парос для центральных. Как собрать неделю с запасом на мельтеми и выбрать, где остаться на берегу.','Лавріон для західних островів, Парос для центральних. Як спланувати тиждень із запасом на мельтемі й вибрати, де залишитися на березі.','Lavrio for the western islands, Paros for the central chain. Plan a week with room for the meltemi and time ashore.'),
    base: [
      [t('Лаврион из аэропорта Афин','Лавріон з аеропорту Афін','Lavrio from Athens Airport'),t('Уточните, встречает ли оператор в городском порту Лавриона или в другой марине. Для встречи экипажа возьмите геометку причала из подтверждения бронирования.','Уточніть, чи оператор зустрічає в міському порту Лавріона, чи в іншій марині. Візьміть геомітку причалу з підтвердження бронювання.','Confirm whether the operator meets you in Lavrio town port or another marina. Use the pier pin from your booking.')],
      [t('Если яхта на Паросе','Якщо яхта на Паросі','If the yacht is based on Paros'),t('Не привязывайте приёмку к тому же прибытию в Афины, если ещё нужны паром или внутренний рейс. Сравните стыковки и заранее назовите оператору время приезда.','Якщо потрібні пором або внутрішній рейс, залиште між прильотом до Афін і прийманням достатньо часу. Звірте пересадки й повідомте оператору час прибуття.','Allow for the ferry or domestic flight after reaching Athens. Check connections and tell the operator when you will arrive.')],
    ],
    choices: [
      [t('Запад · Кея и Китнос','Захід · Кеа й Кітнос','West · Kea and Kythnos'),t('Из Лавриона рассмотрите Корисию на Кее и Лутру на Китносе. Решение идти дальше принимайте после проверки обратного перехода к Аттике.','З Лавріона розгляньте Корісію на Кеа й Лутру на Кітносі. Рішення йти далі приймайте після перевірки зворотного переходу до Аттики.','From Lavrio, consider Korissia on Kea and Loutra on Kythnos. Decide whether to go farther after checking the return to Attica.')],
      [t('Центр · выбирайте по базе','Центр · обирайте за базою','Centre · choose from your base'),t('Из Парикии сравните Сиру и Наксос. Выберите один остров, если у экипажа есть только один надёжный день на обратный переход, и оставьте время на город в порту.','Із Парикії порівняйте Сірос і Наксос. Виберіть один острів, якщо є тільки один надійний день на зворотний перехід, і залиште час на місто біля порту.','From Parikia, compare Syros and Naxos. Pick one if there is only one reliable day for returning, and leave time for the port town.')],
    ],
    decision: t('Летний мельтеми меняет условия между островами. Смотрите прогноз на оба направления. Удобный ход от базы не гарантирует такого же возвращения.','Літній мельтемі змінює умови між островами. Перевіряйте прогноз на обидва напрямки. Зручний вихід від бази не гарантує такого самого повернення.','Summer meltemi changes conditions between islands. Check the forecast both ways. An easy outbound leg can mean a harder return.'),
    points: [
      [t('Лаврион','Лавріон','Lavrio'),t('Старт к западным Кикладам','Старт до західних Кіклад','Gateway to the western Cyclades')],
      [t('Кея','Кеа','Kea'),t('Порт Корисия','Порт Корісія','Korissia harbour')],
      [t('Китнос','Кітнос','Kythnos'),t('Гавань Лутра','Гавань Лутра','Loutra harbour')],
      [t('Сирос','Сірос','Syros'),t('Финикас на юго-западе острова','Фінікас на південному заході острова','Finikas in southwest Syros')],
      [t('Парос','Парос','Paros'),t('Парикия, городской порт','Парикія, міський порт','Parikia town port')],
      [t('Наксос','Наксос','Naxos'),t('Городской порт у старого города','Міський порт біля старого міста','Town harbour by the old town')],
    ],
    shore: [
      [t('Лутра · термальные источники','Лутра · термальні джерела','Loutra · thermal springs'),t('Пройдитесь от гавани по посёлку. Если цель — термальные источники, проверьте доступ отдельно перед визитом.','Пройдіться від гавані селищем. Якщо мета — термальні джерела, окремо перевірте доступ перед візитом.','Walk from the harbour through the village. If you are coming for the thermal springs, check access before visiting.')],
      [t('Сирос · Эрмуполи','Сірос · Ермуполі','Syros · Ermoupoli'),t('От Финикаса планируйте отдельную поездку в Эрмуполи. Для короткой прогулки начните с площади Миаули и поднимитесь в старые кварталы по времени.','З Фінікаса сплануйте окрему поїздку до Ермуполі. Для короткої прогулянки почніть із площі Міаулі й підніміться до старих кварталів, якщо є час.','Plan a separate trip from Finikas to Ermoupoli. Begin at Miaouli Square and go uphill into the old quarters if time allows.')],
    ],
    sources: [['Visit Greece · Sailing the Cyclades','https://www.visitgreece.gr/en/inspirations/sailing-through-the-cyclades'],['Athens Airport · Lavrio transfer','https://www.aia.gr/en/traveller/transportation-airport/public-transportation-airport'],['HNMS · Sailing forecast','https://emy.gr/en/sailing']],
  },
  dodecanese: {
    title: t('Додеканес под парусом','Додеканес під вітрилами','Sailing the Dodecanese'),
    lead: t('Кос и Родос как две базы с разными маршрутами. Лерос и Патмос на севере, Сими и Нисирос на юге.','Кос і Родос як дві бази з різними маршрутами. Лерос і Патмос на півночі, Сімі й Нісірос на півдні.','Kos and Rhodes are bases for different routes. Leros and Patmos lie north, Symi and Nisyros south.'),
    base: [
      [t('Марина Коса','Марина Коса','Kos Marina'),t('Уточните офис и пирс у оператора. Если добираетесь паромом, оставьте время на дорогу от паромного причала к марине.','Уточніть офіс і пірс в оператора. Якщо прибуваєте поромом, залиште час на дорогу від поромного причалу до марини.','Ask the operator for the office and pier. If arriving by ferry, allow time to get from the ferry terminal to the marina.')],
      [t('База на Родосе','База на Родосі','A Rhodes base'),t('Уточните, ждут ли вас в Rhodes Marina или у Мандраки. Для недели с финишем на Родосе сначала сравните Сими и ближайшие южные остановки.','Уточніть, чи чекають вас у Rhodes Marina, чи біля Мандракі. Для тижня з фінішем на Родосі спочатку порівняйте Сімі й найближчі південні зупинки.','Confirm whether you are meeting at Rhodes Marina or Mandraki. For a week finishing in Rhodes, compare Symi and other nearby southern stops first.')],
    ],
    choices: [
      [t('Северная неделя из Коса','Північний тиждень із Коса','A northern week from Kos'),t('Калимнос и Лерос задают короткий круг с возвратом в Кос. Патмос добавляйте, если хватает отдельного времени и на остров, и на обратную дорогу.','Калімнос і Лерос утворюють коротше коло з поверненням на Кос. Патмос додавайте, якщо є окремий час і на острів, і на дорогу назад.','Kalymnos and Leros make a shorter loop back to Kos. Add Patmos when you have separate time both ashore and for getting back.')],
      [t('Южная ветка · Сими и Нисирос','Південна гілка · Сімі й Нісірос','South · Symi and Nisyros'),t('С Родоса начните с Сими. Если заходите на Нисирос, оставьте береговую половину дня на дорогу от гавани к вулкану. Расписание наземного транспорта уточните заранее.','З Родосу почніть із Сімі. Якщо заходите на Нісірос, залиште пів дня на дорогу від гавані до вулкана. Розклад наземного транспорту звірте заздалегідь.','From Rhodes, start with Symi. If you include Nisyros, set aside half a day for the trip from the harbour to the volcano. Check ground transport in advance.')],
    ],
    decision: t('Не стягивайте Патмос и Родос в один короткий круг. До выхода на дальний остров проверьте прогноз в обоих направлениях и срок возврата в свою марину.','Патмос і Родос варто розглядати як різні напрямки короткого тижня. Перед виходом на дальній острів перевірте прогноз в обидва боки й час повернення до своєї марини.','Treat Patmos and Rhodes as different directions for a short week. Check weather both ways and your marina’s deadline before committing to the farthest island.'),
    points: [
      [t('Кос','Кос','Kos'),t('Марина на востоке города','Марина на сході міста','Marina east of town')],
      [t('Калимнос','Калімнос','Kalymnos'),t('Отмечена гавань Потия','Позначено гавань Потія','Pothia harbour')],
      [t('Лерос','Лерос','Leros'),t('Отмечена бухта Лакки','Позначено бухту Лаккі','Lakki bay')],
      [t('Патмос','Патмос','Patmos'),t('Порт Скала, Хора на холме','Порт Скала, Хора на пагорбі','Skala port, Chora uphill')],
      [t('Нисирос','Нісірос','Nisyros'),t('Гавань Пали, откуда едут к вулкану','Гавань Палі, звідки їдуть до вулкана','Paloi harbour, a starting point for the volcano')],
      [t('Сими','Сімі','Symi'),t('Городская гавань Ялос','Міська гавань Ялос','Gialos town harbour')],
      [t('Родос','Родос','Rhodes'),t('Новая марина к югу от старого города','Нова марина на південь від старого міста','New marina south of the old town')],
    ],
    shore: [
      [t('Сими · Ялос и Хорио','Сімі · Ялос і Хоріо','Symi · Gialos and Chorio'),t('От гавани Ялос поднимитесь по лестнице Кали Страта в Хорио. На короткой остановке можно остаться у набережной.','Від гавані Ялос підніміться сходами Калі Страта до Хоріо. Якщо зупинка коротка, залишіться біля набережної.','Climb the Kali Strata steps from Gialos to Chorio. On a short stop, stay along the waterfront.')],
      [t('Патмос · Скала и Хора','Патмос · Скала й Хора','Patmos · Skala and Chora'),t('Хора и монастырь на холме, а порт Скала у воды. Планируйте подъём или трансфер отдельно от времени на снабжение.','Хора й монастир на пагорбі, а порт Скала біля води. Плануйте підйом або трансфер окремо від часу на постачання.','Chora and the monastery are uphill from Skala. Allow time for the climb or a transfer separately from provisioning.')],
    ],
    sources: [['Istion · Kos base','https://media.istion.com/bases/kos/is_kosbase-info.pdf'],['Rhodes Marina','https://www.rhodesmarinas.com/'],['Patmos · UNESCO','https://whc.unesco.org/en/list/942/'],['Island Sailing · Dodecanese','https://islandsailing.gr/itineraries/dodecanese']],
  },
  sporades: {
    title: t('Северные Спорады и залив Пагаситикос','Північні Споради й затока Пагасітікос','Sailing the Northern Sporades and Pagasetic Gulf'),
    lead: t('Старт из Волоса или Скиатоса, выбор берега Скопелоса и выход к Алонисосу. Как встроить морской парк в план недели.','Старт із Волоса або Скіатоса, вибір узбережжя Скопелоса й вихід до Алонісоса. Як додати морський парк до плану тижня.','Start from Volos or Skiathos, choose a coast on Skopelos and plan a visit to Alonissos and its marine park.'),
    base: [
      [t('Волос','Волос','Volos'),t('Если яхта в Волосе, первый участок проходит по заливу Пагаситикос. Отведите время на выход из залива и на обратный путь до базы, особенно при ранней сдаче.','Якщо яхта у Волосі, перший відрізок іде затокою Пагасітікос. Залиште час на вихід із затоки й дорогу назад до бази, особливо коли здавання раннє.','If the yacht is in Volos, the first leg runs through the Pagasetic Gulf. Allow time to clear the gulf and return to base, particularly for an early handback.')],
      [t('Скиатос','Скіатос','Skiathos'),t('На острове есть аэропорт (JSI) и паромный порт. Сверьте причал чартерной базы с офисом оператора перед встречей экипажа.','На острові є аеропорт (JSI) і поромний порт. Звірте причал чартерної бази з офісом оператора перед зустріччю екіпажу.','The island has an airport (JSI) and ferry port. Confirm the charter pier with the operator before gathering the crew.')],
    ],
    choices: [
      [t('Скиатос и Скопелос','Скіатос і Скопелос','Skiathos and Skopelos'),t('Сравните Лутраки на северо-западе Скопелоса и гавань главного города. Выберите берег по прогнозу и по тому, куда хотите попасть на суше.','Порівняйте Лутракі на північному заході Скопелоса й гавань головного міста. Виберіть берег за прогнозом і тим, куди хочете потрапити на суходолі.','Compare Loutraki in northwest Skopelos with the main town harbour. Choose a coast according to the forecast and where you want to go ashore.')],
      [t('Алонисос и морской парк','Алонісос і морський парк','Alonissos and the marine park'),t('Возьмите Патитири как ориентир для Алонисоса. Для удалённых островов парка заранее проверьте карту зон, правила доступа и нужен ли билет.','Візьміть Патітірі як орієнтир для Алонісоса. Для віддалених островів парку заздалегідь перевірте карту зон, правила доступу й потребу у квитку.','Use Patitiri as your reference point on Alonissos. For the outlying islands, check zone boundaries, access rules and ticket requirements before leaving.')],
    ],
    decision: t('Если старт и сдача в Волосе, держите отдельный день для возврата через Пагаситикос. Зоны морского парка смотрите у NECCA перед каждой поездкой.','Якщо старт і здавання у Волосі, залиште окремий день для повернення через Пагасітікос. Зони морського парку перевіряйте в NECCA перед кожною подорожжю.','If you start and finish in Volos, keep a separate day for the return through the Pagasetic. Check the marine park’s current zones with NECCA.'),
    points: [
      [t('Волос','Волос','Volos'),t('Материковая база за заливом','Материкова база за затокою','Mainland base inside the gulf')],
      [t('Трикери','Трікері','Trikeri'),t('Посёлок на полуострове у выхода из залива','Селище на півострові біля виходу із затоки','Peninsula village near the gulf entrance')],
      [t('Скиатос','Скіатос','Skiathos'),t('Островная база рядом с аэропортом','Острівна база біля аеропорту','Island base near the airport')],
      [t('Лутраки','Лутракі','Loutraki'),t('Порт под деревней Глосса','Порт під селом Глосса','Port below Glossa village')],
      [t('Скопелос','Скопелос','Skopelos'),t('Городская гавань на восточном берегу','Міська гавань на східному березі','Town harbour on the east coast')],
      [t('Патитири','Патітірі','Patitiri'),t('Главный порт Алонисоса','Головний порт Алонісоса','Main port of Alonissos')],
    ],
    shore: [
      [t('Скопелос · старый город','Скопелос · старе місто','Skopelos · old town'),t('От городской гавани поднимитесь в старые кварталы. Если яхта в Лутраки, посвятите прогулку Глоссе или отдельно запланируйте дорогу до города.','Від міської гавані підніміться до старих кварталів. Якщо яхта в Лутракі, присвятіть прогулянку Глоссі або окремо сплануйте дорогу до міста.','Walk uphill from the town harbour into the old quarters. If you are in Loutraki, visit Glossa or plan a separate trip to town.')],
      [t('Алонисос · Хора','Алонісос · Хора','Alonissos · Chora'),t('Из Патитири выделите время на дорогу в старую Хору. Поездку по суше можно оставить запасным планом, если дальние участки морского парка выпали.','З Патітірі залиште час на дорогу до старої Хори. Поїздка суходолом може бути запасним планом, якщо далекі ділянки морського парку випали.','Allow time to travel from Patitiri to old Chora. It is an alternative shore day if you drop the outlying marine park from the plan.')],
    ],
    planningLink: [t('Карта зон и правила морского парка','Мапа зон і правила морського парку','Marine park zones and rules'),'https://necca.gov.gr/en/mdpp/management-unit-of-alonissos-northern-sporades-national-park-and-protected-areas-of-eastern-thessaly'],
    sources: [['NECCA · Tickets','https://alonissos-tickets.necca.gov.gr/checkout'],['Skopelos Port Authority · Loutraki','https://skopelosports.gr/en/port-facilities/ports/port-of-loutraki/'],['Visit Thessaly · Trikeri','https://visitthessaly.gr/en/suggestions/trikeri-southernmost-pelion'],['Skiathos Airport','https://www.jsi-airport.gr/en']],
  },
  'argolic-gulf': {
    title: t('Арголический залив и восточный Пелопоннес','Арголічна затока й східний Пелопоннес','Sailing the Argolic Gulf and Eastern Peloponnese'),
    lead: t('Нафплион, Порто-Хели и Спецес. Как выбрать круг внутри залива и когда добавить участок восточного побережья до Монемвасии.','Нафпліон, Порто-Хелі й Спецес. Як вибрати коло в затоці й коли додати відрізок східного узбережжя до Монемвасії.','Nafplio, Porto Heli and Spetses. Decide between a loop inside the gulf and a longer trip down the eastern coast to Monemvasia.'),
    base: [
      [t('Нафплион или Порто-Хели','Нафпліон або Порто-Хелі','Nafplio or Porto Heli'),t('При старте в Нафплионе вы уже в северной части залива. При старте в Порто-Хели вы ближе к Спецесу. Проверьте место встречи и сухопутный трансфер до бронирования перелёта.','Старт із Нафпліона означає, що ви вже на півночі затоки. З Порто-Хелі ближче до Спецеса. Перевірте місце зустрічі й трансфер суходолом до бронювання перельоту.','Nafplio starts you in the north of the gulf. Porto Heli is closer to Spetses. Check your meeting point and road transfer before booking flights.')],
      [t('Если яхта в Афинах','Якщо яхта в Афінах','If the yacht is in Athens'),t('Переход из Алимоса занимает часть недели. Сначала решите, сколько времени остаётся в самом Арголическом заливе после выхода и возвращения.','Перехід з Алімоса займає частину тижня. Спершу порахуйте, скільки часу лишиться в самій Арголічній затоці після виходу й повернення.','Getting there from Alimos takes part of the week. Decide how much time you will have in the Argolic Gulf itself once you allow for both directions.')],
    ],
    choices: [
      [t('Неделя в заливе','Тиждень у затоці','A week in the gulf'),t('Из Нафплиона рассмотрите Паралио-Астрос и Плаку у Леонидио. С Порто-Хели можно добавить Спецес, если запас времени на возврат остаётся.','З Нафпліона розгляньте Параліо-Астрос і Плаку біля Леонідіо. З Порто-Хелі можна додати Спецес, якщо лишається запас на повернення.','From Nafplio, look at Paralio Astros and Plaka near Leonidio. From Porto Heli, add Spetses if you can keep a return buffer.')],
      [t('Вдоль берега до Монемвасии','Уздовж берега до Монемвасії','Along the coast to Monemvasia'),t('Держите Монемвасию отдельной целью. Сверяйте переходы вдоль открытого берега и возвращение к базе. Плака может быть последней остановкой на сокращённом варианте.','Залиште Монемвасію окремою метою. Перевірте переходи вздовж відкритого берега й повернення до бази. Плака може бути останньою зупинкою скороченого варіанта.','Treat Monemvasia as a trip of its own. Check the exposed coastal legs and the return to base. Plaka can be the furthest stop in a shorter plan.')],
    ],
    decision: t('Дальнюю точку выбирайте до выхода из залива по прогнозу на восточном берегу и сроку сдачи. Нафплион оставьте на отдельный береговой день.','Найдальшу точку обирайте до виходу із затоки за прогнозом на східному узбережжі й часом здавання. На Нафпліон залиште окремий береговий день.','Choose the farthest stop before leaving the gulf, with the east-coast forecast and handback deadline in mind. Keep a shore day for Nafplio.'),
    points: [
      [t('Нафплион','Нафпліон','Nafplio'),t('Порт у старого города','Порт біля старого міста','Port next to the old town')],
      [t('Астрос','Астрос','Astros'),t('Береговой Паралио-Астрос','Прибережний Параліо-Астрос','Coastal Paralio Astros')],
      [t('Плака','Плака','Plaka'),t('Гавань у Леонидио','Гавань біля Леонідіо','Harbour near Leonidio')],
      [t('Порто-Хели','Порто-Хелі','Porto Heli'),t('Старт у южной части залива','Старт у південній частині затоки','Base in the southern gulf')],
      [t('Спецес','Спецес','Spetses'),t('Город и набережная у гавани','Місто й набережна біля гавані','Town and harbour waterfront')],
      [t('Монемвасия','Монемвасія','Monemvasia'),t('Крепость на отдельном участке побережья','Фортеця на окремій ділянці узбережжя','Fortified town farther down the coast')],
    ],
    shore: [
      [t('Нафплион · город и Паламиди','Нафпліон · місто й Паламіді','Nafplio · old town and Palamidi'),t('От порта начните с площади Синтагма. На крепость Паламиди выделите отдельное время и проверьте часы доступа.','Від порту почніть із площі Синтагма. На фортецю Паламіді виділіть окремий час і перевірте години доступу.','Start at Syntagma Square from the port. Allow separate time for Palamidi Fortress and check opening hours.')],
      [t('Монемвасия · крепость за дамбой','Монемвасія · фортеця за дамбою','Monemvasia · the town beyond the causeway'),t('Планируйте подход к воротам старого города от вашей стоянки на материке. Прогулка по Нижнему городу укладывается в короткую остановку, подъём наверх требует больше времени.','Сплануйте дорогу до воріт старого міста від стоянки на материку. Прогулянка Нижнім містом підходить для короткої зупинки, підйом нагору потребує більше часу.','Plan the walk to the old town gate from your mainland berth. The Lower Town fits a shorter visit, while the climb takes longer.')],
    ],
    sources: [['Visit Peloponnese · Sailing in Argolida','https://www.visitpeloponnese.com/en/prdct/sailing-argolida'],['Discover Greece · Peloponnese sailing','https://www.discovergreece.com/travel-ideas/best-of/6-sailing-destinations-around-peloponnese'],['Istion · Pickup locations','https://www.istion.com/company/about/offices']],
  },
  'north-aegean': {
    title: t('Север Эгейского моря: Халкидики и Тасос','Північ Егейського моря: Халкідіки й Тасос','North Aegean sailing: Halkidiki and Thasos'),
    lead: t('Два района для отдельной недели. Ситония для маршрута вдоль полуострова, Кавала и Керамоти для подхода к Тасосу.','Два райони для окремого тижня. Сітонія для маршруту вздовж півострова, Кавала й Керамоті для підходу до Тасосу.','Two areas for separate sailing weeks. Sithonia for the peninsula coast, Kavala and Keramoti for Thasos.'),
    base: [
      [t('Ситония из Салоник','Сітонія із Салонік','Sithonia from Thessaloniki'),t('Если оператор встречает в Никити или Неос-Мармарасе, планируйте сухопутный трансфер из аэропорта Салоник (SKG). Уточните конкретный порт и офис.','Якщо оператор зустрічає в Нікіті або Неос-Мармарасі, сплануйте трансфер суходолом з аеропорту Салонік (SKG). Уточніть конкретний порт і офіс.','For a handover in Nikiti or Neos Marmaras, plan a road transfer from Thessaloniki Airport (SKG). Confirm the port and office.')],
      [t('Кавала или Керамоти','Кавала або Керамоті','Kavala or Keramoti'),t('Выберите по месту приёмки. Для пассажирской поездки на Тасос проверьте отдельно, откуда отправляется нужный паром.','Виберіть за місцем приймання. Для пасажирської поїздки на Тасос окремо перевірте, звідки відправляється потрібний пором.','Choose by handover location. For a passenger trip to Thasos, check the departure port of the sailing you want.')],
    ],
    choices: [
      [t('Западная Ситония','Західна Сітонія','Western Sithonia'),t('Из Никити сравните Неос-Мармарас для остановки в городе и Порто-Куфо ближе к южной оконечности. Дальний обход полуострова планируйте отдельным выходом.','З Нікіті порівняйте Неос-Мармарас для зупинки в місті й Порто-Куфо ближче до південного краю. Далекий обхід півострова сплануйте як окремий вихід.','From Nikiti, compare Neos Marmaras for a town stop and Porto Koufo near the southern tip. Plan a full rounding of the peninsula separately.')],
      [t('Тасос из района Кавалы','Тасос із району Кавали','Thasos from the Kavala area'),t('Лименас подходит как береговая цель на севере Тасоса. Если идёте на своей яхте, до выхода проверьте доступность мест и движение паромов у обоих берегов.','Ліменас підійде як берегова ціль на півночі Тасосу. Якщо йдете на яхті, перед виходом уточніть доступність місць і поромний рух біля обох берегів.','Limenas is a shore destination on northern Thasos. If taking the yacht, check berthing and ferry traffic on both sides before leaving.')],
    ],
    decision: t('При плотном графике выбирайте Ситонию или Тасос на одну неделю. Переход между районами требует отдельного окна и запаса на обратный ход.','Якщо графік щільний, вибирайте Сітонію або Тасос на один тиждень. Перехід між районами потребує окремого вікна й запасу на повернення.','On a tight schedule, choose Sithonia or Thasos for the week. The passage between them needs its own weather window and time to get back.'),
    points: [
      [t('Никити','Нікіті','Nikiti'),t('Старт на западном берегу Ситонии','Старт на західному березі Сітонії','Base on western Sithonia')],
      [t('Неос-Мармарас','Неос-Мармарас','Neos Marmaras'),t('Портовый город на Ситонии','Портове місто на Сітонії','Port town on Sithonia')],
      [t('Порто-Куфо','Порто-Куфо','Porto Koufo'),t('Бухта у южной части Ситонии','Бухта біля півдня Сітонії','Bay in southern Sithonia')],
      [t('Кавала','Кавала','Kavala'),t('Городской порт под старым кварталом','Міський порт під старим кварталом','Town port below the old quarter')],
      [t('Керамоти','Керамоті','Keramoti'),t('Паромное сообщение с Тасосом','Поромне сполучення з Тасосом','Ferry connection to Thasos')],
      [t('Лименас','Ліменас','Limenas'),t('Порт на северной стороне Тасоса','Порт на північному боці Тасосу','Port on northern Thasos')],
    ],
    shore: [
      [t('Кавала · Панагия','Кавала · Панагія','Kavala · Panagia'),t('От городского порта идите в старый квартал Панагия. Подъём к крепости оставьте на отдельную часть прогулки.','Від міського порту йдіть до старого кварталу Панагія. Підйом до фортеці залиште на окрему частину прогулянки.','Walk from the city port into the old Panagia quarter. Allow extra time for the climb to the fortress.')],
      [t('Тасос · античный Лименас','Тасос · античний Ліменас','Thasos · ancient Limenas'),t('После набережной посмотрите античную агору в Лименасе. Проверьте часы посещения археологических объектов накануне.','Після набережної огляньте античну агору в Ліменасі. Напередодні перевірте години відвідування археологічних об’єктів.','After the waterfront, see the ancient agora in Limenas. Check archaeological site opening hours before going.')],
    ],
    sources: [['Visit Halkidiki · Sailing','https://www.visit-halkidiki.gr/what-to-do/nautical/'],['Visit North Greece · Sailing','https://visitnorthgreece.com/en/sailing'],['Visit Greece · North Aegean','https://www.visitgreece.gr/en/mainland/north-aegean-islands'],['Thessaloniki Airport','https://www.skg-airport.gr/en']],
  },
  crete: {
    title: t('Северное побережье Крита под парусом','Північне узбережжя Криту під вітрилами','Sailing the north coast of Crete'),
    lead: t('Ханья и Ретимно на западе, Ираклион и залив Мирабелло на востоке. Как выбрать один участок побережья и оставить время на сушу.','Ханья й Ретимно на заході, Іракліон і затока Мірабелло на сході. Як вибрати одну ділянку узбережжя й залишити час на суходіл.','Chania and Rethymno in the west, Heraklion and Mirabello Bay in the east. Choose one stretch of coast and leave time ashore.'),
    base: [
      [t('Ханья и Суда','Ханья й Суда','Chania and Souda'),t('Старый порт Ханьи и паромный порт Суда — разные точки. Просите геометку места встречи у оператора. Для прилёта на запад проверьте рейсы в Ханью (CHQ).','Старий порт Ханьї та поромний порт Суда — різні точки. Попросіть в оператора геомітку зустрічі. Для прильоту на захід перевірте рейси до Ханьї (CHQ).','Chania’s old harbour and the Souda ferry port are separate places. Ask for the operator’s meeting pin. Look at flights to Chania (CHQ) for a western start.')],
      [t('Ираклион и Агиос-Николаос','Іракліон і Агіос-Ніколаос','Heraklion and Agios Nikolaos'),t('Если приёмка в Агиос-Николаосе, заложите трансфер от аэропорта Ираклиона (HER) и уточните, где в марине встречают экипаж.','Якщо приймання в Агіос-Ніколаосі, закладіть трансфер з аеропорту Іракліона (HER) й уточніть місце зустрічі в марині.','If handover is in Agios Nikolaos, allow for the transfer from Heraklion Airport (HER) and confirm where the crew meets in the marina.')],
    ],
    choices: [
      [t('Запад · Ханья и Ретимно','Захід · Ханья й Ретимно','West · Chania and Rethymno'),t('Для короткой поездки сделайте Ханью береговой точкой, а Ретимно отдельной остановкой только при подходящих условиях и подтверждённом месте.','Для короткої подорожі оберіть Ханью береговою точкою, а Ретимно додавайте як окрему зупинку за відповідних умов і підтвердженого місця.','For a short break, make Chania your shore destination. Add Rethymno as a separate stop when conditions suit and a berth is confirmed.')],
      [t('Восток · залив Мирабелло','Схід · затока Мірабелло','East · Mirabello Bay'),t('От Агиос-Николаоса планируйте день вокруг Элунды. Спиналонгу удобно посетить на местном катере с берега. Остров Дия у Ираклиона рассмотрите как отдельную поездку при своём старте.','Від Агіос-Ніколаоса сплануйте день біля Елунди. Спіналонгу зручно відвідати місцевим катером із берега. Острів Дія біля Іракліона розгляньте як окрему поїздку від своєї бази.','From Agios Nikolaos, plan a day around Elounda. Visit Spinalonga by local boat from shore. Treat Dia off Heraklion as a separate excursion from that area.')],
    ],
    decision: t('Северные условия проверяйте для конкретного участка берега. При короткой поездке оставьте один район и не привязывайте возвращение в марину к утреннему вылету.','Північні умови перевіряйте для конкретної ділянки берега. Для короткої поїздки залиште один район і відокремте повернення в марину від ранкового вильоту.','Check northerly conditions for your particular stretch of coast. For a short trip, choose one area and keep handback clear of a morning flight.'),
    points: [
      [t('Ханья','Ханья','Chania'),t('Венецианская гавань старого города','Венеційська гавань старого міста','Venetian harbour in the old town')],
      [t('Ретимно','Ретимно','Rethymno'),t('Гавань у старого города и крепости','Гавань біля старого міста й фортеці','Harbour by the old town and fortress')],
      [t('Ираклион','Іракліон','Heraklion'),t('Старый порт и крепость Кулес','Старий порт і фортеця Кулес','Old harbour and Koules fortress')],
      [t('Дия','Дія','Dia'),t('Остров к северу от Ираклиона','Острів на північ від Іракліона','Island north of Heraklion')],
      [t('Элунда','Елунда','Elounda'),t('Береговая остановка в заливе Мирабелло','Берегова зупинка в затоці Мірабелло','Shore stop in Mirabello Bay')],
      [t('Агиос-Николаос','Агіос-Ніколаос','Agios Nikolaos'),t('Марина у города','Марина біля міста','Town marina')],
    ],
    shore: [
      [t('Ханья · маяк и верфи','Ханья · маяк і верфі','Chania · lighthouse and shipyards'),t('Пройдите от старой гавани вдоль венецианских верфей к молу. На короткой прогулке развернитесь у верфей.','Пройдіть від старої гавані вздовж венеційських верфей до молу. Для короткої прогулянки поверніть назад біля верфей.','Walk from the old harbour past the Venetian shipyards towards the breakwater. Turn back at the shipyards if time is short.')],
      [t('Элунда · Спиналонга','Елунда · Спіналонга','Elounda · Spinalonga'),t('Проверьте отправление местного катера, время последнего возврата и часы посещения острова. Считайте этот выезд отдельно от времени на воде.','Перевірте відправлення місцевого катера, час останнього повернення й години відвідування острова. Рахуйте цей виїзд окремо від часу на яхті.','Check the local boat departure, last return and island opening hours. Allow for this trip separately from the sailing plan.')],
    ],
    sources: [['Visit Agios Nikolaos · Sailing','https://www.agiosnikolaoscrete.com/experiences/activities/sailing/'],['Heraklion Port Authority','https://portheraklion.gr/images/Port_of_Candia_WEB_2026_1.pdf'],['Chania Airport','https://www.chq-airport.gr/en'],['Visit Greece · Crete','https://www.visitgreece.gr/en/islands/crete']],
  },
} satisfies Record<string, RegionalCopy>;

export type GreeceRegionId = keyof typeof greeceRegions;
export const greeceRegionIds = Object.keys(greeceRegions) as GreeceRegionId[];
export const greeceSailingPath = (locale: PilotLocale, id?: GreeceRegionId) =>
  `/${locale}/greece-sailing/${id ? id + '/' : ''}`;
export const greeceSailingTitle = { ru: 'Яхтенные регионы Греции', ua: 'Яхтові регіони Греції', en: 'Sailing regions of Greece' };

export const featuredGreeceRegions: readonly string[] = ['saronic', 'south-ionian', 'cyclades'];

const regionNames = {
  'north-ionian': t('Северные Ионические острова', 'Північні Іонічні острови', 'North Ionian Islands'),
  'south-ionian': t('Южные Ионические острова', 'Південні Іонічні острови', 'South Ionian Islands'),
  cyclades: t('Киклады', 'Кіклади', 'Cyclades'),
  dodecanese: t('Додеканес', 'Додеканес', 'Dodecanese'),
  sporades: t('Северные Спорады', 'Північні Споради', 'Northern Sporades'),
  'argolic-gulf': t('Арголический залив', 'Арголічна затока', 'Argolic Gulf'),
  'north-aegean': t('Халкидики и Тасос', 'Халкідіки й Тасос', 'Halkidiki and Thasos'),
  crete: t('Северный Крит', 'Північний Крит', 'North Crete'),
} satisfies Record<GreeceRegionId, Copy>;

export function greeceGuideCards(locale: PilotLocale) {
  const language = locales.indexOf(locale);
  const saronic = t('Саронический залив', 'Саронічна затока', 'Saronic Gulf')[language];
  return [
    {
      id: 'saronic' as const,
      href: hrefFor('gulf', locale),
      title: saronic,
      navTitle: saronic,
      photoId: 'saronic-coast' as const,
      lead: t(
        'Старт из Афин, три острова и маршрут с возвращением в Алимос.',
        'Старт з Афін, три острови й маршрут із поверненням до Алімоса.',
        'Start in Athens, visit three islands and return to Alimos.',
      )[language],
    },
    ...greeceRegionIds.map(id => ({
      id,
      href: greeceSailingPath(locale, id),
      title: greeceRegions[id].title[language],
      navTitle: regionNames[id][language],
      photoId: `greece-${id}` as const,
      lead: greeceRegions[id].lead[language],
    })),
  ];
}

export function greeceRegionLinks(locale: PilotLocale) {
  return greeceGuideCards(locale).map(({ href, title }) => ({ href, title }));
}
