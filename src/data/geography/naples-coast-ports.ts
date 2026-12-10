import type { LocalHarbour } from './local-harbours';
import type { MarinaContact } from './marina-contacts';

type Copy = LocalHarbour['lead'];
type Point = LocalHarbour['point'];
type Port = {
  name: Copy;
  title: Copy;
  lead: Copy;
  point: Point;
  cover: LocalHarbour['cover'];
  marina: [string, string, string, string?, string?];
  sight: [string, Point];
  train?: [string, Point];
  arrival: Copy;
  shore: Copy;
  transport: Copy;
  references: LocalHarbour['sources'];
};
const t = (...copy: Copy) => copy;
const nettuno: [string, string] = ['Regno di Nettuno · Zoning', 'https://nettunoamp.it/area-protetta.php'];
const caremar: [string, string] = ['Caremar · Timetables', 'https://mobile.caremar.it/it/'];
const ports: Record<string, Port> = {
  'ischia-porto': {
    name: t('Искья-Порто', 'Іскія-Порто', 'Ischia Porto'),
    title: t('Искья-Порто на яхте: Portosalvo и Арагонский замок', 'Іскія-Порто на яхті: Portosalvo й Арагонський замок', 'Ischia Porto by yacht: Portosalvo and the Aragonese Castle'),
    lead: t('Где искать гостевой причал в главной гавани Искьи, как встретить паром и доехать до замка.', 'Де шукати гостьовий причал у головній гавані Іскії, як зустріти пором і доїхати до замку.', 'Find a visitor berth in Ischia’s main harbour, meet crew from the ferry and visit the castle.'),
    point: [13.9372,40.7465], cover: 'naples-ischia-porto',
    marina: ['Marina Portosalvo · Ischia Risorsa Mare', 'Riva Destra, Porto d’Ischia', 'https://www.marinaischia.it/', undefined, '74'],
    sight: ['Castello Aragonese', [13.9646,40.7315]],
    arrival: t('Гостевое место запрашивайте у Portosalvo. Согласуйте время подхода с мариной: пассажирские суда пользуются той же гаванью. Для высадки на Искья-Понте не рассчитывайте найти причал у замка.', 'Запитуйте гостьове місце в Portosalvo. Погодьте час підходу з мариною: пасажирські судна користуються тією ж гаванню. Для висадки в Іскія-Понте не розраховуйте знайти причал біля замку.', 'Request a berth from Portosalvo and agree your approach time with the marina. Passenger vessels use the same harbour. Do not count on finding a berth beside the castle in Ischia Ponte.'),
    shore: t('На одну вечернюю прогулку хватит набережной Riva Destra. Для замка перейдите в район Искья-Понте и заложите время на подъём. За ужином попробуйте coniglio all’ischitana, если его готовят в этот день.', 'На одну вечірню прогулянку вистачить набережної Riva Destra. Для замку перейдіть до району Іскія-Понте й залиште час на підйом. На вечерю спробуйте coniglio all’ischitana, якщо його готують цього дня.', 'Riva Destra is enough for an evening stroll. For the castle, continue to Ischia Ponte and allow time for the climb. Ask whether coniglio all’ischitana, the island’s rabbit dish, is on the menu.'),
    transport: t('В билете до Искьи сверяйте именно Ischia Porto. Казамиччола и Форио — отдельные порты. Договоритесь встретиться у входа к понтону, а не просто «в порту».', 'У квитку до Іскії перевірте саме Ischia Porto. Казаміччола та Форіо — окремі порти. Домовтеся зустрітися біля входу до понтона, а не просто «в порту».', 'Check that your ticket lists Ischia Porto. Casamicciola and Forio are different ports. Agree to meet at the pontoon entrance, not just “at the port”.'),
    references: [caremar, nettuno, ['Castello Aragonese', 'https://castelloaragoneseischia.com/']],
  },
  casamicciola: {
    name: t('Казамиччола', 'Казаміччола', 'Casamicciola'),
    title: t('Казамиччола на яхте: марина и северный берег Искьи', 'Казаміччола на яхті: марина й північний берег Іскії', 'Casamicciola by yacht: marina and Ischia’s north coast'),
    lead: t('Гостевые места, связь с мариной и пересадка с парома у набережной Казамиччола-Терме.', 'Гостьові місця, зв’язок із мариною й пересадка з порома біля набережної Казаміччола-Терме.', 'Visitor berths, marina contacts and ferry connections in Casamicciola Terme.'),
    point: [13.9122,40.7512], cover: 'naples-casamicciola',
    marina: ['Marina di Casamicciola', 'Porto turistico, Casamicciola Terme','https://www.marinadicasamicciola.it/en/', '+39 081 996535','08'],
    sight: ['Piazza Marina', [13.9072,40.7479]],
    arrival: t('На VHF 08 отвечает Marina di Casamicciola. Уточните конкретный понтон и допустимую осадку у назначенного места. Если вам подтвердил стоянку другой оператор в гавани, пользуйтесь его инструкциями.', 'На VHF 08 відповідає Marina di Casamicciola. Уточніть конкретний понтон і допустиму осадку призначеного місця. Якщо стоянку підтвердив інший оператор гавані, дотримуйтеся його вказівок.', 'VHF 08 is for Marina di Casamicciola. Confirm the pontoon and draught at your allocated berth. If booked with another operator in the harbour, use that operator’s instructions.'),
    shore: t('Для короткой остановки подойдёт прогулка по набережной от Piazza Marina. Для термального парка Castiglione выделите отдельное время и сначала проверьте сезон работы.', 'Для короткої зупинки прогуляйтеся набережною від Piazza Marina. На термальний парк Castiglione виділіть окремий час і спочатку перевірте сезон роботи.', 'Take a short harbour walk from Piazza Marina. Give Castiglione thermal park a separate outing and check its opening season first.'),
    transport: t('Если часть команды приезжает с материка, ищите рейс именно в Casamicciola. Для автобуса вдоль северного берега точкой встречи лучше указать площадь или вход в яхтенную гавань.', 'Якщо частина екіпажу їде з материка, шукайте рейс саме до Casamicciola. Для автобуса вздовж північного берега місцем зустрічі краще вказати площу або вхід до яхтової гавані.', 'For crew arriving from the mainland, look for a sailing to Casamicciola specifically. For an island bus pickup, use the square or the yacht harbour entrance as the meeting point.'),
    references: [caremar, nettuno],
  },
  'lacco-ameno': {
    name: t('Лакко-Амено','Лакко-Амено','Lacco Ameno'),
    title: t('Лакко-Амено на яхте: марина, скала Фунго и Питекузы','Лакко-Амено на яхті: марина, скеля Фунго й Пітекузи','Lacco Ameno by yacht: marina, Fungo rock and Pithecusae'),
    lead: t('Где запросить место у Виа-Литоранеа и что посмотреть на берегу между Казамиччолой и Форио.', 'Де запитати місце біля Віа-Літоранеа і що подивитися на березі між Казаміччолою та Форіо.', 'Book near Via Litoranea and explore the shore between Casamicciola and Forio.'),
    point: [13.8930,40.7530], cover: 'naples-lacco-ameno',
    marina: ['Marina di Lacco Ameno · Marina del Capitello','SS270 · Via Litoranea, Lacco Ameno','https://www.marinadilaccoameno.com/en/contacts.html','+39 081 903075','10'],
    sight: ['Il Fungo', [13.8895,40.7535]],
    arrival: t('Для Marina del Capitello запрашивайте стоянку через её форму. На подходе уточните у оператора по VHF 10, к какой части причала идти. Скала Фунго — ориентир для прогулки, не точка захода.', 'Для Marina del Capitello запитуйте стоянку через її форму. На підході уточніть в оператора на VHF 10, до якої частини причалу йти. Скеля Фунго — орієнтир для прогулянки, а не точка заходу.', 'Use Marina del Capitello’s form to request a berth. On approach, ask on VHF 10 which part of the quay to use. Fungo rock is a landmark for visitors, not an approach waypoint.'),
    shore: t('От марины пройдите к скале Фунго и дальше к музею Питекуз в Villa Arbusto. На купание в Сан-Монтано выделите отдельное время.', 'Від марини пройдіть до скелі Фунго й далі до музею Пітекуз у Villa Arbusto. На купання в Сан-Монтано залиште окремий час.', 'Walk past Fungo rock to the Pithecusae museum at Villa Arbusto. Allow separate time if you want to swim in San Montano.'),
    transport: t('С материка удобнее ориентироваться на рейс до Казамиччолы или Форио и затем автобус или такси. Водителю отправьте название марины и Via Litoranea.', 'З материка зручно шукати рейс до Казаміччоли або Форіо, а далі автобус чи таксі. Водієві надішліть назву марини й Via Litoranea.', 'Travel via Casamicciola or Forio, then take a bus or taxi. Give the driver the marina name and Via Litoranea.'),
    references: [caremar, nettuno],
  },
  forio: {
    name: t('Форио','Форіо','Forio'),
    title: t('Форио на яхте: гостевой причал и запад Искьи','Форіо на яхті: гостьовий причал і захід Іскії','Forio by yacht: visitor berths on western Ischia'),
    lead: t('Как связаться с мариной у площади Коломбо, где гулять в старом Форио и как добраться до сада Ла-Мортелла.', 'Як зв’язатися з мариною біля площі Коломбо, де гуляти в старому Форіо і як дістатися саду Ла-Мортелла.', 'Contact the marina at Piazzale Cristoforo Colombo, walk old Forio and visit La Mortella gardens.'),
    point: [13.8557,40.7396], cover: 'naples-forio',
    marina: ['Marina di Forio','Piazzale Cristoforo Colombo, Forio','https://www.marinadiforio.it/en/services','+39 081 997715','06'],
    sight: ['Chiesa del Soccorso', [13.8547,40.7372]],
    arrival: t('Бронируйте Marina di Forio, а перед входом связывайтесь с ней на VHF 06. Если на западном берегу волнение, запросите фактическое состояние входа и сравните с вариантом на северном берегу.', 'Бронюйте Marina di Forio, а перед входом зв’язуйтеся з нею на VHF 06. Якщо на західному березі хвиля, запитайте про фактичний стан входу й порівняйте з варіантом на північному березі.', 'Book with Marina di Forio and contact it on VHF 06 before entry. If swell affects the west coast, ask about actual entrance conditions and compare a north-coast alternative.'),
    shore: t('От причалов пройдите к башне Торрионе и белой церкви Соккорсо на мысу. Сад Ла-Мортелла находится за пределами центра, поэтому на него лучше выделить полдня.', 'Від причалів пройдіть до вежі Торріоне й білої церкви Соккорсо на мисі. Сад Ла-Мортелла розташований поза центром, тож на нього краще виділити пів дня.', 'Walk from the quay to the Torrione tower and the white Soccorso church on the headland. Give La Mortella gardens half a day, as they are outside the centre.'),
    transport: t('Проверьте, есть ли подходящий пассажирский рейс прямо до Форио. Если билет до Искья-Порто или Казамиччолы, заложите наземный трансфер до площади Коломбо.', 'Перевірте, чи є зручний пасажирський рейс прямо до Форіо. Якщо квиток до Іскія-Порто чи Казаміччоли, закладіть наземний трансфер до площі Коломбо.', 'Check whether a passenger service calls at Forio. For a ticket to Ischia Porto or Casamicciola, add an overland transfer to Piazzale Cristoforo Colombo.'),
    references: [['Giardini La Mortella','https://www.lamortella.org/en/'], nettuno],
  },
  'sant-angelo': {
    name: t('Сант-Анджело','Сант-Анджело','Sant’Angelo'),
    title: t('Сант-Анджело на яхте: марина и южный берег Искьи','Сант-Анджело на яхті: марина й південний берег Іскії','Sant’Angelo by yacht: marina and southern Ischia'),
    lead: t('Контакты небольшой марины, прогулка к перешейку и дорога к яхте из паромного порта.', 'Контакти невеликої марини, прогулянка до перешийка й дорога до яхти з поромного порту.', 'Find the small marina, walk the isthmus and reach the boat from an island ferry port.'),
    point: [13.8943,40.6977], cover: 'naples-sant-angelo',
    marina: ['Marina di Sant’Angelo','Via Nazario Sauro 21, Serrara Fontana','https://www.marinadisantangelo.it/it/il-porto','+39 081 999932','06'],
    sight: ['Istmo di Sant’Angelo', [13.8931,40.6963]],
    arrival: t('Попросите место у Marina di Sant’Angelo и заранее сообщите ширину и осадку. По подходу сверяйтесь с планом марины и прогнозом для южного берега. Перед якорной стоянкой проверьте правила Regno di Nettuno.', 'Запитайте місце в Marina di Sant’Angelo й завчасно повідомте ширину й осадку. Для підходу звірте план марини й прогноз для південного берега. Перед якірною стоянкою перевірте правила Regno di Nettuno.', 'Ask Marina di Sant’Angelo for a berth and give your beam and draught in advance. Use the marina plan and a south-coast forecast for the approach. Check Regno di Nettuno rules before anchoring.'),
    shore: t('Пройдите от площади на узкий перешеек под скалой. Если есть больше времени, оставьте запас на прогулку к термальным площадкам и берегу в сторону Маронти.', 'Пройдіть від площі на вузький перешийок під скелею. Якщо часу більше, залиште запас на прогулянку до термальних місць і узбережжя в бік Маронті.', 'Walk from the square onto the narrow isthmus below the rock. With more time, explore the thermal spots and coast in the direction of Maronti.'),
    transport: t('Из паромной гавани Искьи понадобится наземный трансфер. С тяжёлыми сумками уточните у марины, где заканчивается автомобильный подъезд к посёлку.', 'З поромної гавані Іскії знадобиться наземний трансфер. З важкими сумками уточніть у марини, де закінчується автомобільний під’їзд до селища.', 'Plan an overland transfer from your ferry port. With heavy bags, ask the marina where vehicle access to the village ends.'),
    references: [nettuno],
  },
  chiaiolella: {
    name: t('Кьяйолелла','К’яйолелла','Chiaiolella'),
    title: t('Кьяйолелла на яхте: причалы у Вивары на Прочиде','К’яйолелла на яхті: причали біля Вівари на Прочиді','Chiaiolella by yacht: Procida berths near Vivara'),
    lead: t('Где встать на юге Прочиды и как добраться до пляжа Чираччелло от понтона.', 'Де стати на півдні Прочиди та як дістатися пляжу Чіраччелло від понтона.', 'Find a berth on southern Procida and walk from the pontoon to Ciracciello beach.'),
    point: [14.0038,40.7485], cover: 'procida-chiaiolella',
    marina: ['Ippocampo · Chiaiolella','Via Marina Chiaiolella, Procida','https://www.ippocampoprocida.com/ormeggio/','+39 081 18087940'],
    sight: ['Spiaggia di Ciracciello', [14.0016,40.7503]],
    arrival: t('Запрашивайте место у Ippocampo под конкретные размеры яхты. Не путайте Кьяйолеллу с яхтенной базой в Марина-Гранде. Перед заходом в район Вивары и постановкой на якорь проверьте зоны морского парка.', 'Запитуйте місце в Ippocampo під конкретні розміри яхти. Не плутайте К’яйолеллу з яхтовою базою в Марина-Гранде. Перед заходом у район Вівари й постановкою на якір перевірте зони морського парку.', 'Ask Ippocampo for a berth that fits your yacht. Chiaiolella is separate from the Marina Grande charter base. Check marine park zones before approaching Vivara or anchoring.'),
    shore: t('С причала пройдите к пляжу Чираччелло и набережной. Вид на Вивару открывается с берега Прочиды. Доступ на сам остров не закладывайте без проверки правил посещения.', 'З причалу пройдіть до пляжу Чіраччелло й набережної. Краєвид на Вівару відкривається з берега Прочиди. Доступ на сам острів не плануйте без перевірки правил відвідування.', 'Walk from the quay to Ciracciello beach and the waterfront. See Vivara from the Procida shore. Check visitor access before planning to cross to the island itself.'),
    transport: t('Паром высаживает в Марина-Гранде. Для встречи на яхте нужен отдельный переезд через остров. С багажом отправьте водителю название Ippocampo и номер понтона.', 'Пором висаджує в Марина-Гранде. Для зустрічі на яхті потрібен окремий переїзд через острів. Якщо є багаж, надішліть водієві назву Ippocampo й номер понтона.', 'Ferries land at Marina Grande. Reaching the yacht requires a separate trip across Procida. With luggage, give the driver the Ippocampo name and pontoon number.'),
    references: [nettuno, caremar],
  },
  sorrento: {
    name: t('Сорренто','Сорренто','Sorrento'),
    title: t('Сорренто на яхте: гостевые причалы Марина-Пиккола','Сорренто на яхті: гостьові причали Марина-Піккола','Sorrento by yacht: Marina Piccola visitor berths'),
    lead: t('Где запросить стоянку в Сорренто, как подняться от причала в центр и встретить экипаж с поезда.', 'Де запитати стоянку в Сорренто, як піднятися від причалу до центру й зустріти екіпаж із потяга.', 'Request a berth in Sorrento, reach the town above the harbour and meet crew from the train.'),
    point: [14.3781,40.6298], cover: 'naples-sorrento',
    marina: ['Consorzio Porto Turistico Marina Piccola', 'Via Marina Piccola, Sorrento', 'https://www.portoturisticosorrento.com/it/contattaci', '+39 081 8786760'],
    sight: ['Villa Comunale', [14.3736,40.6277]],
    train: ['Stazione di Sorrento', [14.3798,40.6262]],
    arrival: t('Для стоянки на ночь запросите место в Марина-Пиккола у консорциума. Подтвердите понтон и способ связи. Марина-Гранде — отдельная гавань. Сама по себе бронь пассажирского или прогулочного рейса места для яхты не даёт.', 'Для ночівлі запитайте місце в Марина-Піккола в консорціуму. Підтвердьте понтон і спосіб зв’язку. Марина-Гранде — окрема гавань. Квиток на пасажирський чи прогулянковий рейс не дає місця для яхти.', 'For an overnight stay, request a berth from the Marina Piccola consortium and confirm the pontoon and contact method. Marina Grande is a different harbour. A passenger or excursion booking does not secure a yacht berth.'),
    shore: t('Поднимитесь к Villa Comunale и пройдите до Piazza Tasso. Для обеда у воды можно спуститься в Марина-Гранде. В центре попробуйте свежую выпечку с местным лимоном.', 'Підніміться до Villa Comunale й пройдіть до Piazza Tasso. Для обіду біля води можна спуститися в Марина-Гранде. У центрі спробуйте свіжу випічку з місцевим лимоном.', 'Go up to Villa Comunale and continue to Piazza Tasso. For lunch by the water walk down to Marina Grande, or try a local lemon pastry in the centre.'),
    transport: t('От станции Сорренто до гавани есть перепад высот. С чемоданами проверьте работу лифта у Villa Comunale или сразу договоритесь о высадке у Марина-Пиккола.', 'Від станції Сорренто до гавані є перепад висот. З валізами перевірте роботу ліфта біля Villa Comunale або домовтеся про висадку біля Марина-Піккола.', 'The station sits uphill from the harbour. With suitcases, check the Villa Comunale lift or arrange a drop-off directly at Marina Piccola.'),
    references: [['EAV · Train services','https://www.eavsrl.it/'], ['Nautica Sic Sic · Port access','https://www.nauticasicsic.com/it/contatti']],
  },
  'castellammare-di-stabia': {
    name: t('Кастелламмаре-ди-Стабия','Кастелламмаре-ді-Стабія','Castellammare di Stabia'),
    title: t('Кастелламмаре-ди-Стабия на яхте: Marina di Stabia','Кастелламмаре-ді-Стабія на яхті: Marina di Stabia','Castellammare di Stabia by yacht: Marina di Stabia'),
    lead: t('Где запросить гостевое место и сервис для яхты, как встретить экипаж и съездить на виллы Стабий.', 'Де запитати гостьове місце й сервіс для яхти, як зустріти екіпаж і з’їздити на вілли Стабій.', 'Request a berth or boatyard service, arrange crew transfers and visit the villas of ancient Stabiae.'),
    point: [14.4720,40.7172], cover: 'naples-castellammare-di-stabia',
    marina: ['Marina di Stabia','Via A. De Gasperi 313, Castellammare di Stabia','https://www.marinadistabia.it/marina-di-stabia/contatti/','+39 081 8716871','69'],
    sight: ['Villa San Marco · Stabiae', [14.5026,40.6992]],
    arrival: t('Marina di Stabia и центральный порт Кастелламмаре — разные точки. На VHF 69 работает Marina di Stabia. Место на воде и работы у верфи согласуйте отдельно, особенно если нужен подъём.', 'Marina di Stabia й центральний порт Кастелламмаре — різні точки. На VHF 69 працює Marina di Stabia. Місце на воді й роботи на верфі погодьте окремо, особливо якщо потрібен підйом.', 'Marina di Stabia is separate from the central port. VHF 69 reaches Marina di Stabia. Book a berth and boatyard work separately, especially when you need a lift out.'),
    shore: t('Для прогулки по городу съездите к набережной Castellammare. На виллы Сан-Марко и Арианна лучше выделить отдельную поездку и заранее сверить режим посещения.', 'Для прогулянки містом з’їздіть до набережної Castellammare. На вілли Сан-Марко й Аріанна краще виділити окрему поїздку й завчасно звірити режим відвідування.', 'For a town walk, head to Castellammare’s waterfront. Make a separate trip to Villa San Marco and Villa Arianna and check visiting hours in advance.'),
    transport: t('Из Неаполя можно добраться поездом до Кастелламмаре. Для последнего участка укажите водителю Via A. De Gasperi 313, чтобы он не отвёз экипаж в центральный порт.', 'З Неаполя можна дістатися потягом до Кастелламмаре. Для останньої ділянки вкажіть водієві Via A. De Gasperi 313, щоб він не відвіз екіпаж у центральний порт.', 'Take the train from Naples to Castellammare, then give your driver Via A. De Gasperi 313 so they do not drop the crew at the central port.'),
    references: [['Pompeii Archaeological Park · Stabiae','https://pompeiisites.org/en/stabiae/'], ['EAV · Train services','https://www.eavsrl.it/']],
  },
};

export const naplesCoastPorts = Object.fromEntries(Object.entries(ports).map(([id, port]): [string, LocalHarbour] => {
  const landmarks: LocalHarbour['landmarks'] = [{ name: port.sight[0], point: port.sight[1], kind: 'sight' }];
  if (port.train) landmarks.push({ name: port.train[0], point: port.train[1], kind: 'train' });
  return [id, {
    name: port.name, title: port.title, lead: port.lead, point: port.point, cover: port.cover, landmarks,
    notes: [
      [t('Заход и стоянка', 'Захід і стоянка', 'Arrival and berthing'), port.arrival],
      [t('Что посмотреть на берегу', 'Що подивитися на березі', 'What to see ashore'), port.shore],
    ],
    passages: [[t('Как добраться до яхты','Як дістатися до яхти','Getting to the boat'), port.transport]],
    sources: [[port.marina[0], port.marina[2]], ...port.references],
  }];
}));
export const naplesCoastMarinaContacts: Record<string, MarinaContact> = Object.fromEntries(Object.entries(ports).map(([id, port]) => {
  const [name, address, website, phone, channel] = port.marina;
  return [id, { name, address, website, phones: phone ? [{ number: phone }] : [], radio: channel ? [{ channel }] : [] }];
}));
