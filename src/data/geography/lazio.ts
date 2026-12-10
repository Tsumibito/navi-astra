import type { LocalHarbour } from './local-harbours';
import type { MarinaContact } from './marina-contacts';
import type { GeoPhotoId } from './saronic-photos';
import type { WorldGuide } from './world-sailing';

type Copy = LocalHarbour['lead'];
type Port = {
  name: Copy;
  title: Copy;
  lead: Copy;
  point: LocalHarbour['point'];
  cover: GeoPhotoId;
  marina: [string, string, string, string, string?];
  sight: [string, number, number];
  train?: [string, number, number];
  arrival: Copy;
  shore: Copy;
  transport: Copy;
  references?: LocalHarbour['sources'];
};
const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];
const forecast = ['Aeronautica Militare · METEOMAR', 'https://www.meteoam.it/it/meteomar'] satisfies WorldGuide['forecast'];
const ports: Record<string, Port> = {
  'riva-di-traiano': {
    name: t('Рива-ди-Траяно', 'Ріва-ді-Траяно', 'Riva di Traiano'),
    title: t('Рива-ди-Траяно: гостевая марина у Чивитавеккьи', 'Ріва-ді-Траяно: гостьова марина біля Чивітавекк’ї', 'Riva di Traiano Marina: visitor berths near Civitavecchia'),
    lead: t('Как запросить транзитный причал, связаться с вышкой и встретить экипаж со стороны Рима.', 'Як запитати транзитний причал, зв’язатися з диспетчером і зустріти екіпаж із боку Рима.', 'Book a visitor berth south of Civitavecchia, contact the marina tower and meet crew arriving from Rome.'),
    point: [11.8100,42.0655], cover: 'lazio-riva-di-traiano',
    marina: ['Porto Turistico Riva di Traiano', 'Via Aurelia SS1, km 67+580, Civitavecchia', 'https://www.rivaditraiano.com/', '+39 0766 30201', '09'],
    sight: ['Forte Michelangelo',11.7886,42.0927],
    arrival: t('Гостевое место запрашивайте у марины, а перед входом вызывайте её вышку на VHF 09. На участке к северо-западу от входа порт отмечает мелководье у Punta del Pecoraro. Для подхода откройте схему марины.', 'Гостьове місце запитуйте в марини, а перед входом викликайте її диспетчера на VHF 09. На північний захід від входу порт позначає мілину біля Punta del Pecoraro. Для підходу відкрийте схему марини.', 'Request a berth from the marina and call its tower on VHF 09 before entry. The port flags shoal water near Punta del Pecoraro to the northwest. Consult its approach plan.'),
    shore: t('Для прогулки по городу съездите к Форте-Микеланджело и старой гавани Чивитавеккьи. У причалов Рива-ди-Траяно удобно заняться лодкой и пополнить запасы перед переходом.', 'Для прогулянки містом з’їздіть до Форте-Мікеланджело й старої гавані Чивітавекк’ї. Біля причалів Ріва-ді-Траяно можна вирішити справи з яхтою та поповнити запаси.', 'Take a separate trip to Forte Michelangelo and the old harbour of Civitavecchia. Use Riva di Traiano itself for boat errands and provisioning.'),
    transport: t('Поездом до Civitavecchia, дальше до марины на Via Aurelia. Сообщите водителю номер въезда и понтон: круизные терминалы находятся в другом порту.', 'Потягом до Civitavecchia, далі до марини на Via Aurelia. Повідомте водієві в’їзд і понтон: круїзні термінали розташовані в іншому порту.', 'Take the train to Civitavecchia, then transfer to the Via Aurelia marina. Send the gate and pontoon, as cruise terminals use a different harbour.'),
  },
  'santa-marinella': {
    name: t('Санта-Маринелла','Санта-Марінелла','Santa Marinella'),
    title: t('Санта-Маринелла на яхте: причалы под замком Одескальки','Санта-Марінелла на яхті: причали під замком Одескалькі','Santa Marinella: yacht berths below Odescalchi Castle'),
    lead: t('Небольшая гавань к югу от Чивитавеккьи. Что уточнить по осадке и как дойти до яхты от вокзала.', 'Невелика гавань на південь від Чивітавекк’ї. Що уточнити щодо осадки і як дійти до яхти від вокзалу.', 'A small harbour south of Civitavecchia. Check draught and berth availability and find the walk from the station.'),
    point: [11.8596,42.0317], cover: 'lazio-santa-marinella',
    marina: ['Marina di Santa Marinella · Porto Odescalchi','Via Roma 6, Santa Marinella','https://www.marinadisantamarinella.com/','+39 0766 513005','09'],
    sight: ['Castello Odescalchi',11.8586,42.0325], train: ['Stazione di Santa Marinella',11.8544,42.0353],
    arrival: t('Для гостевой стоянки укажите длину, ширину и осадку до перехода. Если юго-восточное волнение затрудняет подход, сравните запасной вариант в Рива-ди-Траяно и запросите подтверждение там.', 'Для гостьової стоянки вкажіть довжину, ширину й осадку до переходу. Якщо південно-східна хвиля ускладнює підхід, розгляньте запасний варіант у Ріва-ді-Траяно й запитайте підтвердження.', 'Give your length, beam and draught before leaving. If southeasterly swell affects the approach, check Riva di Traiano as an alternative and confirm a berth there.'),
    shore: t('От гавани виден замок Одескальки. Для обычной прогулки подойдут набережная и пляж. Посещение самого замка зависит от мероприятий, проверьте доступ отдельно.', 'Із гавані видно замок Одескалькі. Для прогулянки підійдуть набережна й пляж. Відвідування замку залежить від подій, перевірте доступ окремо.', 'Odescalchi Castle overlooks the harbour. The waterfront and beach work for a walk. Access to the castle itself depends on events, so check separately.'),
    transport: t('Станция Santa Marinella находится в городе. На встречу с багажом отправьте экипажу адрес Via Roma 6 и название Porto Odescalchi.', 'Станція Santa Marinella розташована в місті. Для зустрічі з багажем надішліть екіпажу адресу Via Roma 6 і назву Porto Odescalchi.', 'Santa Marinella station is in town. For a pickup with bags, send the crew Via Roma 6 and the Porto Odescalchi name.'),
    references: [['Lega Navale Italiana · Santa Marinella','https://www.leganavale.it/santa-marinella/ormeggio']],
  },
  fiumicino: {
    name: t('Фьюмичино','Ф’юмічіно','Fiumicino'),
    title: t('Porto Romano во Фьюмичино: стоянка на Тибре и аэропорт','Porto Romano у Ф’юмічіно: стоянка на Тибрі й аеропорт','Porto Romano, Fiumicino: Tiber berths and airport transfer'),
    lead: t('Действующая яхтенная марина на Тибре. Как связаться с Porto Romano, что уточнить перед входом и где встретить экипаж из аэропорта FCO.', 'Діюча яхтова марина на Тибрі. Як зв’язатися з Porto Romano, що уточнити перед входом і де зустріти екіпаж з аеропорту FCO.', 'Find the operating yacht marina on the Tiber, check river access and arrange crew transfers from Fiumicino Airport (FCO).'),
    point: [12.2363,41.7422], cover: 'lazio-fiumicino',
    marina: ['Porto Romano','Via Costalunga 21/31, Fiumicino','https://www.portoromano.com/en/contacts/request-info-mooring','+39 06 6522720','73'],
    sight: ['Necropoli di Porto · Isola Sacra',12.2595,41.7701],
    arrival: t('Porto Romano находится на реке Тибр. Перед переходом запросите у оператора актуальную информацию по входу с моря, течению и осадке. У причалов города Фьюмичино в канале другой подход.', 'Porto Romano розташований на річці Тибр. До переходу запитайте в оператора актуальну інформацію про вхід із моря, течію й осадку. До міських причалів Ф’юмічіно в каналі веде інший підхід.', 'Porto Romano is on the Tiber. Before departing, confirm current entrance conditions, river flow and draught with the operator. The town quays on the Fiumicino canal use a different approach.'),
    shore: t('Для отдельной поездки выберите некрополь Порто на Изола-Сакра. Если времени мало, запланируйте обед у городского канала и возврат к яхте на машине.', 'Для окремої поїздки оберіть некрополь Порто на Ізола-Сакра. Якщо часу мало, заплануйте обід біля міського каналу й повернення до яхти машиною.', 'For a shore outing visit the Portus necropolis on Isola Sacra. If time is short, have lunch by the town canal and arrange a ride back.'),
    transport: t('После прилёта в FCO укажите водителю Porto Romano, Via Costalunga 21/31. Согласуйте место выгрузки у входа до того, как часть команды поедет из терминала.', 'Після прильоту до FCO вкажіть водієві Porto Romano, Via Costalunga 21/31. Погодьте місце висадки біля входу до виїзду з термінала.', 'From FCO give the driver Porto Romano, Via Costalunga 21/31. Agree on the marina drop-off before crew leave the terminal.'),
    references: [['Aeroporti di Roma · Fiumicino','https://www.adr.it/web/aeroporti-di-roma-en/fiumicino']],
  },
  ostia: {
    name: t('Остия','Остія','Ostia'),
    title: t('Порт Рима в Остии: гостевая стоянка и дорога в город','Порт Рима в Остії: гостьова стоянка й дорога до міста','Porto Turistico di Roma, Ostia: visitor berths and transfers'),
    lead: t('Как забронировать место в Porto Turistico di Roma, где искать нужный вход и как съездить в Остия-Антика.', 'Як забронювати місце в Porto Turistico di Roma, де шукати потрібний вхід і як з’їздити до Остія-Антика.', 'Book at Porto Turistico di Roma, find the marina entrance and plan a visit to Ostia Antica.'),
    point: [12.2424,41.7357], cover: 'lazio-ostia',
    marina: ['Porto Turistico di Roma','Lungomare Duca degli Abruzzi 84, Lido di Ostia','https://portoturisticodiroma.it/prenota-ormeggio','+39 06 56188277','74'],
    sight: ['Parco archeologico di Ostia antica',12.2892,41.7555],
    arrival: t('Марина Остии имеет собственный морской вход южнее устья Тибра. На сайте порта есть отдельный порядок для коротких стоянок и заявка на более длительный визит. Для вызова вышки используйте VHF 74.', 'Марина Остії має власний морський вхід південніше гирла Тибру. На сайті порту є окремий порядок для коротких стоянок і заявка на триваліший візит. Для виклику диспетчера використовуйте VHF 74.', 'Ostia has a separate seaward entrance south of the Tiber. The port publishes different booking instructions for short and longer stays. Call the tower on VHF 74.'),
    shore: t('Для прогулки рядом с яхтой подойдёт набережная Остии. На раскопки Остия-Антика выделите отдельную поездку и сверьте часы входа.', 'Для прогулянки біля яхти підійде набережна Остії. На розкопки Остія-Антика виділіть окрему поїздку й звірте години входу.', 'Walk Ostia’s waterfront for a short break. Allow a separate trip to the excavations at Ostia Antica and check admission hours.'),
    transport: t('Из Рима проверьте маршрут до Lido di Ostia и последний участок до марины. Из FCO укажите береговой адрес в Остии, чтобы такси не отвезло к речной марине на другом берегу.', 'З Рима перевірте маршрут до Lido di Ostia й останню ділянку до марини. З FCO вкажіть берегову адресу в Остії, щоб таксі не відвезло до річкової марини на іншому березі.', 'From Rome check transport to Lido di Ostia and the last leg to the marina. From FCO give the Ostia street address so the driver does not head for the river marina.'),
    references: [['Parco archeologico di Ostia antica','https://ostiaantica.cultura.gov.it/']],
  },
  nettuno: {
    name: t('Неттуно','Неттуно','Nettuno'),
    title: t('Марина Неттуно: гостевые причалы и поезд из Рима','Марина Неттуно: гостьові причали й потяг із Рима','Marina di Nettuno: visitor berths and trains from Rome'),
    lead: t('Как запросить место у старого города, уточнить условия на входе и принять экипаж с поезда.', 'Як запитати місце біля старого міста, уточнити умови на вході й прийняти екіпаж із потяга.', 'Request a berth by the old town, confirm entrance conditions and meet crew from the train.'),
    point: [12.6631,41.4559], cover: 'lazio-nettuno',
    marina: ['Marina di Nettuno','Lungomare Matteotti, Nettuno','https://nettunomarina.com/informazioni-per-diportisti/','+39 06 9881780','09'],
    sight: ['Borgo medievale di Nettuno',12.6608,41.4572], train: ['Stazione di Nettuno',12.6656,41.4604],
    arrival: t('Заявка на транзит станет бронью после подтверждения марины. При осадке более 2,5 м оператор просит связаться с вышкой заранее. Она же назначает место для короткой посадки экипажа.', 'Заявка на транзит стає бронюванням після підтвердження марини. За осадки понад 2,5 м оператор просить зв’язатися з диспетчером заздалегідь. Він також призначає місце для короткої посадки екіпажу.', 'A visitor request becomes a booking after marina confirmation. The operator advises yachts drawing over 2.5 m to contact the tower in advance. It also assigns short crew pick-up berths.'),
    shore: t('С причала можно подняться в средневековый квартал и пройти к Форте-Сангалло. Закупки на лодку удобно совместить с встречей экипажа в центре.', 'Від причалу можна піднятися до середньовічного кварталу й пройти до Форте-Сангалло. Закупи зручно поєднати із зустріччю екіпажу в центрі.', 'Walk from the marina into the medieval quarter and on to Forte Sangallo. Combine provisioning with a crew meeting in town.'),
    transport: t('Станция Nettuno находится рядом с городской частью набережной. Для экипажа с сумками укажите вход на Lungomare Matteotti и номер понтона.', 'Станція Nettuno розташована біля міської частини набережної. Для екіпажу з валізами вкажіть вхід на Lungomare Matteotti та номер понтона.', 'Nettuno station is near the town waterfront. For crew with bags, specify the Lungomare Matteotti gate and pontoon.'),
  },
  'san-felice-circeo': {
    name: t('Сан-Феличе-Чирчео','Сан-Феліче-Чірчео','San Felice Circeo'),
    title: t('Сан-Феличе-Чирчео на яхте: причалы у мыса Чирчео','Сан-Феліче-Чірчео на яхті: причали біля мису Чірчео','San Felice Circeo: marina berths by Cape Circeo'),
    lead: t('Где уточнить место, заправку и подход у мыса, как попасть из порта в старый город.', 'Де уточнити місце, заправлення й підхід біля мису, як дістатися з порту до старого міста.', 'Check berth and fuel availability near the cape and plan an uphill trip from the marina to the old town.'),
    point: [13.0960,41.2227], cover: 'lazio-san-felice-circeo',
    marina: ['Circeo I° Società Cooperativa','Via Ammiraglio Bergamini 132, San Felice Circeo','https://www.circeoprimo.it/servizi/','+39 0773 547336','09'],
    sight: ['Torre dei Templari',13.0823,41.2313],
    arrival: t('Уточняйте место и часы заправки у оператора до обхода мыса. В гавани есть отдельная посадка на катер к Понце. Перед подходом проверьте волну на открытом участке.', 'Уточнюйте місце й години заправлення в оператора до обходу мису. У гавані є окрема посадка на катер до Понци. Перед підходом перевірте хвилю на відкритій ділянці.', 'Confirm a berth and fuel hours before rounding the cape. The Ponza passenger boat uses its own boarding point. Check swell on the exposed stretch before committing to the approach.'),
    shore: t('Исторический центр находится выше порта. На прогулку к башне тамплиеров оставьте время на подъём или организуйте поездку с причала.', 'Історичний центр лежить вище порту. Для прогулянки до вежі тамплієрів залиште час на підйом або організуйте поїздку від причалу.', 'The old town is uphill from the marina. Allow time to climb to the Templar tower or arrange a ride from the quay.'),
    transport: t('Для экипажа с поезда согласуйте трансфер от Priverno–Fossanova до порта. Если команда едет из Террачины, уточните сезонный автобус и место высадки.', 'Для екіпажу з потяга погодьте трансфер від Priverno–Fossanova до порту. Якщо команда їде з Террачини, уточніть сезонний автобус і місце висадки.', 'Arrange a transfer from Priverno–Fossanova station. For crew arriving from Terracina, check seasonal bus service and the marina drop-off.'),
  },
  terracina: {
    name: t('Террачина','Террачина','Terracina'),
    title: t('Террачина на яхте: Порто-Бадино и старый город','Террачина на яхті: Порто-Бадіно й старе місто','Terracina by yacht: Porto Badino and the old town'),
    lead: t('Речные причалы Порто-Бадино западнее города. Где уточнить осадку и чем отличается паромный порт Террачины.', 'Річкові причали Порто-Бадіно західніше міста. Де уточнити осадку й чим відрізняється поромний порт Террачини.', 'Find the river berths at Porto Badino, confirm draught and distinguish them from the ferry port in Terracina.'),
    point: [13.2014,41.2815], cover: 'lazio-terracina',
    marina: ['Nautica Badino','Via Pontina km 105.700, Porto Badino, Terracina','https://www.nauticabadino.it/','+39 0773 764877','08'],
    sight: ['Piazza del Municipio · Terracina Alta',13.2490,41.2920],
    arrival: t('Порто-Бадино находится в устье реки Портаторе. После шторма вход может обмелеть. До перехода запросите свежую проходную глубину и место под вашу осадку. Паромы на острова пользуются другой гаванью.', 'Порто-Бадіно лежить у гирлі річки Портаторе. Після шторму вхід може обміліти. До переходу запитайте актуальну прохідну глибину й місце під вашу осадку. Пороми до островів використовують іншу гавань.', 'Porto Badino is at the mouth of the Portatore. Silting can affect the entrance after storms. Confirm current access depth and a berth for your draught before departure. Island ferries use another harbour.'),
    shore: t('Из Бадино в Террачину лучше съездить отдельно. В верхнем городе начните с муниципальной площади. Поездку к храму Юпитера Анксурского запланируйте с запасом на подъём.', 'Із Бадіно до Террачини краще з’їздити окремо. У верхньому місті почніть із муніципальної площі. На поїздку до храму Юпітера Анксурського залиште час на підйом.', 'Make a separate trip from Badino to Terracina. Start at the upper town’s municipal square and allow extra time to reach the Temple of Jupiter Anxur.'),
    transport: t('Для встречи отправьте адрес оператора в Porto Badino. Тем, кто едет по железной дороге, стоит отдельно сверить подвоз от Monte San Biagio–Terracina Mare.', 'Для зустрічі надішліть адресу оператора в Porto Badino. Тим, хто їде потягом, варто окремо перевірити підвезення від Monte San Biagio–Terracina Mare.', 'Send the operator’s Porto Badino address. Crew travelling by rail should check onward transport from Monte San Biagio–Terracina Mare.'),
    references: [['Il Frangente · Capo Circeo–Terracina','https://www.frangente.com/wp-content/uploads/FR129-9788836102624-portolano-cartografico-3a-dallargentario-a-capo-miseno-isole-pontine-isola-dischia.pdf#page=12']],
  },
  gaeta: {
    name: t('Гаэта','Гаета','Gaeta'),
    title: t('Гаэта на яхте: Base Nautica Flavio Gioia и старый город','Гаета на яхті: Base Nautica Flavio Gioia й старе місто','Gaeta by yacht: Flavio Gioia Marina and the old town'),
    lead: t('Гостевой причал и сервис в Гаэте, прогулки по набережной и пересадка от поезда в Формии.', 'Гостьовий причал і сервіс у Гаеті, прогулянки набережною й пересадка від потяга у Формії.', 'Find a visitor berth and boatyard in Gaeta, then plan a waterfront walk or a crew transfer from Formia.'),
    point: [13.5734,41.2148], cover: 'lazio-gaeta',
    marina: ['Base Nautica Flavio Gioia','Lungomare Giovanni Caboto 93, Gaeta','https://www.basenautica.com/scheda_pg.php?id=1','+39 0771 311013','09'],
    sight: ['Montagna Spaccata',13.5734,41.2058],
    arrival: t('В гавани несколько операторов. Если нужен сервис, запросите место именно в Base Nautica Flavio Gioia и заранее согласуйте время работ. Для стоянки у старого города сравните дорогу от причала.', 'У гавані кілька операторів. Якщо потрібен сервіс, запитайте місце саме в Base Nautica Flavio Gioia й завчасно погодьте час робіт. Для стоянки біля старого міста порівняйте дорогу від причалу.', 'Several operators share the waterfront. If you need boatyard work, request Base Nautica Flavio Gioia and agree on a service slot. Compare walking distances if your priority is the old town.'),
    shore: t('От марины начните с набережной Кабото. Для Монте-Орландо и Монтанья-Спакката выделите более длинную прогулку и проверьте часы доступа.', 'Від марини почніть із набережної Кабото. Для Монте-Орландо й Монтанья-Спакката виділіть довшу прогулянку та перевірте години доступу.', 'Start on the Caboto waterfront. Leave more time for Monte Orlando and Montagna Spaccata and check opening hours.'),
    transport: t('Основная железнодорожная станция для Гаэты находится в Формии. От Formia–Gaeta проверьте автобус или такси до указанного понтона.', 'Основна залізнична станція для Гаети розташована у Формії. Від Formia–Gaeta перевірте автобус чи таксі до призначеного понтона.', 'Gaeta’s main rail connection is in Formia. Check onward bus or taxi service from Formia–Gaeta station to the marina gate.'),
    references: [['Base Nautica Flavio Gioia · Marina guide','https://www.basenautica.com/docs_cruiser/1/Welcome%20to%20Gaeta%20BNFG%202022.pdf']],
  },
  formia: {
    name: t('Формия','Формія','Formia'),
    title: t('Формия на яхте: Капозеле, вокзал и паромы','Формія на яхті: Капозеле, вокзал і пороми','Formia by yacht: Caposele, the station and island ferries'),
    lead: t('Где уточнить яхтенное место в Капозеле, как встретить команду с поезда и где искать паромы на Понцу и Вентотене.', 'Де уточнити яхтове місце в Капозеле, як зустріти команду з потяга і де шукати пороми на Понцу й Вентотене.', 'Check yacht berthing in Caposele, meet crew from the train and find the separate ferries to Ponza and Ventotene.'),
    point: [13.5980,41.2509], cover: 'lazio-formia',
    marina: ['Porto Caposele · Circolo Nautico Caposele','Via Porto Caposele 37, Formia','https://www.cncaposele.it/attachments/article/483/BANDO%20FORMIA%202023.pdf','+39 0771 200876'],
    sight: ['Cisternone Romano · Castellone',13.6030,41.2588], train: ['Stazione di Formia–Gaeta',13.6066,41.2588],
    arrival: t('В Капозеле места распределяют разные держатели причалов. Заранее уточните, кто принимает гостевые яхты и подходит ли место по размерам. Приём паромов идёт в другой части городской гавани.', 'У Капозеле місця розподіляють різні оператори. Завчасно уточніть, хто приймає гостьові яхти й чи підходить місце за розмірами. Пороми приймають в іншій частині міської гавані.', 'Different operators manage berths in Caposele. Confirm who accepts visiting yachts and whether they can fit your boat. Ferries use another part of Formia’s waterfront.'),
    shore: t('Поднимитесь в квартал Кастеллоне. Если хотите зайти в римскую цистерну, заранее проверьте часы и условия посещения.', 'Підніміться до кварталу Кастеллоне. Якщо хочете зайти до римської цистерни, завчасно перевірте години й умови відвідування.', 'Walk up to Castellone. Check opening hours and entry arrangements if visiting the Roman cistern.'),
    transport: t('Formia–Gaeta подходит для смены экипажа на линии Рим — Неаполь. Для посадки на яхту укажите Caposele и адрес причала, для парома — терминал на билете.', 'Formia–Gaeta підходить для зміни екіпажу на лінії Рим — Неаполь. Для посадки на яхту вкажіть Caposele й адресу причалу, для порома — термінал у квитку.', 'Formia–Gaeta is useful for crew changes on the Rome–Naples railway. Send the Caposele address for yacht pickup and the terminal shown on the ticket for a ferry.'),
    references: [['Comune di Formia · Concessioni portuali','https://www.comune.formia.lt.it/dam/jcr%3A74d08fc9-1a70-4860-873f-a9d0ccff4796/Elenco%20Concessioni%20demaniali%20con%20Finalit%C3%A0%20Turistico%20Ricreative%20al%2031-12-2025.pdf']],
  },
  ponza: {
    name: t('Понца','Понца','Ponza'),
    title: t('Понца на яхте: гостевые причалы и прогулки по острову','Понца на яхті: причали та прогулянки островом','Ponza by yacht: visitor berths, ferries and shore walks'),
    lead: t('Где заранее запросить место у понтона, как встретить экипаж с парома и что увидеть от гавани Понцы.','Де завчасно запитати місце біля понтона, як зустріти екіпаж із порома і що побачити від гавані Понци.','Where to request a pontoon berth, meet the ferry and explore the island from Ponza harbour.'),
    point: [12.9613,40.8943], cover: 'lazio-ponza',
    marina: ['Coop. Ponza Mare · Banchina Nuova','Via Banchina Nuova, Ponza','https://www.prolocodiponza.it/it/informazioni-utili/operatori-nautici/approdi-turistici.html','+39 0771 80679'],
    sight: ['Torre dei Borboni',12.9667,40.8950],
    arrival: t('У Banchina Nuova и в Santa Maria работают разные операторы понтонов. Назовите длину, ширину и осадку и получите номер понтона до перехода. Если мест нет, не считайте ближайшую бухту готовой заменой: проверьте прогноз, ограничения и запасной порт на материке.','Біля Banchina Nuova та в Santa Maria працюють різні оператори понтонів. Повідомте довжину, ширину й осадку та отримайте номер понтона до переходу. Якщо місць немає, не вважайте сусідню бухту готовою заміною: перевірте прогноз, обмеження і запасний порт на материку.','Banchina Nuova and Santa Maria have different pontoon operators. Give your length, beam and draught and get a pontoon assignment before departure. If they are full, verify the forecast, restrictions and a mainland fallback rather than assuming the next bay will do.'),
    shore: t('Начните с Corso Carlo Pisacane и поднимитесь по улицам над портом к виду на амфитеатр домов. На Le Forna выделите отдельную поездку. Ужин у гавани — повод попробовать местную рыбу или пасту с морепродуктами.','Почніть із Corso Carlo Pisacane та підніміться вулицями над портом до краєвиду на амфітеатр будинків. На Le Forna виділіть окрему поїздку. На вечерю біля гавані спробуйте місцеву рибу або пасту з морепродуктами.','Start on Corso Carlo Pisacane and climb the lanes above the harbour for a view of its amphitheatre of houses. Give Le Forna a separate trip, then try local fish or seafood pasta by the quay.'),
    transport: t('Для смены экипажа смотрите паромы из Формии. В другие порты отправления не закладывайте трансфер без проверки рейса на дату. Укажите экипажу конкретный яхтенный понтон: он не обязательно находится рядом с паромной посадкой.','Для зміни екіпажу перевірте пороми з Формії. До інших портів відправлення плануйте трансфер лише після перевірки рейсу на потрібну дату. Надішліть екіпажу назву яхтового понтона: він може бути не поруч із поромною посадкою.','Check ferries from Formia for crew changes. Confirm a sailing for your date before committing to another mainland departure port. Send the actual yacht pontoon, not just the passenger terminal.'),
    references: [['Comune di Ponza · Collegamenti marittimi','https://www.comune.ponza.lt.it/viabilita-e-collegamenti/collegamenti-marittimi/'], ['Comune di Ponza · Regolamento diporto','https://www.comune.ponza.lt.it/Regolamenti/Regolamento_Diporto_2024.pdf']],
  },
  ventotene: {
    name: t('Вентотене','Вентотене','Ventotene'),
    title: t('Вентотене на яхте: Порто-Нуово и римская гавань','Вентотене на яхті: Порто-Нуово й римська гавань','Ventotene by yacht: Porto Nuovo and the Roman harbour'),
    lead: t('Как выбрать стоянку в Кала-Россано, проверить правила заповедника и дойти до римской гавани.','Як обрати стоянку в Кала-Россано, перевірити правила заповідника й дійти до римської гавані.','How to book at Cala Rossano, check marine reserve rules and walk to the Roman harbour.'),
    point: [13.4303,40.8005], cover: 'lazio-ventotene',
    marina: ['Marina di Ventotene · Porto Nuovo','Porto Nuovo, Cala Rossano, Ventotene','https://www.ormeggimarinadiventotene.com/contatti.html','+39 347 559 6662'],
    sight: ['Porto Romano',13.4342,40.7979],
    arrival: t('Начните с запроса места в Порто-Нуово в Кала-Россано. Порто-Романо — другая гавань, не используйте её как запасной причал без подтверждения. До планирования якорной стоянки проверьте карту зон и условия разрешений заповедника Вентотене и Санто-Стефано.','Спочатку запитайте місце в Порто-Нуово в Кала-Россано. Порто-Романо — інша гавань, не використовуйте її як запасний причал без підтвердження. До планування якірної стоянки перевірте карту зон і умови дозволів заповідника Вентотене та Санто-Стефано.','Start with a berth enquiry at Porto Nuovo in Cala Rossano. Porto Romano is a separate harbour, not an automatic fallback. Check the Ventotene and Santo Stefano reserve zoning and permit rules before planning to anchor.'),
    shore: t('От римской гавани с вырубленными в туфе помещениями поднимитесь к площади Кастелло. Если есть полдня, уточните посещение раскопок виллы Джулия у администрации заповедника.','Від римської гавані з вирубаними в туфі приміщеннями підніміться до площі Кастелло. Якщо маєте пів дня, уточніть відвідування розкопок вілли Джулія в адміністрації заповідника.','Walk from the Roman harbour and its rock-cut chambers up to Piazza Castello. With half a day, ask the reserve visitor centre about visiting the Villa Giulia ruins.'),
    transport: t('Экипаж с материка может приехать паромом из Формии. Привяжите встречу к дате рейса и точному причалу в Порто-Нуово. Уточните у марины, куда идти от паромной части порта.','Екіпаж із материка може приїхати поромом із Формії. Прив’яжіть зустріч до дати рейсу й точного причалу в Порто-Нуово. Уточніть у марини, куди йти від поромної частини порту.','Crew can arrive by ferry from Formia. Arrange the meeting around a confirmed sailing and a specific berth in Porto Nuovo. Ask the marina how to walk from the passenger end of the port.'),
    references: [['Riserva Ventotene · Permessi','https://www.riservaventotene.it/permessiAP.php'],['Comune di Ventotene · Centro Visite','https://www.comune.ventotene.lt.it/amministrazione/uffici/ufficio_19.html'],['Laziomar','https://laziomar.it/']],
  },
};

export const lazioHarbours = Object.fromEntries(Object.entries(ports).map(([id, port]): [string, LocalHarbour] => {
  const [name, lon, lat] = port.sight;
  const landmarks: LocalHarbour['landmarks'] = [{ name, point: [lon,lat], kind: 'sight' }];
  if (port.train) landmarks.push({ name: port.train[0], point: [port.train[1],port.train[2]], kind: 'train' });
  return [id, {
    name: port.name, title: port.title, lead: port.lead, point: port.point, cover: port.cover, marinas: [id], landmarks,
    notes: [
      [t('Заход и стоянка','Захід і стоянка','Arrival and berthing'), port.arrival],
      [t('Куда пойти от причала','Куди піти від причалу','What to see from the quay'), port.shore],
    ],
    passages: [[t('Как добраться до яхты','Як дістатися до яхти','Getting to the boat'), port.transport]],
    sources: [[port.marina[0], port.marina[2]], ...(port.references ?? []), forecast],
  }];
}));
export const lazioMarinaContacts: Record<string, MarinaContact> = Object.fromEntries(Object.entries(ports).map(([id, port]) => {
  const [name, address, website, phone, channel] = port.marina;
  return [id, { name, address, website, phones: [{ number: phone }], radio: channel ? [{ channel }] : [] }];
}));

export const lazioGuide = {
  country: t('Италия · Тирренское море','Італія · Тірренське море','Italy · Tyrrhenian Sea'),
  title: t('Побережье Лацио на яхте: марины у Рима, Чирчео и Гаэта','Узбережжя Лаціо на яхті: марини біля Рима, Чірчео й Гаета','Sailing the Lazio Coast: Rome Marinas, Circeo and Gaeta'),
  lead: t('Где встать у Рима, как принять экипаж из аэропорта Фьюмичино и какие гавани выбрать дальше к мысу Чирчео и заливу Гаэта.','Де стати біля Рима, як прийняти екіпаж з аеропорту Ф’юмічіно та які гавані вибрати далі до мису Чірчео й затоки Гаета.','Compare visitor berths near Rome, plan crew arrivals from Fiumicino Airport and choose onward harbours near Cape Circeo and in the Gulf of Gaeta.'),
  cover: 'lazio-gaeta',
  shorePhoto: 'lazio-terracina',
  places: ['riva-di-traiano','ostia','nettuno','san-felice-circeo','gaeta','formia'].map(id => ({
    id, name: ports[id].name, note: ports[id].arrival, point: ports[id].point,
  })),
  plans: [
    [t('С севера, от Арджентарио','З півночі, від Арджентаріо','Southbound from Argentario'),
      t('От Порто-Санто-Стефано или Порто-Эрколе сначала сравните Рива-ди-Траяно и Санта-Маринеллу. Дальше выберите способ смены экипажа у Рима: поезд, аэропорт или трансфер прямо к причалу.','Від Порто-Санто-Стефано чи Порто-Ерколе спочатку порівняйте Ріва-ді-Траяно й Санта-Марінеллу. Далі оберіть спосіб зміни екіпажу біля Рима: потяг, аеропорт або трансфер до причалу.','From Porto Santo Stefano or Porto Ercole, compare Riva di Traiano and Santa Marinella. Then plan the crew change near Rome around a train, airport transfer or direct marina drop-off.')],
    [t('Неттуно, Чирчео и залив Гаэта','Неттуно, Чірчео й затока Гаета','Nettuno, Circeo and the Gulf of Gaeta'),
      t('Неттуно удобно для встречи с поездом. У мыса Чирчео заранее подтвердите место перед обходом. В заливе Гаэта удобна для работ на яхте, а Формия — для смены экипажа с поезда.','Неттуно зручне для зустрічі з потягом. Біля мису Чірчео завчасно підтвердьте місце перед обходом. У затоці порівняйте Гаету для сервісної стоянки й Формію для пересадки на потяг.','Nettuno is useful for rail arrivals. Near Cape Circeo, confirm a berth before rounding the headland. In the gulf, compare Gaeta for boatyard work and Formia for railway connections.')],
  ],
  season: [
    [t('Весна и осень','Весна й осінь','Spring and autumn'), t('У речных портов после штормов запрашивайте свежие данные о входе. Для открытого участка у Чирчео сверяйте волну по морскому прогнозу.','У річкових портах після штормів запитуйте свіжі дані про вхід. Для відкритої ділянки біля Чірчео звіряйте хвилю за морським прогнозом.','Ask river marinas for current entrance conditions after storms. Check the marine forecast for swell off Cape Circeo.')],
    [t('Лето','Літо','Summer'), t('Запрашивайте выходные стоянки заранее и оставляйте запас на паромное движение у Террачины и Формии. Расписание островных рейсов сверяйте по датам.','Запитуйте стоянки на вихідні завчасно й залишайте запас на поромний рух біля Террачини та Формії. Розклад острівних рейсів звіряйте за датами.','Reserve weekend berths ahead and allow for ferry traffic off Terracina and Formia. Check island sailings for the travel date.')],
  ],
  forecast,
  charter: [[t('Приёмка яхты у Рима','Приймання яхти біля Рима','Yacht handover near Rome'),
    t('Подтвердите у оператора название марины, адрес и время выдачи. Порт Остии и Porto Romano на Тибре требуют разных трансферов. Для выхода на Понтийские острова согласуйте район плавания и запас на возврат.', 'Підтвердьте в оператора назву марини, адресу й час видачі. Порт Остії та Porto Romano на Тибрі потребують різних трансферів. Для виходу до Понтійських островів погодьте район плавання й запас на повернення.', 'Confirm the marina name, street address and handover slot. Ostia and Porto Romano on the Tiber require different transfers. Agree cruising limits and a return buffer if heading to the Pontine Islands.')]],
  shore: [[t('Остия-Антика и верхняя Террачина','Остія-Антика й верхня Террачина','Ostia Antica and upper Terracina'),
    t('На одну короткую остановку подойдёт прогулка по набережной. На раскопки Остия-Антика или подъём к храму Юпитера в Террачине лучше выделить полдня.','На коротку зупинку підійде прогулянка набережною. На розкопки Остія-Антика чи підйом до храму Юпітера в Террачині краще виділити пів дня.','For a short stop, walk the waterfront. Set aside half a day for Ostia Antica or the climb to Terracina’s Temple of Jupiter.')]],
  sources: [forecast, ['Riva di Traiano','https://www.rivaditraiano.com/'], ['Porto Turistico di Roma','https://portoturisticodiroma.it/prenota-ormeggio'], ['Porto Romano','https://www.portoromano.com/en/contacts/request-info-mooring'], ['Circeo I°','https://www.circeoprimo.it/servizi/'], ['Base Nautica Flavio Gioia','https://www.basenautica.com/']],
} satisfies WorldGuide;
