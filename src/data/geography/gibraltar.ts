import type { LocalHarbour } from './local-harbours';
import type { WorldGuide } from './world-sailing';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];
type Link = [string, string];
const privateMarinas: Link = ['Gibraltar Port Authority · Private marinas', 'https://www.gibraltarport.com/yachting/private-marinas'];
const clearance: Link = ['Gibraltar Port Authority · Clearance', 'https://www.gibraltarport.com/yachting/clearance-formalities'];
const ocean: Link = ['Ocean Village & Marina Bay · Arrival and pilotage', 'https://marinabay.gi/berthing-pilotage/'];
const queensway: Link = ['Queensway Quay · Information for visiting boats', 'https://queenswayquay.com/useful-information-for-berth-holders/'];
const alcaidesa: Link = ['Alcaidesa Marina · Facilities and arrival', 'https://alcaidesamarina.com/en/services/facilities-and-services/'];
const sotogrande: Link = ['Puerto Sotogrande · Harbour office', 'https://puertosotogrande.es/en/contact/'];
export const straitForecast: Link = ['AEMET · Predicción marítima', 'https://www.aemet.es/es/eltiempo/prediccion/maritima'];
export const straitTides: Link = ['Puertos del Estado · PORTUS', 'https://portus.puertos.es/'];

export const straitPorts = {
  'ocean-village': {
    name: t('Ocean Village и Marina Bay', 'Ocean Village і Marina Bay', 'Ocean Village and Marina Bay'),
    title: t('Ocean Village и Marina Bay в Гибралтаре', 'Ocean Village і Marina Bay в Гібралтарі', 'Ocean Village and Marina Bay, Gibraltar'),
    lead: t('Две соседние гавани у аэропорта с общим офисом. Где запросить место и что уточнить перед заходом.', 'Дві сусідні гавані біля аеропорту зі спільним офісом. Де запитати місце й що уточнити перед заходом.', 'Two adjacent marinas near the airport with a shared office. Where to ask for a berth and what to check on arrival.'),
    point: [-5.3533, 36.1479],
    cover: 'strait-ocean-village',
    shorePhoto: 'strait-gibraltar-bay',
    landmarks: [{name:'Casemates Square',point:[-5.3532,36.1445]}],
    notes: [
      [t('Заход и приём экипажа', 'Захід і приймання екіпажу', 'Arrival and crew formalities'), t('У Ocean Village и Marina Bay общий офис на VHF 71. Сообщите размеры яхты и попросите номер понтона. Уточните предварительную декларацию через марину и заранее откройте схему захода: у взлётной полосы действуют ограничения для высоких мачт.', 'В Ocean Village і Marina Bay спільний офіс на VHF 71. Повідомте розміри яхти й запитайте номер понтона. Уточніть попередню декларацію через марину й заздалегідь відкрийте схему заходу: біля злітної смуги діють обмеження для високих щогл.', 'Ocean Village and Marina Bay share an office on VHF 71. Give your boat dimensions and ask for the pontoon. Confirm the pre-arrival declaration with the marina and consult its approach diagram for mast height restrictions near the runway.')],
      [t('От причала к старому городу', 'Від причалу до старого міста', 'From the berth into town'), t('За короткой прогулкой идите к Casemates Square и по Main Street. Для Верхней скалы выделите отдельное время. В пекарне можно спросить местную калентиту — лепёшку из нутовой муки.', 'Для короткої прогулянки йдіть до Casemates Square і далі Main Street. На Верхню скелю виділіть окремий час. У пекарні можна запитати місцеву калентіту — корж із нутового борошна.', 'For a short walk, head to Casemates Square and along Main Street. Allow a separate visit for the Upper Rock. Ask in a bakery for calentita, a local chickpea-flour bake.')],
    ],
    sources: [ocean, privateMarinas, clearance],
  },
  'queensway-quay': {
    name: t('Queensway Quay', 'Queensway Quay', 'Queensway Quay'),
    title: t('Queensway Quay в Гибралтаре: гостевая стоянка', 'Queensway Quay у Гібралтарі: гостьова стоянка', 'Queensway Quay, Gibraltar: visiting by yacht'),
    lead: t('Марина у Ragged Staff Wharf, ближе к южной части центра. Как запросить гостевой причал и куда пройти от марины.', 'Марина біля Ragged Staff Wharf, ближче до південної частини центру. Як запитати гостьовий причал і куди піти від марини.', 'A marina at Ragged Staff Wharf, close to the south end of the town centre. Visitor berths and places to walk ashore.'),
    point: [-5.3560, 36.1349],
    cover: 'strait-queensway',
    landmarks: [{name:'Trafalgar Cemetery',point:[-5.3519,36.1337]},{name:'Commonwealth Park',point:[-5.3550,36.1381]}],
    notes: [
      [t('Кого вызвать на 71-м канале', 'Кого викликати на 71-му каналі', 'Who to call on channel 71'), t('При подходе назовите позывной Queensway Quay Marina. На том же канале работает Ocean Village, поэтому укажите марину по имени. До выхода согласуйте гостевое место, время прибытия и оформление через выбранную марину.', 'На підході назвіть позивний Queensway Quay Marina. На тому самому каналі працює Ocean Village, тож назвіть потрібну марину. До виходу узгодьте гостьове місце, час прибуття й оформлення через обрану марину.', 'On approach, use the call sign Queensway Quay Marina. Ocean Village uses the same channel, so name the marina you want. Before departure, confirm a visitor berth, ETA and clearance arrangements with the office.')],
      [t('Прогулка по южной части центра', 'Прогулянка південною частиною центру', 'A walk through the south end of town'), t('От Ragged Staff Wharf можно пройти через Commonwealth Park к старому городу или свернуть к Trafalgar Cemetery. На береговой день оставьте время на Верхнюю скалу и природный заповедник.', 'Від Ragged Staff Wharf можна пройти через Commonwealth Park до старого міста або звернути до Trafalgar Cemetery. У день на березі залиште час на Верхню скелю й природний заповідник.', 'Walk from Ragged Staff Wharf via Commonwealth Park to the old town, or turn towards Trafalgar Cemetery. On a longer shore day, allow for the Upper Rock nature reserve.')],
    ],
    sources: [queensway, privateMarinas, clearance],
  },
  'la-linea': {
    name: t('Ла-Линеа · Alcaidesa Marina', 'Ла-Лінеа · Alcaidesa Marina', 'La Línea · Alcaidesa Marina'),
    title: t('Alcaidesa Marina в Ла-Линее: испанская сторона залива', 'Alcaidesa Marina в Ла-Лінеа: іспанський бік затоки', 'Alcaidesa Marina, La Línea: the Spanish side of Gibraltar Bay'),
    lead: t('Гостевая стоянка рядом с границей Гибралтара. Кого вызвать, где искать ремонт и что посмотреть в Ла-Линее.', 'Гостьова стоянка біля кордону Гібралтару. Кого викликати, де шукати ремонт і що подивитися в Ла-Лінеа.', 'A visitor marina near the Gibraltar border. Who to call, where to enquire about repairs and what to see in La Línea.'),
    point: [-5.3573, 36.1568],
    cover: 'strait-la-linea',
    shorePhoto: 'strait-gibraltar-bay',
    landmarks: [{name:'Plaza de la Iglesia',point:[-5.3484,36.1617]}],
    notes: [
      [t('Подход и судоремонт', 'Підхід і судноремонт', 'Approach and boatyard'), t('Запросите место у Alcaidesa на VHF 9 до входа. У марины есть отдельная площадка и подъёмное оборудование. Если нужен ремонт, заранее подтвердите возможности подъёма по ширине и массе яхты и согласуйте время с верфью. Морской заход в Испанию и сухопутная прогулка в Гибралтар оформляются по своим правилам.', 'Запитайте місце в Alcaidesa на VHF 9 до входу. У марини є окремий майданчик і підіймальне обладнання. Для ремонту заздалегідь підтвердьте можливість підйому за шириною й масою яхти та узгодьте час із верф’ю. Морський захід в Іспанію й сухопутна прогулянка в Гібралтар мають окремі правила.', 'Call Alcaidesa on VHF 9 before entry. The marina has a separate boatyard and lifting equipment. If you need work done, confirm beam and weight limits and arrange a slot with the yard. Entry to Spain by sea and a land visit to Gibraltar involve separate procedures.')],
      [t('Ла-Линеа пешком', 'Ла-Лінеа пішки', 'La Línea on foot'), t('В центре прогуляйтесь по площади у церкви La Inmaculada. За обедом поищите жареную рыбу по-андалусски. Для прогулки с видом на скалу выбирайте набережную со стороны залива.', 'У центрі прогуляйтеся площею біля церкви La Inmaculada. На обід пошукайте смажену рибу по-андалуськи. Для прогулянки з видом на скелю оберіть набережну з боку затоки.', 'Walk to the square by La Inmaculada in the centre and look for Andalusian fried fish at lunch. For a view of the Rock, follow the promenade on the bay side.')],
    ],
    sources: [alcaidesa, ['Alcaidesa · Marina office', 'https://alcaidesamarina.com/en/contact/']],
  },
  sotogrande: {
    name: t('Сотогранде', 'Сотогранде', 'Sotogrande'),
    title: t('Пуэрто-Сотогранде: яхтенная марина у устья Гуадиаро', 'Пуерто-Сотогранде: яхтова марина біля гирла Гвадіаро', 'Puerto Sotogrande: yacht marina by the Guadiaro estuary'),
    lead: t('Стоянка к востоку от Гибралтарского залива: связь с капитанией, гостевые места и прогулка к устью реки.', 'Стоянка на схід від Гібралтарської затоки: зв’язок із капітанією, гостьові місця й прогулянка до гирла річки.', 'A berth east of Gibraltar Bay: harbour-office contact, visitor berths and a walk to the river estuary.'),
    point: [-5.2702, 36.2894],
    cover: 'strait-sotogrande',
    landmarks: [{name:'Estuario del Río Guadiaro',point:[-5.2807,36.2786]}],
    notes: [
      [t('Гостевое место и услуги', 'Гостьове місце й послуги', 'Visitor berths and services'), t('Puerto Sotogrande принимает вызовы на VHF 9. Укажите длину, ширину, осадку и время подхода. У порта есть верфь и магазин снастей. Для стоянки перед переходом через пролив сравните прогноз на открытом берегу с условиями в Гибралтарском заливе.', 'Puerto Sotogrande приймає виклики на VHF 9. Назвіть довжину, ширину, осадку й час підходу. У порту є верф і крамниця спорядження. Для стоянки перед переходом через протоку порівняйте прогноз на відкритому березі з умовами в Гібралтарській затоці.', 'Puerto Sotogrande listens on VHF 9. Give your length, beam, draught and ETA. The port has a boatyard and chandlery. Before a strait passage, compare the open-coast forecast with conditions inside Gibraltar Bay.')],
      [t('От каналов к устью Гуадиаро', 'Від каналів до гирла Гвадіаро', 'From the canals to the Guadiaro estuary'), t('Пройдите от причалов вдоль каналов к пляжу. Для прогулки у устья Гуадиаро держитесь обозначенных троп: здесь охраняемое водно-болотное угодье. У марины можно пообедать рыбой и морепродуктами.', 'Пройдіть від причалів уздовж каналів до пляжу. Біля гирла Гвадіаро тримайтеся позначених стежок: тут охоронюване водно-болотне угіддя. Біля марини можна пообідати рибою й морепродуктами.', 'Follow the marina canals towards the beach. Keep to marked trails around the Guadiaro estuary, a protected wetland. The marina waterfront has places for a fish or seafood lunch.')],
    ],
    sources: [sotogrande, ['Puerto Sotogrande · Berths', 'https://puertosotogrande.es/en/berths/']],
  },
  ceuta: {
    name: t('Сеута', 'Сеута', 'Ceuta'),
    title: t('Сеута на яхте: причалы Marina de Ceuta', 'Сеута на яхті: причали Marina de Ceuta', 'Ceuta by yacht: Marina de Ceuta'),
    lead: t('Гостевая гавань у старого города на южном берегу пролива. Паромный трафик, связь с мариной и остановка на берегу.', 'Гостьова гавань біля старого міста на південному березі протоки. Поромний рух, зв’язок із мариною й зупинка на березі.', 'A visitor harbour by the old town on the south shore of the strait. Ferry traffic, marina contacts and places to go ashore.'),
    point: [-5.3090,35.8882],
    cover: 'strait-ceuta',
    landmarks: [{name:'Murallas Reales',point:[-5.3179,35.8888]}],
    notes: [
      [t('Заход с пролива', 'Захід із протоки', 'Arrival from the strait'), t('Просите гостевое место у Marina de Ceuta на VHF 9. У порта интенсивное паромное движение. Уточните точку ожидания и правила оформления для последнего порта выхода, особенно если переходите из Марокко или Гибралтара.', 'Просіть гостьове місце в Marina de Ceuta на VHF 9. Біля порту інтенсивний поромний рух. Уточніть точку очікування й правила оформлення для останнього порту виходу, особливо якщо переходите з Марокко чи Гібралтару.', 'Call Marina de Ceuta for a berth on VHF 9. The harbour handles busy ferry traffic. Confirm where to wait and what formalities apply to your last port, especially from Morocco or Gibraltar.')],
      [t('Крепостные стены от причала', 'Фортечні мури від причалу', 'City walls from the berth'), t('От марины пройдите к Murallas Reales и рву Сан-Фелипе. В центре можно пообедать тапас и рыбой. Для вида на пролив выделите отдельную прогулку или поездку на Монте-Ачо.', 'Від марини пройдіть до Murallas Reales і рову Сан-Феліпе. У центрі можна пообідати тапас і рибою. За краєвидом на протоку сплануйте окрему прогулянку чи поїздку на Монте-Ачо.', 'Walk from the marina to Murallas Reales and the San Felipe moat. For a view of the strait, visit Monte Hacho on a separate outing. Try tapas and fish in the centre.')],
    ],
    sources: [['Marina de Ceuta · Arrival and services','https://marinaceuta.com/en/about-us/'], ['Autoridad Portuaria de Ceuta','https://www.puertodeceuta.com/']],
  },
  tangier: {
    name: t('Танжер', 'Танжер', 'Tangier'),
    title: t('Танжер на яхте: Tanja Marina Bay и старый город', 'Танжер на яхті: Tanja Marina Bay і старе місто', 'Tangier by yacht: Tanja Marina Bay and the old city'),
    lead: t('Как найти яхтенную гавань у медины, с кем согласовать заход и что посмотреть в Танжере пешком.', 'Як знайти яхтову гавань біля медини, з ким узгодити захід і що подивитися в Танжері пішки.', 'How to find the city marina near the medina, who to contact on arrival and what to see in Tangier on foot.'),
    point: [-5.8035,35.7856],
    cover: 'strait-tangier',
    landmarks: [{name:'Grand Socco',point:[-5.8136,35.7841]},{name:'Kasbah',point:[-5.8126,35.7899]}],
    notes: [
      [t('Tanger Ville и оформление', 'Tanger Ville й оформлення', 'Tanger Ville and clearance'), t('Tanja Marina Bay находится в городском порту Tanger Ville. При бронировании уточните причал ожидания, порядок оформления экипажа и судна и рабочие каналы. Капитания порта указывает VHF 11; гостевое место согласуют с офисом марины.', 'Tanja Marina Bay розташована в міському порту Tanger Ville. Під час бронювання уточніть причал очікування, порядок оформлення екіпажу й судна та робочі канали. Капітанія порту вказує VHF 11; гостьове місце узгоджують з офісом марини.', 'Tanja Marina Bay is in the city port of Tanger Ville. When booking, ask where to wait, how to clear the crew and vessel, and which working channels to use. The port authority lists VHF 11; the marina office handles berths.')],
      [t('От яхтенной гавани к медине', 'Від яхтової гавані до медини', 'From the marina to the medina'), t('Поднимитесь к Grand Socco через улицы медины, затем идите к касбе за видом на залив. Возле рынка можно попробовать рыбу на гриле или выпить мятный чай.', 'Підніміться до Grand Socco вулицями медини, потім ідіть до касби за краєвидом на затоку. Біля ринку можна скуштувати рибу на грилі або м’ятний чай.', 'Walk up through the medina to Grand Socco and continue to the Kasbah for bay views. Look for grilled fish near the market or stop for mint tea.')],
    ],
    sources: [['Tanger Ville · Marina','https://www.tangerport.com/marina'], ['Tanger Ville · Harbour office','https://www.tangerport.com/contact'], ['Tanger Ville · Published port tariffs and VHF','https://www.tangerport.com/wp-content/uploads/2026/04/Cahier-tarifaire-SGPTV-2026-REV-13-02-2026-V-DEF-27-02-2026-DEFINITIF.pdf']],
  },
} satisfies Record<string, LocalHarbour>;

export const straitGuide: WorldGuide = {
  country: t('Между Атлантикой и Средиземным морем', 'Між Атлантикою й Середземним морем', 'Between the Atlantic and Mediterranean'),
  title: t('Гибралтарский пролив на яхте: марины и планирование перехода', 'Гібралтарська протока на яхті: марини й планування переходу', 'Sailing the Strait of Gibraltar: marinas and passage planning'),
  lead: t('Гостевые гавани на обоих берегах пролива, от Ла-Линеи и Гибралтара до Сеуты и Танжера. Сравните гостевые причалы, связь при заходе и оформление.', 'Гостьові гавані на обох берегах протоки, від Ла-Лінеа й Гібралтару до Сеути й Танжера. Порівняйте гостьові причали, зв’язок на заході й оформлення.', 'Visitor harbours on both shores of the strait, from La Línea and Gibraltar to Ceuta and Tangier. Compare visitor berths, arrival contacts and clearance.'),
  cover: 'strait-gibraltar-bay', shorePhoto: 'strait-la-linea',
  places: Object.entries(straitPorts).map(([id, port]) => ({ id, name: port.name, note: port.lead, point: port.point })),
  forecast: straitForecast,
  plans: [
    [t('С запада: выбрать стоянку в заливе', 'Із заходу: обрати стоянку в затоці', 'From the west: choose a bay berth'), t('До выхода из атлантического порта определите время подхода к проливу по течению и погоде. В заливе сравните Alcaidesa на испанском берегу с Ocean Village и Queensway Quay в Гибралтаре. Забронируйте причал и уточните оформление по месту захода.', 'До виходу з атлантичного порту визначте час підходу до протоки за течією й погодою. У затоці порівняйте Alcaidesa на іспанському березі з Ocean Village і Queensway Quay у Гібралтарі. Забронюйте причал і уточніть оформлення за місцем заходу.', 'Before leaving an Atlantic port, time your approach to the strait for the wind and stream. In the bay, compare Alcaidesa on the Spanish shore with Ocean Village and Queensway Quay in Gibraltar. Book a berth and confirm local clearance.')],
    [t('С востока: переждать погоду до пролива', 'Зі сходу: перечекати погоду до протоки', 'From the east: wait for a passage window'), t('Из Сотогранде можно отдельно планировать переход к Гибралтарскому заливу. На западном участке отметьте схему разделения движения, судовые потоки и точки принятия решения. Ветер против течения может сделать пролив гораздо сложнее, чем подход к марине.', 'Із Сотогранде можна окремо планувати перехід до Гібралтарської затоки. На західній ділянці позначте схему розподілу руху, суднові потоки й точки прийняття рішення. Вітер проти течії може зробити протоку значно складнішою за підхід до марини.', 'From Sotogrande, treat the run to Gibraltar Bay as a separate leg. For the strait itself, mark the traffic separation scheme, shipping flows and decision points. Wind against stream can make the strait substantially rougher than the marina approach.')],
    [t('Южный берег: Сеута и Танжер', 'Південний берег: Сеута й Танжер', 'The southern shore: Ceuta and Tangier'), t('Сеута и Танжер оформляют заход по разным правилам. До выхода согласуйте гостевой причал и документы. При пересечении пролива держите в плане торговые потоки и паромные линии.', 'Сеута й Танжер оформлюють захід за різними правилами. До виходу узгодьте гостьовий причал і документи. При перетині протоки враховуйте торговельні потоки й поромні лінії.', 'Ceuta and Tangier have different entry procedures. Confirm your berth and paperwork before leaving and account for commercial and ferry traffic when crossing.')],
  ],
  season: [
    [t('Лето', 'Літо', 'Summer'), t('Подтвердите стоянку до выхода и проверьте местные предупреждения. У берега может быть хорошая погода, пока в узкой части пролива уже усилился ветер.', 'Підтвердьте стоянку до виходу й перевірте місцеві попередження. Біля берега може бути добра погода, поки у вузькій частині протоки вже посилився вітер.', 'Confirm a berth before departure and check marine warnings. Conditions at the marina may look benign even as wind accelerates in the narrows.')],
    [t('Осень и зима', 'Осінь і зима', 'Autumn and winter'), t('Для захода с запада отдельно оцените атлантическую зыбь. Планируйте запас времени на ожидание подходящего ветра и течения.', 'Для заходу із заходу окремо оцініть атлантичну хвилю. Закладіть запас часу на очікування сприятливого вітру й течії.', 'On a west-side approach, assess Atlantic swell separately. Leave time to wait for a favourable combination of wind and tidal stream.')],
  ],
  charter: [[t('Стоянка, чартер и пересечение границы', 'Стоянка, чартер і перетин кордону', 'Berths, charter and crossing the border'), t('Гостевые места запрашивают у марин. Если яхта арендована, заранее согласуйте с оператором выход в пролив, ограничения по акватории и посещение другой юрисдикции. На гибралтарской стороне уточните предварительное оформление экипажа через марину по инструкции портовой службы.', 'Гостьові місця запитують у марин. Якщо яхта орендована, заздалегідь узгодьте з оператором вихід у протоку, обмеження акваторії й відвідування іншої юрисдикції. На гібралтарському боці уточніть попереднє оформлення екіпажу через марину за інструкцією портової служби.', 'Ask the marina for a visitor berth. On a charter, get the operator’s agreement before sailing into the strait or visiting another jurisdiction. On the Gibraltar side, ask the marina how to submit crew information under the port authority’s arrival procedure.')]],
  shore: [[t('Два берега залива', 'Два береги затоки', 'Two shores of the bay'), t('В Гибралтаре выделите день на старый город и Верхнюю скалу. Из Alcaidesa начните с набережной Ла-Линеи, а из Сотогранде — с прогулки по каналам и к устью Гуадиаро.', 'У Гібралтарі виділіть день на старе місто й Верхню скелю. З Alcaidesa почніть із набережної Ла-Лінеа, а із Сотогранде — з прогулянки каналами й до гирла Гвадіаро.', 'Allow a day for Gibraltar’s old town and the Upper Rock. From Alcaidesa, start along the La Línea promenade. From Sotogrande, walk around the canals and out to the Guadiaro estuary.')]],
  sources: [clearance, privateMarinas, ocean, queensway, alcaidesa, sotogrande, straitForecast, straitTides],
};
