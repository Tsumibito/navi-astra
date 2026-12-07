import type { GreeceRegionId } from './greece-regions';
import type { GeoPhotoId } from './saronic-photos';

type Copy = [ru: string, ua: string, en: string];
type Stop = {
  point: number;
  photo: GeoPhotoId;
  shore: Copy;
  harbour: Copy;
  port: [label: string, url: string];
  anchorage: [name: string, context: Copy, source: string];
};
type Reference = {
  stops: [Stop, Stop];
  gallery: GeoPhotoId[];
  weather: [spring: Copy, summer: Copy, autumn: Copy, winter: Copy];
};
const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];

export const greeceReference = {
  'north-ionian': {
    stops: [
      {
        point: 0, photo: 'greece-gouvia-marina',
        shore: t('Гувья удобна для приёмки. За улицами старого Корфу и видом с крепости выделите отдельный выезд.', 'Гувія зручна для приймання яхти. На вулиці старого Корфу й краєвид із фортеці виділіть окрему поїздку.', 'Use Gouvia for handover. Allow a separate trip for Corfu Old Town and the views from the fortress.'),
        harbour: t('У марины есть причалы, судоремонт и офисы чартерных компаний. На схеме отмечены входы с суши и буквенные секции понтонов.', 'У марині є причали, судноремонт і офіси чартерних компаній. Схема показує входи із суходолу й літерні секції понтонів.', 'The marina has berths, boatyard services and charter offices. The plan shows road entrances and lettered dock sections.'),
        port: ['Gouvia Marina · Minas Yachting', 'https://minas-yachting.com/wp-content/uploads/2025/04/Base-information-1.pdf#page=2'],
        anchorage: ['Gouvia Bay', t('В бухте есть отдельная якорная акватория. Уточните у марины, где оставлять проход свободным.', 'У бухті є окрема якірна акваторія. Уточніть у марині, де потрібно залишати вільний прохід.', 'The bay has a separate anchoring area. Ask the marina which approaches need to remain clear.'), 'https://sea-seek.com/ebook/Ionian_Sea.pdf#page=138'],
      },
      {
        point: 4, photo: 'greece-gaios-town',
        shore: t('Гайос тянется вдоль узкой гавани. От причала виден зелёный островок Айос-Николаос, а за набережной начинается площадь.', 'Гайос тягнеться вздовж вузької гавані. З причалу видно зелений острівець Айос-Ніколаос, а за набережною починається площа.', 'Gaios wraps around a narrow harbour. The green islet of Agios Nikolaos is visible from the quay, and the town square is just behind the waterfront.'),
        harbour: t('Главная остановка на Паксосе для прогулки и снабжения. При выборе причала уточните, где швартуются гостевые яхты и где принимают паромы.', 'Головна зупинка на Паксосі для прогулянки й постачання. Уточніть, де швартуються гостьові яхти й де приймають пороми.', 'Paxos’s main stop for a town walk and supplies. Check which quay takes visitors and which serves the ferries.'),
        port: ['Visit Greece · Gaios', 'https://www.visitgreece.gr/en/mainland/greece/paxi'],
        anchorage: ['Lakka', t('Бухта на северном конце Паксоса даёт альтернативу городской набережной. Сверьте вход и направление зыби перед решением о ночёвке.', 'Бухта на північному краю Паксосу дає альтернативу міській набережній. Перед ночівлею звірте вхід і напрямок хвилі.', 'This bay at the north end of Paxos is an alternative to the town quay. Check the entrance and swell before deciding on an overnight stop.'), 'https://www.noonsite.com/place/greece/ionian/lakka-paxos/view/docking/'],
      },
    ],
    gallery: ['greece-corfu-old-town', 'greece-lakka-bay'],
    weather: [
      t('Весной оставляйте окно на переход между Корфу и Паксосом при смене погоды.', 'Навесні залишайте вікно на перехід між Корфу й Паксосом при зміні погоди.', 'In spring, allow a weather window for the crossing between Corfu and Paxos.'),
      t('Летом северо-западный маистро часто усиливается после полудня. Сравните условия утром и на час подхода к гавани.', 'Влітку північно-західний маїстро часто посилюється після полудня. Порівняйте ранкові умови з часом підходу до гавані.', 'In summer the northwesterly maistro often builds after midday. Compare morning conditions with the time of arrival.'),
      t('Осенью оставляйте запас на дождевые фронты. Не ставьте Паксос на последний день перед возвратом в Гувью.', 'Восени залишайте запас на дощові фронти. Заплануйте Паксос із запасом часу перед поверненням у Гувію.', 'In autumn, allow for rainy fronts. Schedule Paxos with time to spare before handback in Gouvia.'),
      t('Зимой мокрый сирокко и северо-восточные эпизоды могут поднимать волну. Выбирайте выход по морскому прогнозу.', 'Узимку вологий сироко й північно-східний вітер можуть підняти хвилю. Обирайте вихід за морським прогнозом.', 'In winter, wet sirocco and northeasterly episodes can bring waves. Plan departures around the marine forecast.'),
    ],
  },
  'south-ionian': {
    stops: [
      {
        point: 1, photo: 'greece-lefkas-marina',
        shore: t('Город Лефкас подходит для первого вечера на суше. От марины можно выйти к городским каналам и старым улицам.', 'Місто Лефкас підходить для першого вечора на суходолі. Від марини можна вийти до міських каналів і старих вулиць.', 'Lefkas town works for a first evening ashore, with canals and old streets within walking distance of the marina.'),
        harbour: t('Городская марина находится на восточной стороне Лефкаса. Нидри расположен дальше к югу. Сверьте базу, пирс и обслуживание у оператора.', 'Міська марина розташована на східному боці Лефкаса. Нідрі лежить далі на південь. Звірте базу, пірс і послуги з оператором.', 'The town marina is on the east side of Lefkas. Nidri is farther south. Confirm the base, berth and services with the operator.'),
        port: ['D-Marin Lefkas', 'https://www.d-marin.com/en/marinas/lefkas/'],
        anchorage: ['Sivota (Lefkada)', t('Бухта на юге Лефкады фигурирует в маршрутах как самостоятельная стоянка. Уточняйте ограничения и доступ в конкретный день.', 'Бухту на півдні Лефкади описують як окрему стоянку. Перевіряйте обмеження й доступ на конкретний день.', 'This bay in southern Lefkada is described as a stop in its own right. Check restrictions and access for your dates.'), 'https://www.ship-ohoi.com/en/articles/ionian-sailing-week-from-lefkada'],
      },
      {
        point: 5, photo: 'greece-vathy-waterfront',
        shore: t('В Вати дома стоят амфитеатром вокруг воды. Из гавани легко начать прогулку по набережной, а на тропу к Гидаки лучше отвести отдельное время.', 'У Ваті будинки стоять амфітеатром навколо води. Від гавані легко почати прогулянку набережною, а на стежку до Гідакі краще виділити окремий час.', 'Vathy’s houses wrap around the bay. Start with the waterfront and set aside more time for the Gidaki path.'),
        harbour: t('У Вати городская набережная в глубине залива. Муниципалитет советует заранее договариваться о воде и топливе с местными поставщиками.', 'У Ваті міська набережна в глибині затоки. Муніципалітет радить заздалегідь домовлятися про воду й пальне з місцевими постачальниками.', 'Vathy has a town quay at the head of the bay. The municipality explains how to arrange water and fuel with local suppliers.'),
        port: ['Ithaca Municipality · Sailing', 'https://www.ithaca.gr/en/home/sunrise-sunset/sailing-yachting/'],
        anchorage: ['Brosta Aetos', t('Муниципальный путеводитель указывает бухту рядом с Вати как якорный вариант. При северо-западном ветре отдельно учитывайте порывы в районе Вати.', 'Муніципальний путівник вказує бухту поблизу Ваті як якірний варіант. За північно-західного вітру окремо враховуйте пориви біля Ваті.', 'The municipal guide lists this bay near Vathy as an anchoring option. In a northwesterly, account for gusts around Vathy.'), 'https://www.ithaca.gr/en/home/sunrise-sunset/sailing-yachting/'],
      },
    ],
    gallery: ['greece-fiskardo-harbour'],
    weather: [
      t('Весной держите короткий круг по восточной Лефкаде на случай неустойчивого прогноза.', 'Навесні тримайте коротке коло вздовж східної Лефкади на випадок нестійкого прогнозу.', 'In spring, keep a short circuit along eastern Lefkada in reserve for unsettled weather.'),
      t('Летний маистро часто прибавляет после обеда. Для Итаки проверьте порывы у берега и условия к вечеру.', 'Літній маїстро часто посилюється після обіду. Для Ітаки перевірте пориви біля берега й вечірні умови.', 'The summer maistro often builds after lunch. Check near-shore gusts and evening conditions for Ithaca.'),
      t('Осенью оставьте день на перенос перехода. Если прогноз ухудшается, держите Меганиси последней дальней точкой.', 'Восени залиште день на перенесення переходу. Якщо прогноз погіршується, залиште Меганісі найдальшою точкою.', 'In autumn, allow a day to move a passage. Keep Meganisi as the farthest stop if the forecast deteriorates.'),
      t('Зимой южные и северо-восточные эпизоды отличаются от летнего бриза. Уточняйте работу баз и прогноз на конкретный участок.', 'Узимку південні й північно-східні епізоди відрізняються від літнього бризу. Уточнюйте роботу баз і прогноз на конкретну ділянку.', 'Winter southerlies and northeasterlies differ from the summer breeze. Check base opening and the forecast for your stretch of water.'),
    ],
  },
  cyclades: {
    stops: [
      {
        point: 0, photo: 'greece-lavrio-harbour',
        shore: t('Лаврион — рабочий порт у города. Вечер до приёмки удобно совместить с набережной, а мыс Сунион оставить на отдельную поездку.', 'Лавріон — робочий порт біля міста. Вечір перед прийманням можна провести на набережній, а мис Суніон залишити на окрему поїздку.', 'Lavrio is a working port beside town. Take a waterfront walk before handover and set aside a separate trip for Cape Sounion.'),
        harbour: t('Уточняйте, указан ли городской порт или Olympic Marine южнее. У них разные подъезды и места встречи.', 'Уточнюйте, чи вказано міський порт, чи Olympic Marine південніше. У них різні під’їзди й місця зустрічі.', 'Check whether you are meeting at the town port or at Olympic Marine farther south. They have separate road approaches.'),
        port: ['ND Sails · Lavrio Port base', 'https://www.ndsails.com/base-information'],
        anchorage: ['Ormos Sounion', t('Бухта под мысом Сунион — отдельная остановка у берега Аттики. Условия сверяйте по направлению ветра и волны у мыса.', 'Бухта під мисом Суніон — окрема зупинка біля Аттики. Умови звіряйте за напрямком вітру та хвилі біля мису.', 'The bay below Cape Sounion is a separate stop on the Attica coast. Check conditions around the cape in the forecast wind and swell.'), 'https://www.noonsite.com/place/greece/saronic-gulf/sounion-lavrio/view/docking/'],
      },
      {
        point: 4, photo: 'greece-parikia-waterfront',
        shore: t('Белые дома Парикии стоят прямо за набережной. От гавани можно пройти к старым переулкам и Панагии Экатонтапилиани.', 'Білі будинки Парикії стоять одразу за набережною. Від гавані можна пройти до старих провулків і Панагії Екатонтапіліані.', 'Parikia’s white houses sit just behind the quay. Walk from the harbour into the old lanes and to Panagia Ekatontapiliani.'),
        harbour: t('Парикия совмещает городской порт и паромный терминал. Уточните точку приёмки яхты и держите паромный причал в плане как отдельное место.', 'Парикія поєднує міський порт і поромний термінал. Уточніть місце приймання яхти й позначте поромний причал окремо.', 'Parikia combines a town port and a ferry terminal. Confirm where to meet the yacht and keep the ferry quay as a separate point in the plan.'),
        port: ['Imagine Paros · Ports and marinas', 'https://imagine.paros.gr/en/gettingtoparos/ports-aiport.html'],
        anchorage: ['Naoussa Bay', t('Бухта Наусы находится на северном берегу Пароса, отдельно от Парикии. Сверьте условия при фактическом направлении мельтеми.', 'Бухта Науси на північному березі Пароса, окремо від Парикії. Звірте умови за фактичного напрямку мельтемі.', 'Naoussa Bay is on the north coast of Paros, separate from Parikia. Check the conditions under the actual meltemi direction.'), 'https://imagine.paros.gr/en/gettingtoparos/ports-aiport.html'],
      },
    ],
    gallery: ['greece-kea-korissia'],
    weather: [
      t('Весной условия меняются от тихих окон до северных эпизодов. Оставляйте резерв на выход из Лавриона и обратно.', 'Навесні умови змінюються від тихих вікон до північних епізодів. Залишайте запас на вихід із Лавріона й назад.', 'Spring can alternate between quiet windows and northerly spells. Keep a buffer for both directions from Lavrio.'),
      t('В июле и августе мельтеми обычно сильнее. Сверяйте открытые переходы, волну и обратный курс отдельно.', 'У липні й серпні мельтемі зазвичай сильніше. Окремо звіряйте відкриті переходи, хвилю й зворотний курс.', 'The meltemi is usually stronger in July and August. Check exposed legs, waves and the return course separately.'),
      t('Осенью летний режим ослабевает. Держите запас на ветер с другого направления и сокращение светового дня.', 'Восени літній режим слабшає. Залишайте запас на вітер з іншого напрямку й коротший світловий день.', 'The summer pattern eases in autumn. Allow for wind from a different direction and shorter days.'),
      t('Зимой на открытых участках Эгейского моря бывают штормовые условия. Проверяйте предупреждения до выхода с базы.', 'Узимку на відкритих ділянках Егейського моря бувають штормові умови. Перевіряйте попередження до виходу з бази.', 'Exposed Aegean passages can see storm conditions in winter. Check warnings before leaving the base.'),
    ],
  },
  dodecanese: {
    stops: [
      {
        point: 0, photo: 'greece-kos-marina',
        shore: t('На фото городская гавань Мандраки. От неё можно пройти вдоль воды к крепости Нератзия. Яхтенная марина расположена восточнее.', 'На фото міська гавань Мандракі. Від неї можна пройти вздовж води до фортеці Нератзія. Яхтова марина розташована східніше.', 'The photo shows the town harbour of Mandraki. Walk along the waterfront towards Neratzia Castle. The yacht marina is farther east.'),
        harbour: t('В Kos Marina опубликованы услуги и контакты. Сверьте место передачи яхты, если команда прибывает паромом в городской порт.', 'Kos Marina публікує послуги й контакти. Звірте місце передачі яхти, якщо команда прибуває поромом у міський порт.', 'Kos Marina publishes its services and contacts. Check the yacht handover point if your crew arrive at the town ferry port.'),
        port: ['Kos Island Marina', 'https://kosmarina.gr/'],
        anchorage: ['Vathy, Pserimos', t('На соседнем острове Псеримос выделяют бухту Вати. Она открыта восточным ветрам. Это отдельный переход от Коса.', 'На сусідньому Псерімосі виділяють бухту Ваті. Вона відкрита східним вітрам. Це окремий перехід від Коса.', 'Vathy on nearby Pserimos is open to easterlies. It takes a separate passage from Kos.'), 'https://sailingissues.com/greekislands/leros.html'],
      },
      {
        point: 5, photo: 'greece-symi-yahts',
        shore: t('Ялос окружён цветными домами, а лестница Кали Страта ведёт в верхний город. Для короткой остановки хватит прогулки вдоль воды.', 'Ялос оточений кольоровими будинками, а сходи Калі Страта ведуть до верхнього міста. Для короткої зупинки вистачить прогулянки вздовж води.', 'Gialos is ringed with colourful houses, and the Kali Strata leads up to the old town. Stay along the water for a short visit.'),
        harbour: t('Ялос — городская гавань с паромами и местными судами. Перед заходом уточняйте, какое место выделяют гостевым яхтам.', 'Ялос — міська гавань із поромами й місцевими суднами. Перед заходом уточнюйте, де виділяють місце гостьовим яхтам.', 'Gialos is a town harbour shared with ferries and local craft. Check where visiting yachts are being directed before arrival.'),
        port: ['Visit Symi · Island guide', 'https://visitsymi.gr/wp-content/uploads/2022/04/Symi-Brochure.pdf'],
        anchorage: ['Pedi', t('Педи на восточном берегу Сими — отдельная бухта вне Ялоса. Проверяйте актуальные места, условия и ограничения перед ночёвкой.', 'Педі на східному березі Сімі — окрема бухта за межами Ялоса. Перед ночівлею перевіряйте доступні місця, умови й обмеження.', 'Pedi on east Symi is a separate bay from Gialos. Check current berthing, conditions and restrictions before staying overnight.'), 'https://sailingissues.com/greekislands/simi.html'],
      },
    ],
    gallery: ['greece-patmos-skala'],
    weather: [
      t('Весной закладывайте запас на обратный ход между Косом и соседними островами.', 'Навесні залишайте запас на повернення між Косом і сусідніми островами.', 'In spring, keep time in reserve for the return between Kos and the neighbouring islands.'),
      t('Летний северный ветер заметнее на открытых северных переходах. У Родоса и между островами сверяйте местное направление.', 'Літній північний вітер помітніший на відкритих північних переходах. Біля Родосу й між островами звіряйте місцевий напрямок.', 'Summer northerlies matter on exposed northern legs. Check the local direction near Rhodes and between islands.'),
      t('Осенью выделяйте отдельный день для возврата на Кос или Родос. Следите за волной, оставшейся после смены ветра.', 'Восени виділіть окремий день на повернення до Коса чи Родосу. Зважайте на хвилю, що лишилася після зміни вітру.', 'Keep a separate day for the return to Kos or Rhodes in autumn. Watch for swell left after a change of wind.'),
      t('Зимой оставляйте план гибким. Сверяйте открытое море, местные предупреждения и доступность услуг в порту.', 'Узимку залишайте план гнучким. Звіряйте умови у відкритому морі, місцеві попередження й портові послуги.', 'Keep winter plans flexible. Check offshore conditions, local warnings and port services.'),
    ],
  },
  sporades: {
    stops: [
      {
        point: 2, photo: 'greece-skiathos-harbour',
        shore: t('Старый порт Скиатоса расположен у полуострова Бурдзи. Это короткий вечерний выход на берег перед приёмкой.', 'Старий порт Скіатоса розташований біля півострова Бурдзі. Це коротка вечірня прогулянка перед прийманням яхти.', 'Skiathos Old Port sits beside the Bourtzi peninsula. It makes a short evening walk before handover.'),
        harbour: t('Портовая служба публикует участки набережной для разных судов. Получите точный номер или геометку секции у чартерной базы.', 'Портова служба публікує ділянки набережної для різних суден. Отримайте точний номер або геомітку секції у чартерної бази.', 'The port authority lists sections of the waterfront for different vessels. Ask the charter base for its exact section or pin.'),
        port: ['Skiathos Port Authority · Central Port', 'https://skiathosport.gr/en/central-port-of-skiathos/'],
        anchorage: ['Koukounaries', t('Песчаная бухта на юго-западе Скиатоса. В сезон сверяйте зону купания и южную волну.', 'Піщана бухта на південному заході Скіатоса. У сезон звіряйте зону купання та південну хвилю.', 'A sandy bay on southwest Skiathos. In season, check the swimming area and southerly swell.'), 'https://sailgreeceguide.com/sporades/skiathos/'],
      },
      {
        point: 4, photo: 'greece-skopelos-town',
        shore: t('Белые дома Скопелоса поднимаются ярусами от гавани. Оставьте время пройти от причалов к верхним улочкам.', 'Білі будинки Скопелоса піднімаються ярусами від гавані. Залиште час пройти від причалів до верхніх вуличок.', 'White houses climb in tiers above Skopelos harbour. Leave time to walk from the quay up into the narrow streets.'),
        harbour: t('Городской порт подходит для прогулки в Хору. Альтернативный порт Лутраки находится под деревней Глосса на другой стороне острова.', 'Міський порт зручний для прогулянки до Хори. Альтернативний порт Лутракі розташований під селом Глосса на іншому боці острова.', 'The town port works for visiting Chora. Loutraki is a separate harbour below Glossa on the other side of the island.'),
        port: ['Skopelos Port Authority', 'https://skopelosports.gr/en/'],
        anchorage: ['Panormos', t('Западная бухта Скопелоса, отдельная от городского порта. Оцените ветер и место для безопасного разворота до решения о ночёвке.', 'Західна бухта Скопелоса, окрема від міського порту. Перед ночівлею оцініть вітер і місце для безпечного розвороту.', 'A west-coast bay away from the town harbour. Check the wind and available swinging room before considering an overnight stop.'), 'https://skopelos.gr/en/activities/sailing/'],
      },
    ],
    gallery: ['greece-sporades-cove'],
    weather: [
      t('Весной залив Пагаситикос оставляет вариант сократить неделю при неустойчивой погоде у островов.', 'Навесні затока Пагасітікос лишає можливість скоротити тиждень, якщо біля островів нестійка погода.', 'In spring, the Pagasetic Gulf offers a shorter plan if conditions around the islands are unsettled.'),
      t('Летом на внешней стороне Спорад действуют северные ветра. Сравните прогноз у разных берегов Скопелоса и в проливах.', 'Влітку на зовнішньому боці Спорад діють північні вітри. Порівняйте прогноз біля різних берегів Скопелоса й у протоках.', 'In summer, northerlies affect the outer Sporades. Compare forecasts for both coasts of Skopelos and the straits.'),
      t('Осенью оставляйте окно для обратного входа в Пагаситикос. Перепланируйте дальнюю часть морского парка при смене погоды.', 'Восени залишайте вікно для повернення в Пагасітікос. Переплануйте далеку частину морського парку, якщо погода змінюється.', 'In autumn, keep a window for re-entering the Pagasetic. Reconsider the outlying marine park if the weather changes.'),
      t('Зимой выходы между островами зависят от ветра и волнения за пределами залива. Проверяйте портовые предупреждения.', 'Узимку виходи між островами залежать від вітру й хвиль за межами затоки. Перевіряйте портові попередження.', 'Winter inter-island passages depend on wind and sea state outside the gulf. Check port warnings.'),
    ],
  },
  'argolic-gulf': {
    stops: [
      {
        point: 0, photo: 'greece-nafplio-waterfront',
        shore: t('Вид на крепость Бурдзи появляется уже с набережной. До площади Синтагма можно дойти от порта, а на Паламиди стоит выделить отдельный подъём.', 'Краєвид на фортецю Бурдзі відкривається вже з набережної. До площі Синтагма можна дійти від порту, а на Паламіді варто виділити окремий підйом.', 'You can see Bourtzi Fortress from the waterfront. Walk from the port to Syntagma Square and allow extra time for the climb to Palamidi.'),
        harbour: t('Причалы лежат у старого города. Сверьте у портовой службы гостевой участок и график приёма судов для выбранного дня.', 'Причали розташовані біля старого міста. Звірте з портовою службою гостьову ділянку й графік приймання суден на вибраний день.', 'The quays are next to the old town. Confirm the visitor section and arrival arrangements with the port authority.'),
        port: ['Nafplio Municipal Port Fund', 'https://www.portofnafplio.gr/limenikes-egkatastaseis/limani-nafpliou/'],
        anchorage: ['Karathona', t('Пляжная бухта к югу от Нафплиона. При выборе остановки проверьте зону купания и степень укрытия при ожидаемом ветре.', 'Пляжна бухта на південь від Нафпліона. Вибираючи зупинку, перевірте зону купання й захист за очікуваного вітру.', 'A beach bay south of Nafplio. Check the swimming area and its exposure to the expected wind.'), 'https://grecosailor.com/skippers/the-saronic-eastern-peloponnese/nafplio/'],
      },
      {
        point: 3, photo: 'greece-porto-heli',
        shore: t('Порто-Хели расположен у глубокой врезанной бухты. Для прогулки по городу удобно выйти к набережной; Спецес — отдельная береговая остановка.', 'Порто-Хелі розташоване біля глибоко врізаної бухти. Для прогулянки містом зручно вийти на набережну, а Спецес залишити окремою зупинкою.', 'Porto Heli sits beside a deeply indented bay. Walk the town waterfront and treat Spetses as a separate shore stop.'),
        harbour: t('У Marina Porto Heli есть собственные понтоны. Оператор публикует порядок разового захода и условия швартовки.', 'У Marina Porto Heli є власні понтони. Оператор публікує порядок разового заходу й умови швартування.', 'Marina Porto Heli has its own pontoons. The operator publishes arrangements for visiting yachts and berthing.'),
        port: ['Marina Porto Heli · Daily moorings', 'https://marinaportoheli.gr/en/daily-moorings-marina-porto-heli/'],
        anchorage: ['Porto Heli Bay', t('Путеводители описывают якорные варианты в бухте. Места сверяйте с границами марины, местными ограничениями и движением в бухте.', 'Путівники описують якірні варіанти в бухті. Місця звіряйте з межами марини, місцевими обмеженнями й рухом у бухті.', 'Pilot guides describe anchoring options in the bay. Check marina limits, local restrictions and traffic.'), 'https://www.discovergreece.com/travel-ideas/best-of/6-sailing-destinations-around-peloponnese'],
      },
    ],
    gallery: ['greece-spetses-old-harbour'],
    weather: [
      t('Весной считайте время внутри залива отдельно от открытого участка до Монемвасии.', 'Навесні рахуйте час у затоці окремо від відкритого відрізка до Монемвасії.', 'In spring, plan time inside the gulf separately from the exposed stretch to Monemvasia.'),
      t('Летом ветер внутри залива и вдоль восточного берега может различаться. Прогноз на выход к открытому берегу смотрите отдельно.', 'Влітку вітер у затоці й уздовж східного берега може відрізнятися. Прогноз на вихід до відкритого узбережжя перевіряйте окремо.', 'Summer wind inside the gulf can differ from the east coast. Check a separate forecast for the exposed coastal leg.'),
      t('Осенью при южных эпизодах оставьте запас на подходы к открытым бухтам. Подготовьте вариант с возвратом в пределах залива.', 'Восени за південного вітру залиште запас на підходи до відкритих бухт. Підготуйте варіант із поверненням у межах затоки.', 'In autumn southerlies, allow extra time for exposed bays. Keep a return option within the gulf.'),
      t('Зимой планируйте короткие выходы по прогнозу. Южный ветер и волна могут менять условия вдоль восточного Пелопоннеса.', 'Узимку плануйте короткі виходи за прогнозом. Південний вітер і хвиля можуть змінювати умови вздовж східного Пелопоннесу.', 'Use the forecast for short winter outings. Southerlies and swell can change conditions along the eastern Peloponnese.'),
    ],
  },
  'north-aegean': {
    stops: [
      {
        point: 0, photo: 'greece-nikiti-harbour',
        shore: t('От гавани Никити начинается прогулка вдоль воды. Старое село расположено выше, ему лучше посвятить отдельный выход с яхты.', 'Від гавані Нікіті починається прогулянка вздовж води. Старе село розташоване вище, йому краще присвятити окремий вихід з яхти.', 'Start a waterfront walk from Nikiti’s harbour. The old village is uphill and worth a separate walk.'),
        harbour: t('Никити находится на западной стороне Ситонии. Уточните место передачи яхты в порту и отдельно сверяйте места для гостей.', 'Нікіті лежить на західному боці Сітонії. Уточніть місце передачі яхти в порту й окремо перевірте гостьові місця.', 'Nikiti sits on western Sithonia. Confirm the port handover point and check visitor berths separately.'),
        port: ['Visit Halkidiki · Sailing from Nikiti', 'https://www.visit-halkidiki.gr/what-to-do/nautical/'],
        anchorage: ['Porto Koufo', t('Глубоко врезанная бухта у южной оконечности Ситонии. Идти к ней нужно отдельным переходом от Никити; сверяйте места и местные ограничения.', 'Глибоко врізана бухта біля південного краю Сітонії. До неї потрібен окремий перехід від Нікіті. Звіряйте місця й місцеві обмеження.', 'A deeply indented bay near southern Sithonia. It is a separate passage from Nikiti; check berthing and local restrictions.'), 'https://albatross-sailing.gr/itineraries/cruise-around-the-peninsula-of-chalkidiki/'],
      },
      {
        point: 3, photo: 'greece-kavala-town',
        shore: t('Из порта Кавалы видно, как старый квартал Панагия поднимается к крепости. Начните с набережной, на подъём выделите отдельное время.', 'З порту Кавали видно, як старий квартал Панагія піднімається до фортеці. Почніть із набережної й виділіть окремий час на підйом.', 'From Kavala harbour you can see the Panagia quarter rising to the fortress. Start at the waterfront and set aside time for the climb.'),
        harbour: t('Городской порт стоит у набережной. Если дальше планируете Тасос, проверьте отдельно паромные причалы и свой яхтенный переход.', 'Міський порт розташований біля набережної. Якщо далі плануєте Тасос, окремо перевірте поромні причали й свій яхтовий перехід.', 'The city port is on the waterfront. For Thasos, check ferry berths and your own yacht passage separately.'),
        port: ['Kavala Port Authority', 'https://www.portkavala.gr/'],
        anchorage: ['Nea Iraklitsa', t('Пляжная бухта к западу от Кавалы. При восточном ветре она открыта, а в сезон нужно учитывать зону купания.', 'Пляжна бухта на захід від Кавали. За східного вітру вона відкрита, а в сезон потрібно враховувати зону купання.', 'A beach bay west of Kavala. It is exposed to easterlies, and swimming areas need to be accounted for in season.'), 'https://sailnboat.com/blog/best-anchorages-in-the-northern-aegean-sea'],
      },
    ],
    gallery: ['greece-thasos-limenas'],
    weather: [
      t('Весной оставляйте запас на грозовые эпизоды, особенно если планируете пересечь залив между материком и Тасосом.', 'Навесні залишайте запас на грози, особливо якщо плануєте перетнути затоку між материком і Тасосом.', 'In spring, leave room for thunderstorms, particularly for a crossing from the mainland to Thasos.'),
      t('Летом в северной части Эгейского моря часто преобладают северо-восточные ветры. Сравнивайте прогноз для восточной и западной стороны Ситонии.', 'Влітку на півночі Егейського моря часто переважають північно-східні вітри. Порівнюйте прогноз для східного й західного боку Сітонії.', 'Northeasterlies often prevail in the North Aegean in summer. Compare forecast conditions on each side of Sithonia.'),
      t('Осенью держите материковый вариант на случай гроз или волны в проливе к Тасосу.', 'Восени тримайте материковий варіант на випадок гроз або хвилі в протоці до Тасосу.', 'In autumn, keep a mainland option if thunderstorms or swell affect the crossing to Thasos.'),
      t('Зимой сильные ветры и волна меняют возможность коротких выходов. Проверяйте местные предупреждения для своего залива.', 'Узимку сильні вітри й хвиля змінюють можливість коротких виходів. Перевіряйте місцеві попередження для своєї затоки.', 'Strong winter winds and waves can affect even short trips. Check local warnings for your bay.'),
    ],
  },
  crete: {
    stops: [
      {
        point: 0, photo: 'greece-chania-waterfront',
        shore: t('Каменные верфи, мол и маяк Ханьи видны с набережной. Прогулка вокруг старой гавани работает и как самостоятельный береговой день.', 'Кам’яні верфі, мол і маяк Ханьї видно з набережної. Прогулянка довкола старої гавані підходить і для окремого дня на березі.', 'You can see Chania’s stone shipyards, breakwater and lighthouse from the quay. A walk round the old harbour works as a shore day.'),
        harbour: t('Венецианская гавань Ханьи и паромная Суда находятся по разные стороны полуострова Акротири. При сильном северном ветре уточняйте условия захода.', 'Венеційська гавань Ханьї й поромна Суда розташовані по різні боки півострова Акротірі. За сильного північного вітру уточнюйте умови заходу.', 'Chania’s Venetian harbour and the Souda ferry port are on different sides of Akrotiri. Check entry conditions in strong northerlies.'),
        port: ['The Chania sailing guide · Old harbour', 'https://tranquilitymare.com/en/ultimate-sailing-guide-to-chania/'],
        anchorage: ['Marathi', t('Стоянка на южной стороне Акротири, в заливе Суда. До перехода уточняйте местные ограничения и границы закрытых зон.', 'Стоянка на південному боці Акротірі в затоці Суда. До переходу уточнюйте місцеві обмеження й межі закритих зон.', 'An anchorage on the south side of Akrotiri in Souda Bay. Check local restrictions and restricted-area limits before the passage.'), 'https://tranquilitymare.com/en/ultimate-sailing-guide-to-chania/'],
      },
      {
        point: 5, photo: 'greece-agios-nikolaos-marina',
        shore: t('Марина Агиос-Николаоса примыкает к городу. Пройдите вдоль берега к озеру Вулисмени, а на Элунду оставьте отдельную поездку.', 'Марина Агіос-Ніколаоса прилягає до міста. Пройдіться берегом до озера Вулісмені, а на Елунду залиште окрему поїздку.', 'Agios Nikolaos marina adjoins the town. Walk along the shore to Lake Voulismeni and plan Elounda as a separate trip.'),
        harbour: t('Марина публикует список услуг, контакты и схему размещения. Перед выходом уточните заправку и время следующего приёма.', 'Марина публікує список послуг, контакти й схему розміщення. Перед виходом уточніть заправку й час наступного приймання.', 'The marina publishes its services, contacts and layout. Confirm refuelling and arrival arrangements before leaving.'),
        port: ['Marina of Agios Nikolaos · Facilities', 'https://marinaofagiosnikolaos.gr/facilities/'],
        anchorage: ['Elounda / Spinalonga', t('Критская лоция описывает несколько якорных участков в районе Элунды. Для выбора сравните прогноз по заливу Мирабелло и условия в самой лагуне.', 'Критська лоція описує кілька якірних ділянок біля Елунди. Для вибору порівняйте прогноз у затоці Мірабелло й умови в самій лагуні.', 'The Crete pilot describes several anchoring areas near Elounda. Compare the Mirabello Bay forecast with conditions inside the lagoon.'), 'https://marinaofagiosnikolaos.gr/blog/wp-content/uploads/2019/12/crete_pilot_11_15.pdf#page=31'],
      },
    ],
    gallery: ['greece-elounda-spinalonga'],
    weather: [
      t('Весной выбирайте одну часть побережья и оставляйте отдельное окно на открытый переход к соседнему порту.', 'Навесні вибирайте одну частину узбережжя й залишайте окреме вікно на відкритий перехід до сусіднього порту.', 'In spring, choose one stretch of coast and leave a separate window for the exposed leg to the next port.'),
      t('На северном берегу летом местный бриз может усиливать северный ветер. Условия в Ханье и заливе Мирабелло смотрите отдельно.', 'На північному березі влітку місцевий бриз може посилювати північний вітер. Умови в Ханьї та затоці Мірабелло перевіряйте окремо.', 'The summer sea breeze can reinforce northerlies on the north coast. Check Chania and Mirabello Bay separately.'),
      t('Осенью учитывайте остаточную северную волну. Выберите береговую прогулку, если окно для захода в старую гавань выпало.', 'Восени враховуйте залишкову північну хвилю. Оберіть берегову прогулянку, якщо вікно для заходу до старої гавані зникло.', 'In autumn, check for residual northerly swell. Keep a shore walk in reserve if the old harbour entry window closes.'),
      t('Зимой проверяйте и ветер, и волнение перед выходом с северного берега. Согласуйте с мариной работу услуг на дату возвращения.', 'Узимку перевіряйте і вітер, і хвилювання перед виходом із північного берега. Узгодьте з мариною роботу послуг на дату повернення.', 'In winter, check wind and sea state before leaving the north coast. Confirm marina services for the return date.'),
    ],
  },
} satisfies Record<GreeceRegionId, Reference>;

export const windClimatology = 'https://www.epest.gr/en/navigation-in-greece';
