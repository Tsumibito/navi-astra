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
  marina: [string, string, string, string?, string?];
  sight: [string, number, number];
  arrival: Copy;
  shore: Copy;
  transport: Copy;
  train?: [string, number, number];
};
const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];
const network = 'https://www.regione.toscana.it/-/la-rete-dei-porti-e-degli-approdi-turistici-della-toscana';
const park = 'https://www.islepark.it/isola-di-capraia/le-regole-a-mare/';
const forecast = ['Consorzio LaMMA · Bollettino Mare', 'https://www.lamma.toscana.it/en/info-mare-largo'] satisfies WorldGuide['forecast'];
const ports: Record<string, Port> = {
  viareggio: {
    name: t('Виареджо', 'Віареджо', 'Viareggio'),
    title: t('Виареджо на яхте: причалы La Madonnina', 'Віареджо на яхті: причали La Madonnina', 'Viareggio marina: visitor berths at La Madonnina'),
    lead: t('Где искать гостевой причал в Виареджо, как отличить яхтенный бассейн от рабочих доков и куда прогуляться от канала Бурламакка.', 'Де шукати гостьовий причал у Віареджо, як відрізнити яхтовий басейн від робочих доків і куди піти від каналу Бурламакка.', 'Find La Madonnina in Viareggio’s working harbour, arrange a berth and walk from the Burlamacca canal to the seafront.'),
    point: [10.2428,43.8656], cover: 'tuscany-viareggio',
    marina: ['La Madonnina', 'Lungo Canale Palombari dell’Artiglio, Viareggio', 'https://viareggioporto2020.it/contatti/', '+39 0584 32033', '12'],
    sight: ['Passeggiata di Viareggio', 10.2450, 43.8732], train: ['Stazione di Viareggio', 10.2572, 43.8736],
    arrival: t('Свяжитесь с La Madonnina до подхода и запишите название бассейна. Viareggio Porto публикует отдельные контакты офиса и швартовщиков. После волнения уточните актуальные сообщения о входе в канал у порта.', 'До підходу зв’яжіться з La Madonnina та запишіть назву басейну. Viareggio Porto публікує окремі контакти офісу й швартувальників. Після хвилювання уточніть актуальні повідомлення про вхід у канал.', 'Contact La Madonnina before arrival and note your basin. Viareggio Porto lists separate contacts for the office and line handlers. After rough weather, check current harbour notices for the channel.'),
    shore: t('От канала идите на север по променаду: вдоль Viale Regina Margherita сохранились фасады в стиле либерти. К пляжам удобно выйти по тому же маршруту.', 'Від каналу йдіть на північ променадом. Уздовж Viale Regina Margherita збереглися фасади в стилі модерн. Цим же шляхом можна дістатися пляжів.', 'Walk north from the canal to see the Liberty-style facades along Viale Regina Margherita. Continue along the same promenade for the beaches.'),
    transport: t('Поездом до Viareggio. От станции к яхте отправьте экипажу вход в Darsena della Madonnina и номер понтона: вокруг канала несколько отдельных бассейнов.', 'Їдьте потягом до Viareggio. Від вокзалу надішліть екіпажу вхід у Darsena della Madonnina й номер понтона: навколо каналу кілька басейнів.', 'Take the train to Viareggio. Send the crew the La Madonnina gate and pontoon number, as there are several separate basins around the canal.'),
  },
  livorno: {
    name: t('Ливорно', 'Ліворно', 'Livorno'),
    title: t('Ливорно на яхте: Porto Mediceo и старый город', 'Ліворно на яхті: Porto Mediceo й старе місто', 'Livorno by yacht: Porto Mediceo and the old town'),
    lead: t('Как согласовать стоянку в Porto Mediceo, где встретить экипаж и что посмотреть в Ливорно между переходами.', 'Як погодити стоянку в Porto Mediceo, де зустріти екіпаж і що побачити в Ліворно між переходами.', 'Planning a yacht stop in Livorno? Confirm a berth in Porto Mediceo, meet crew from Livorno Centrale and visit the old town.'),
    point: [10.2977,43.5483], cover: 'tuscany-livorno',
    marina: ['Yacht Club Livorno · Molo Mediceo', 'Via del Molo Mediceo 21, Livorno', 'https://ran630.it/contatti/', '+39 0586 896142', '09'],
    sight: ['Fortezza Vecchia', 10.3023,43.5519], train: ['Livorno Centrale',10.3360,43.5547],
    arrival: t('У причалов Molo Mediceo несколько пользователей. До перехода получите подтверждение от того, кто выделяет место, и точное название причала. Заход планируйте с учётом коммерческого движения.', 'Причали Molo Mediceo мають кількох користувачів. До переходу отримайте підтвердження від того, хто надає місце, і точну назву причалу. Під час заходу врахуйте комерційний рух.', 'Several operators use the Molo Mediceo. Confirm availability directly with the operator assigning your berth and get the exact quay name. Allow for commercial traffic in the harbour.'),
    shore: t('От старой крепости можно пройти вдоль каналов квартала Венеция-Нуова. Для закупок на лодку оставьте время на Mercato Centrale и уточните часы работы.', 'Від старої фортеці можна пройти вздовж каналів кварталу Венеція-Нуова. На закупи для яхти залиште час на Mercato Centrale та перевірте години роботи.', 'Walk from Fortezza Vecchia along the canals of Venezia Nuova. For provisions, set aside time for the Mercato Centrale and check its opening hours.'),
    transport: t('Livorno Centrale находится в стороне от берега. Для трансфера укажите Porto Mediceo и конкретный въезд: в городе отдельные паромные и круизные терминалы.', 'Livorno Centrale розташований осторонь берега. Для трансферу вкажіть Porto Mediceo й конкретний в’їзд: у місті окремі поромні й круїзні термінали.', 'Livorno Centrale is inland. Specify Porto Mediceo and the exact gate for your transfer, as ferries and cruise ships use separate terminals.'),
  },
  'rosignano-solvay': {
    name: t('Розиньяно-Сольвей', 'Розіньяно-Сольвей', 'Rosignano Solvay'),
    title: t('Марина Cala de’ Medici в Розиньяно: стоянка и трансфер', 'Марина Cala de’ Medici у Розіньяно: стоянка й трансфер', 'Cala de’ Medici Marina: berths and crew transfer'),
    lead: t('Гостевая стоянка в Cala de’ Medici между Ливорно и Сан-Винченцо, трансфер от поезда и прогулка в Кастильончелло.', 'Гостьова стоянка в Cala de’ Medici між Ліворно й Сан-Вінченцо, трансфер від потяга та прогулянка в Кастільйончелло.', 'Plan a visitor berth at Cala de’ Medici between Livorno and San Vincenzo, with rail connections and a shore visit to Castiglioncello.'),
    point: [10.4301,43.4007], cover: 'tuscany-rosignano-solvay',
    marina: ['Marina Cala de’ Medici', 'Via Agostino Straulino 1, Rosignano Solvay', 'https://marinacalademedici.it/', '+39 0586 795211', '09'],
    sight: ['Castello Pasquini',10.4118,43.4073],
    arrival: t('Для краткой стоянки запросите место у марины и уточните, где встречают швартовщики. Если нужен сервис, договоритесь о часах работы и доступе к сервисному причалу до подхода.', 'Для короткої стоянки запитайте місце в марині й уточніть, де зустрічають швартувальники. Якщо потрібен сервіс, погодьте години роботи й доступ до сервісного причалу до підходу.', 'Request a visitor berth and ask where line handlers will meet you. If you need repairs, confirm workshop hours and access to the service quay before arriving.'),
    shore: t('На берегу можно пройти к Кастильончелло и парку у Castello Pasquini. Оставьте время на обратную дорогу от замка к причалу.', 'На березі можна пройти до Кастільйончелло й парку біля Castello Pasquini. Залиште час на зворотну дорогу від замку до причалу.', 'Head ashore to Castiglioncello and the park around Castello Pasquini. Allow time to walk back from the castle to the marina.'),
    transport: t('Сравните поезда до Rosignano и Castiglioncello. Для экипажа с сумками проще встретиться у адреса марины на Via Agostino Straulino.', 'Порівняйте потяги до Rosignano й Castiglioncello. З валізами зручніше зустрітися біля адреси марини на Via Agostino Straulino.', 'Compare trains to Rosignano and Castiglioncello. With bags, meet at the marina entrance on Via Agostino Straulino.'),
  },
  'san-vincenzo': {
    name: t('Сан-Винченцо', 'Сан-Вінченцо', 'San Vincenzo'),
    title: t('Марина Сан-Винченцо: гостевые места и поезд', 'Марина Сан-Вінченцо: гостьові місця й потяг', 'San Vincenzo Marina: visitor berths and station'),
    lead: t('Стоянка в центре Сан-Винченцо, контакты марины, встреча экипажа с поезда и прогулка к башне.', 'Стоянка в центрі Сан-Вінченцо, контакти марини, зустріч екіпажу з потяга й прогулянка до вежі.', 'Book a berth in central San Vincenzo, meet crew arriving by train and visit the tower and waterfront on foot.'),
    point: [10.5353,43.1005], cover: 'tuscany-san-vincenzo',
    marina: ['Marina di San Vincenzo', 'Molo Fratelli Magnani, San Vincenzo', 'https://www.marinadisanvincenzo.it/contatti.php', '+39 0565 702025', '09'],
    sight: ['Torre di San Vincenzo',10.5385,43.0991], train: ['Stazione di San Vincenzo',10.5404,43.1013],
    arrival: t('У марины отдельный городской бассейн. При запросе места укажите длину, ширину и осадку, особенно если идёте на катамаране. Подтвердите порядок вызова на VHF 09.', 'Марина має окремий міський басейн. Запитуючи місце, вкажіть довжину, ширину й осадку, особливо для катамарана. Підтвердьте порядок виклику на VHF 09.', 'The marina occupies its own town basin. Give your length, beam and draught when requesting a berth, especially for a catamaran. Confirm arrival calls on VHF 09.'),
    shore: t('От причалов пройдите к старой береговой башне и дальше по променаду. Центральное расположение позволяет пополнить запасы пешком.', 'Від причалів пройдіть до старої берегової вежі й далі променадом. Завдяки розташуванню в центрі можна поповнити запаси пішки.', 'Walk from the pontoons to the old coastal tower and along the promenade. The town-centre location also makes provisioning on foot straightforward.'),
    transport: t('Станция San Vincenzo рядом с центром. До поездки отправьте новому экипажу название мола Molo Fratelli Magnani и номер понтона.', 'Станція San Vincenzo біля центру. До поїздки надішліть екіпажу назву молу Molo Fratelli Magnani й номер понтона.', 'San Vincenzo station is close to the centre. Send incoming crew the Molo Fratelli Magnani name and pontoon number before they travel.'),
  },
  piombino: {
    name: t('Пьомбино', 'Пйомбіно', 'Piombino'),
    title: t('Пьомбино на яхте: марина Саливоли и выход к Эльбе', 'Пйомбіно на яхті: марина Саліволі й вихід до Ельби', 'Piombino by yacht: Marina di Salivoli and Elba'),
    lead: t('Яхтенная стоянка в Саливоли, паромы на Эльбу из другого порта и прогулка к площади Бовио.', 'Яхтова стоянка в Саліволі, пороми на Ельбу з іншого порту й прогулянка до площі Бовіо.', 'Use Marina di Salivoli for a yacht stop, find the separate ferry port for Elba and visit Piazza Bovio ashore.'),
    point: [10.5067,42.9311], cover: 'tuscany-piombino',
    marina: ['Marina di Salivoli', 'Marina di Salivoli, Piombino', 'https://www.marinadisalivoli.it/', '+39 0565 42809', '09'],
    sight: ['Piazza Bovio',10.5256,42.9204],
    arrival: t('Яхтенная марина Саливоли находится западнее города. Здесь есть заправка, но перед выходом к Эльбе сверяйте часы её работы и обстановку на паромных линиях.', 'Яхтова марина Саліволі лежить західніше міста. Тут є заправка, але перед виходом до Ельби звірте її години роботи та обстановку на поромних лініях.', 'Marina di Salivoli is west of town. It has a fuel berth. Check its hours and ferry traffic before crossing to Elba.'),
    shore: t('Из Саливоли можно выбрать короткую прогулку по берегу или съездить в старый Пьомбино к площади Бовио. С площади виден пролив к Эльбе.', 'Із Саліволі можна вибрати коротку прогулянку берегом або з’їздити до старого Пйомбіно на площу Бовіо. З площі видно протоку до Ельби.', 'Choose a short waterfront walk from Salivoli or go into old Piombino for the view across the channel from Piazza Bovio.'),
    transport: t('Для встречи у яхты выбирайте Marina di Salivoli. Станция Piombino Marittima обслуживает паромный порт на другой стороне города.', 'Для зустрічі біля яхти вибирайте Marina di Salivoli. Станція Piombino Marittima обслуговує поромний порт з іншого боку міста.', 'For a yacht pickup, use Marina di Salivoli. Piombino Marittima station serves the ferry port on the other side of town.'),
  },
  scarlino: {
    name: t('Пунтоне-ди-Скарлино', 'Пунтоне-ді-Скарліно', 'Puntone di Scarlino'),
    title: t('Марина Скарлино: приёмка яхты и переход на Эльбу', 'Марина Скарліно: приймання яхти й перехід до Ельби', 'Marina di Scarlino: yacht charter handover and Elba'),
    lead: t('Где принять чартерную яхту в Скарлино, как доехать из Фоллоники и как выбрать первый порт на Эльбе.', 'Де прийняти чартерну яхту в Скарліно, як доїхати з Фоллоніки та як вибрати перший порт на Ельбі.', 'Find the yacht charter base in Puntone, arrange a transfer from Follonica and choose a first port on Elba.'),
    point: [10.7861,42.8861], cover: 'tuscany-scarlino',
    marina: ['Marina di Scarlino', 'Lungomare Garibaldi, Località Puntone, Scarlino', 'https://www.marinadiscarlino.com/it/marina/contatti-e-orari-uffici/', '+39 0566 866302', '72'],
    sight: ['Rocca Pisana di Scarlino',10.8567,42.9040],
    arrival: t('Офис марины, швартовщики и чартерная база выполняют разные задачи. У оператора уточните понтон, час приёмки, где выгружать сумки и порядок заправки перед сдачей.', 'Офіс марини, швартувальники й чартерна база виконують різні завдання. В оператора уточніть понтон, годину приймання, місце для вивантаження сумок і порядок заправлення перед здаванням.', 'The marina office, line handlers and charter base have separate roles. Ask your operator for the pontoon, handover slot, luggage drop-off and refuelling procedure on return.'),
    shore: t('Если до приёмки несколько часов, съездите к крепости Rocca Pisana в верхнем Скарлино. Для закупок по пути с вокзала удобнее остановиться в Фоллонике.', 'Якщо до приймання кілька годин, з’їздіть до фортеці Rocca Pisana у верхньому Скарліно. Для закупів дорогою з вокзалу зручніше зупинитися у Фоллоніці.', 'If you have a few hours before handover, visit the Rocca Pisana in hilltop Scarlino. For provisions on the way from the station, stop in Follonica.'),
    transport: t('От станции Follonica запланируйте отдельный трансфер до Пунтоне. Водителю отправьте адрес на Lungomare Garibaldi: старый город Скарлино находится в стороне.', 'Від станції Follonica сплануйте окремий трансфер до Пунтоне. Водієві надішліть адресу на Lungomare Garibaldi: старе Скарліно розташоване осторонь.', 'Arrange an onward transfer from Follonica station to Puntone. Send the driver the Lungomare Garibaldi address: the old town of Scarlino is inland.'),
  },
  'punta-ala': {
    name: t('Пунта-Ала', 'Пунта-Ала', 'Punta Ala'),
    title: t('Марина Пунта-Ала: стоянка, чартер и побережье', 'Марина Пунта-Ала: стоянка, чартер і узбережжя', 'Punta Ala Marina: berths, yacht charter and shore walks'),
    lead: t('Гостевые места, заправка, приёмка яхты и прогулка вдоль берега у мыса Пунта-Ала.', 'Гостьові місця, заправка, приймання яхти й прогулянка вздовж берега біля мису Пунта-Ала.', 'Plan a berth or yacht handover in Punta Ala, check fuel arrangements and walk the coast near the headland.'),
    point: [10.7348,42.8055], cover: 'tuscany-punta-ala',
    marina: ['Marina di Punta Ala', 'Località Porto, Punta Ala', 'https://www.marinadipuntala.com/en/contacts/', '+39 0564 922217', '09'],
    sight: ['Castello di Punta Ala',10.7391,42.7993],
    arrival: t('При бронировании уточните понтон и время работы заправки. Если берёте яхту в аренду, получите отдельный номер базы и оставьте время на приёмку перед переходом к Эльбе.', 'Під час бронювання уточніть понтон і години роботи заправки. Якщо орендуєте яхту, отримайте окремий номер бази й залиште час на приймання перед переходом до Ельби.', 'Confirm your pontoon and fuel berth hours when booking. If chartering, get the base’s separate phone number and leave time for handover before crossing to Elba.'),
    shore: t('Для прогулки выберите берег у марины и вид на замок со стороны мыса. Пляжи и сосновые дорожки севернее порта подойдут для более длинной остановки.', 'Для прогулянки виберіть берег біля марини й краєвид на замок з боку мису. Пляжі та соснові стежки північніше порту підійдуть для довшої зупинки.', 'Walk the waterfront for a view towards the castle. Beaches and pine-shaded paths north of the harbour make a longer stop worthwhile.'),
    transport: t('В самой Пунта-Ала нет железнодорожной станции. Планируйте пересадку с поезда во Фоллонике или Гроссето и уточняйте сезонный автобус либо такси.', 'У самій Пунта-Ала немає залізничної станції. Плануйте пересадку з потяга у Фоллоніці чи Гроссето й перевіряйте сезонний автобус або таксі.', 'Punta Ala has no railway station. Plan an onward transfer from Follonica or Grosseto and check seasonal buses or arrange a taxi.'),
  },
  portoferraio: {
    name: t('Портоферрайо', 'Портоферрайо', 'Portoferraio'),
    title: t('Портоферрайо на Эльбе: Darsena Medicea и стоянка', 'Портоферрайо на Ельбі: Darsena Medicea й стоянка', 'Portoferraio, Elba: Darsena Medicea visitor berths'),
    lead: t('Где встать в Портоферрайо, чем Darsena Medicea отличается от ESAOM и паромного порта и куда пойти в старом городе.', 'Де стати в Портоферрайо, чим Darsena Medicea відрізняється від ESAOM і поромного порту та куди піти у старому місті.', 'Compare the old-town Darsena Medicea with ESAOM and the separate ferry berths, and plan your time ashore in Portoferraio.'),
    point: [10.3308,42.8137], cover: 'tuscany-portoferraio',
    marina: ['Darsena Medicea', 'Calata Mazzini 37, Portoferraio', 'https://www.cosimodemedicisrl.it/la-darsena/', '+39 0565 944024', '09'],
    sight: ['Forte Falcone',10.3304,42.8168],
    arrival: t('Darsena Medicea находится у старого города. Для работ с лодкой отдельно запросите ESAOM, у которой своя марина и верфь. При входе различайте назначенный причал и паромные подходы.', 'Darsena Medicea лежить біля старого міста. Для робіт із човном окремо зверніться до ESAOM, де є власна марина й верф. На вході розрізняйте призначений причал і поромні підходи.', 'Darsena Medicea is the old-town yacht basin. For yard work, contact ESAOM separately as it runs its own marina and boatyard. Keep ferry approaches in mind when approaching your assigned berth.'),
    shore: t('От причала поднимитесь к Forte Falcone. На короткой остановке можно остаться в нижнем городе и пополнить запасы на крытом рынке.', 'Від причалу підніміться до Forte Falcone. На короткій зупинці можна залишитися в нижньому місті й поповнити запаси на критому ринку.', 'Walk up to Forte Falcone from the basin. On a shorter stop, stay in the lower town and provision at the covered market.'),
    transport: t('Экипаж с материка может прийти паромом из Пьомбино. Назначьте встречу у входа в Darsena Medicea и оставьте запас между прибытием парома и выходом яхты.', 'Екіпаж із материка може прибути поромом із Пйомбіно. Призначте зустріч біля входу до Darsena Medicea й залиште запас між прибуттям порома та виходом яхти.', 'Crew can cross from Piombino by ferry. Meet at the entrance to Darsena Medicea and leave a buffer between the ferry’s arrival and the yacht’s departure.'),
  },
  'porto-azzurro': {
    name: t('Порто-Адзурро', 'Порто-Адзурро', 'Porto Azzurro'),
    title: t('Порто-Адзурро на Эльбе: гостевая марина и прогулки', 'Порто-Адзурро на Ельбі: гостьова марина й прогулянки', 'Porto Azzurro Marina, Elba: visitor berths and town'),
    lead: t('Стоянка у набережной Порто-Адзурро, связь с мариной D’Alarcon и пешая прогулка от причала.', 'Стоянка біля набережної Порто-Адзурро, зв’язок із мариною D’Alarcon і піша прогулянка від причалу.', 'Plan a berth at the D’Alarcon marina on Elba’s east coast and explore Porto Azzurro’s waterfront on foot.'),
    point: [10.3976,42.7656], cover: 'tuscany-porto-azzurro',
    marina: ['D’Alarcon · Marina di Porto Azzurro', 'Lungomare Paride Adami 25, Porto Azzurro', 'https://visitelba.info/categorie-pubblica-utilita/porti-approdi-e-servizi-portuali/', '+39 0565 1935269', '10'],
    sight: ['Piazza Matteotti',10.3976,42.7662],
    arrival: t('Запрашивайте место в D’Alarcon. Для подхода с открытой стороны залива проверьте прогноз в восточном секторе Эльбы и уточните у марины назначенный понтон.', 'Запитуйте місце в D’Alarcon. Для підходу з відкритого боку затоки перевірте прогноз у східному секторі Ельби й уточніть у марини призначений понтон.', 'Request a berth at D’Alarcon. When approaching from the open side of the gulf, check the forecast for eastern Elba and confirm your assigned pontoon with the marina.'),
    shore: t('С причала выйдите к площади Маттеотти. Для более длинной прогулки проверьте участок прибрежной тропы в сторону Барбароссы.', 'Із причалу виходьте на площу Маттеотті. Для довшої прогулянки перевірте ділянку прибережної стежки в бік Барбаросси.', 'Step ashore onto Piazza Matteotti. For a longer walk, check the coastal path towards Barbarossa.'),
    transport: t('При пересадке с парома в Портоферрайо понадобится автобус или такси по остров. Назначьте встречу на Lungomare Paride Adami.', 'Після прибуття поромом у Портоферрайо знадобиться автобус або таксі через острів. Призначте зустріч на Lungomare Paride Adami.', 'If arriving by ferry at Portoferraio, take a bus or taxi across the island. Use Lungomare Paride Adami as your meeting point.'),
  },
  'marciana-marina': {
    name: t('Марчана-Марина', 'Марчана-Марина', 'Marciana Marina'),
    title: t('Марчана-Марина на Эльбе: причалы и прогулка в Котоне', 'Марчана-Марина на Ельбі: причали й прогулянка в Котоне', 'Marciana Marina, Elba: visitor berths and Cotone'),
    lead: t('Место для ночёвки на северо-западе Эльбы, связь с Porto di Marciana Marina и прогулка вдоль набережной.', 'Місце для ночівлі на північному заході Ельби, зв’язок із Porto di Marciana Marina й прогулянка вздовж набережної.', 'Plan an overnight stop in northwest Elba, contact the marina and walk the waterfront to the old Cotone district.'),
    point: [10.1944,42.8087], cover: 'tuscany-marciana-marina',
    marina: ['Porto di Marciana Marina', 'Lungomare, Marciana Marina', 'https://www.portodimarcianamarina.it/contact-us/', '+39 340 7960008', '09'],
    sight: ['Borgo del Cotone',10.1999,42.8062],
    arrival: t('Вызовите Porto di Marciana Marina на VHF 09 и уточните назначенного оператора и понтон. Сверяйте прогноз для северного берега Эльбы перед выбором ночёвки.', 'Викличте Porto di Marciana Marina на VHF 09 і уточніть призначеного оператора й понтон. Перед вибором ночівлі звірте прогноз для північного берега Ельби.', 'Call Porto di Marciana Marina on VHF 09 and confirm your assigned operator and pontoon. Check the forecast for Elba’s north coast before committing to an overnight stop.'),
    shore: t('Пройдите от башни у порта вдоль набережной до старого квартала Котоне. Для отдельной поездки в горную Марчану оставьте больше времени.', 'Пройдіть від башти біля порту набережною до старого кварталу Котоне. Для окремої поїздки до гірської Марчани залиште більше часу.', 'Walk from the harbour tower along the waterfront to old Cotone. Allow longer for a separate trip to Marciana in the hills.'),
    transport: t('От парома в Портоферрайо проверяйте автобус или такси до Marciana Marina. Для водителя добавьте слово Marina: горная Марчана находится в другом месте.', 'Від порома в Портоферрайо перевірте автобус або таксі до Marciana Marina. Для водія додайте слово Marina: гірська Марчана розташована в іншому місці.', 'Check buses or taxis from the Portoferraio ferry to Marciana Marina. Include “Marina” for the driver because the hill town of Marciana is a separate destination.'),
  },
};

export const tuscanyHarbours = Object.fromEntries(Object.entries(ports).map(([id, port]): [string, LocalHarbour] => {
  const [name, lon, lat] = port.sight;
  const landmarks: LocalHarbour['landmarks'] = [{name, point: [lon,lat], kind:'sight'}];
  if (port.train) landmarks.push({name: port.train[0], point: [port.train[1],port.train[2]], kind:'train'});
  return [id, {
    name: port.name, title: port.title, lead: port.lead, point: port.point, cover: port.cover, marinas: [id], landmarks,
    notes: [
      [t('Заход и стоянка','Захід і стоянка','Arrival and berthing'), port.arrival],
      [t('Куда пойти от причала','Куди піти від причалу','What to see from the quay'), port.shore],
    ],
    passages: [[t('Как добраться до яхты','Як дістатися до яхти','Getting to the boat'), port.transport]],
    sources: [[port.marina[0],port.marina[2]], ['Regione Toscana · Porti turistici', network], forecast],
  }];
}));
export const tuscanyMarinaContacts: Record<string, MarinaContact> = Object.fromEntries(Object.entries(ports).map(([id, port]) => {
  const [name, address, website, phone, channel] = port.marina;
  return [id, { name, address, website, phones: phone ? [{number: phone}] : [], radio: channel ? [{channel}] : [] }];
}));
export const tuscanyGuide = {
  country: t('Италия · Тосканское побережье','Італія · Тосканське узбережжя','Italy · Tuscan coast'),
  title: t('Тоскана и Эльба на яхте: марины, чартер и маршруты','Тоскана й Ельба на яхті: марини, чартер і маршрути','Sailing Tuscany and Elba: marinas, charter and routes'),
  lead: t('Где принять яхту в Тоскане, какой порт выбрать на Эльбе и как спланировать обратный переход на материк. Карта, контакты и трансферы.', 'Де прийняти яхту в Тоскані, який порт вибрати на Ельбі та як спланувати зворотний перехід на материк. Карта, контакти й трансфери.', 'Choose a charter base in Tuscany, compare harbours on Elba and plan your return to the mainland. Includes maps, marina contacts and crew transfers.'),
  cover: 'tuscany-portoferraio',
  shorePhoto: 'tuscany-marciana-marina',
  places: ['viareggio','livorno','san-vincenzo','piombino','scarlino','punta-ala','portoferraio','porto-azzurro','marciana-marina'].map(id => ({
    id, name: ports[id].name, note: ports[id].arrival, point: ports[id].point,
  })),
  plans: [
    [t('Первая неделя вокруг Эльбы','Перший тиждень навколо Ельби','A first week around Elba'),
      t('Из Скарлино или Пунта-Ала начните с востока острова, если прогноз подходит. Сравните Порто-Адзурро и Портоферрайо, прежде чем продолжать на северо-запад к Марчана-Марина. Последнюю ночь подберите так, чтобы утром осталось время на заправку и сдачу.', 'Зі Скарліно або Пунта-Ала почніть зі сходу острова, якщо прогноз підходить. Порівняйте Порто-Адзурро й Портоферрайо перед виходом на північний захід до Марчана-Марина. Останню ночівлю підберіть так, щоб уранці вистачило часу на заправлення й здавання.', 'From Scarlino or Punta Ala, start on the east side of Elba if the forecast suits. Compare Porto Azzurro and Portoferraio before continuing northwest to Marciana Marina. Choose the last overnight stop with time to refuel and return the boat.')],
    [t('Переход с севера и запас по погоде','Перехід із півночі й запас на погоду','Approaching from the north'),
      t('Если идёте из Лигурии, сравните Виареджо и Ливорно как остановки на пути к Эльбе, а Сан-Винченцо и Саливоли — как запасные стоянки на материке. Для захода на Капраю отдельно проверьте карту охраняемых зон и наличие места в гавани.', 'Якщо йдете з Лігурії, порівняйте Віареджо й Ліворно як зупинки на шляху до Ельби, а Сан-Вінченцо й Саліволі — як запасні стоянки на материку. Для заходу на Капраю окремо перевірте карту охоронних зон і місце в гавані.', 'From Liguria, compare Viareggio and Livorno for stops en route to Elba, and San Vincenzo and Salivoli as mainland alternatives. If adding Capraia, check its protected areas and harbour availability separately.')],
  ],
  season: [
    [t('Весна и осень','Весна й осінь','Spring and autumn'), t('Уточняйте часы работы портов и садитесь на ранние рейсы при смене экипажа. Для перехода сверяйте прибрежный прогноз и прогноз LaMMA по секторам Эльбы.', 'Уточнюйте години роботи портів і вибирайте ранні рейси при зміні екіпажу. Для переходу звіряйте прибережний прогноз і прогноз LaMMA за секторами Ельби.', 'Confirm harbour hours and choose early services for crew changes. For crossings, check the nearshore forecast and the appropriate LaMMA sector for Elba.')],
    [t('Лето','Літо','Summer'), t('Попросите подтверждение места на выходные. У паромных портов закладывайте время на трафик. На островах до постановки на якорь сверяйте правила для конкретной бухты.', 'Просіть підтвердження місця на вихідні. Біля поромних портів залишайте час на рух. На островах до постановки на якір звіряйте правила для конкретної бухти.', 'Get berth confirmation for weekends. Allow for ferry traffic near the ports. Before anchoring around the islands, check the rules for the specific bay.')],
  ],
  forecast,
  charter: [[t('Скарлино или Пунта-Ала','Скарліно чи Пунта-Ала','Scarlino or Punta Ala'),
    t('Сравните время трансфера с поезда, расписание приёмки и правила заправки. Для выхода за пределы Тосканского архипелага проверьте письменные условия оператора.', 'Порівняйте час трансферу від потяга, розклад приймання й правила заправлення. Для виходу за межі Тосканського архіпелагу перевірте письмові умови оператора.', 'Compare onward travel from the railway, handover slots and fuel arrangements. For a trip beyond the Tuscan Archipelago, check the operator’s written cruising limits.')]],
  shore: [[t('Крепости Портоферрайо и Котоне','Фортеці Портоферрайо й Котоне','Portoferraio’s forts and Cotone'),
    t('В Портоферрайо оставьте время на подъём к крепости и рынок, а в Марчана-Марина пройдите вдоль берега до рыбацкого квартала Котоне.', 'У Портоферрайо залиште час на підйом до фортеці й ринок, а в Марчана-Марина пройдіть берегом до рибальського кварталу Котоне.', 'Allow time for the fort and market in Portoferraio. In Marciana Marina follow the waterfront to the old fishing district of Cotone.')]],
  sources: [['Regione Toscana · Porti turistici',network], ['Parco Nazionale Arcipelago Toscano · Capraia',park], forecast],
} satisfies WorldGuide;
