import type { WorldGuide } from './world-sailing';
import type { GeoPhotoId } from './saronic-photos';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];
type Note = [ReturnType<typeof t>, ReturnType<typeof t>];
type Link = [string, string];
type LocalPlace = {
  name: ReturnType<typeof t>;
  title: ReturnType<typeof t>;
  lead: ReturnType<typeof t>;
  point: [number, number];
  cover: GeoPhotoId;
  shorePhoto?: GeoPhotoId;
  landmarks: { name: string; point: [number, number] }[];
  notes: Note[];
  sources: Link[];
};

const laLonja: Link = ['La Lonja Marina Charter', 'https://www.lalonjamarinacharter.com/'];
const soller: Link = ['PortsIB · Port de Sóller', 'https://www.portsib.es/puerto/port-de-soller/'];
const alcudia: Link = ['Alcudiamar · Visitor berths', 'https://www.alcudiamar.es/en/docking'];
const cabrera: Link = ['Parc Nacional de Cabrera', 'https://www.illesbalears.cat/sites/espaisnaturalsprotegits/es/parque_nacional_maritimoterrestre_del_archipielago_de_cabrera/'];
const cabreraReservations: Link = ['CAIB · Cabrera reservations', 'https://www.caib.es/rescabfront/?lang=es'];
const airport: Link = ['Aena · PMI', 'https://www.aena.es/en/palma-de-mallorca/getting-there/bus.html'];
export const mallorcaForecast: Link = ['AEMET', 'https://www.aemet.es/es/eltiempo/prediccion/maritima'];

export const mallorcaPlaces = {
  palma: {
    name: t('Пальма-де-Майорка', 'Пальма-де-Майорка', 'Palma de Mallorca'),
    title: t('Пальма-де-Майорка на яхте: приёмка в La Lonja и прогулка по городу', 'Пальма-де-Майорка на яхті: приймання в La Lonja і прогулянка містом', 'Palma de Mallorca by yacht: La Lonja handover and the old town'),
    lead: t('Где искать чартерную базу в порту Пальмы, как добраться из аэропорта PMI и что успеть до выхода в море.', 'Де шукати чартерну базу в порту Пальми, як дістатися з аеропорту PMI і що встигнути до виходу в море.', 'Where to find the charter base in Palma, how to get there from PMI and what to see before sailing.'),
    point: [2.6431, 39.5667],
    cover: 'mallorca-palma-la-seu',
    landmarks: [{name:'La Seu',point:[2.6483,39.5674]},{name:'Mercat de l’Olivar',point:[2.6534,39.5741]}],
    notes: [
      [t('Приёмка яхты', 'Приймання яхти', 'Yacht handover'), t('Для La Lonja укажите водителю Muelle La Lonja. Уточните у оператора название марины, понтон и время встречи до выезда. Из аэропорта до центра идёт автобус A1. Если у экипажа много багажа, от остановки или прямо из терминала удобнее взять такси к нужному причалу.', 'Для La Lonja назвіть водієві Muelle La Lonja. Уточніть в оператора назву марини, понтон і час зустрічі до виїзду. З аеропорту до центру їде автобус A1. З великим багажем зручніше взяти таксі до потрібного причалу.', 'For La Lonja, give the driver Muelle La Lonja. Confirm the marina, pontoon and meeting time with the operator before setting off. Bus A1 runs from the airport to central Palma. With bulky luggage, take a taxi to the confirmed quay.')],
      [t('До собора и рынка', 'До собору й ринку', 'Cathedral and market'), t('От марины сначала зайдите к Sa Llotja, затем пройдите к собору La Seu и в Parc de la Mar. На Mercat de l’Olivar удобно купить продукты перед стартом. Попробуйте энсаймаду или па-амб-оли. Часы рынка и доступ в собор сверяйте на день приёмки.', 'Від марини спершу зайдіть до Sa Llotja, тоді пройдіть до собору La Seu й у Parc de la Mar. На Mercat de l’Olivar зручно купити продукти перед стартом. Скуштуйте енсаймаду або па-амб-олі. Години роботи ринку й доступ до собору звірте на день приймання.', 'Walk from the marina past Sa Llotja to La Seu cathedral and Parc de la Mar. Shop for provisions at Mercat de l’Olivar and try an ensaïmada or pa amb oli. Check market and cathedral hours for handover day.')],
    ],
    sources: [laLonja, airport, ['La Seu · Visits', 'https://catedraldemallorca.org/en/visits/tours/']],
  },
  'port-de-soller': {
    name: t('Порт-де-Сольер', 'Порт-де-Сольєр', 'Port de Sóller'),
    title: t('Порт-де-Сольер на яхте: гостевой причал и бухта', 'Порт-де-Сольєр на яхті: гостьовий причал і бухта', 'Port de Sóller by yacht: visitor berths and the bay'),
    lead: t('Стоянка под Трамунтаной. Как связаться с портом, что проверить при западной зыби и куда пойти с причала.', 'Стоянка під Трамунтаною. Як зв’язатися з портом, що перевірити за західного накату й куди піти з причалу.', 'A stop below the Tramuntana. Contact the port, assess westerly swell and plan time ashore.'),
    point: [2.694709, 39.796905],
    cover: 'balearics-mallorca',
    landmarks: [{name:'Platja d’en Repic',point:[2.6929,39.7877]},{name:'Can Prunera · Sóller',point:[2.718,39.7673]}],
    notes: [
      [t('Порт и якорная стоянка', 'Порт і якірна стоянка', 'Berths and anchoring'), t('Гостевое место в муниципальном порту согласуйте с PortsIB. Западная зыбь может сделать подход и бухту некомфортными. Для постановки на якорь проверьте местные ограничения, глубину, грунт и зоны посидонии. При сомнениях оставьте северо-западный переход на другой день.', 'Гостьове місце в муніципальному порту погодьте з PortsIB. Західний накат може зробити підхід і бухту некомфортними. Для якірної стоянки перевірте місцеві обмеження, глибину, ґрунт і зони посідонії. За сумнівів відкладіть перехід північно-західним берегом.', 'Arrange a visitor berth in the public port with PortsIB. Westerly swell can make both the entrance and the bay uncomfortable. Before anchoring, check local restrictions, depth, seabed and seagrass areas. If conditions are doubtful, postpone the north-west coast leg.')],
      [t('Набережная и трамвай', 'Набережна й трамвай', 'Waterfront and tram'), t('От причалов пройдите по набережной к пляжу Репик. На трамвае можно подняться в город Сольер. Оставьте время на площадь Конституции. Из местного попробуйте апельсиновый сок или апельсиновое мороженое.', 'Від причалів пройдіть набережною до пляжу Репік. Трамваєм можна піднятися до міста Сольєр. Залиште час на площу Конституції. Скуштуйте місцевий апельсиновий сік або морозиво.', 'Follow the waterfront from the berths to Repic beach, or take the tram up to Sóller. Leave time for Plaça de la Constitució and try local orange juice or orange ice cream.')],
    ],
    sources: [soller, ['Tren de Sóller · Tram', 'https://trendesoller.com/']],
  },
  'port-d-alcudia': {
    name: t('Порт-д’Алькудия', 'Порт-д’Алькудія', 'Port d’Alcúdia'),
    title: t('Порт-д’Алькудия на яхте: марина Alcudiamar и старый город', 'Порт-д’Алькудія на яхті: марина Alcudiamar і старе місто', 'Port d’Alcúdia by yacht: Alcudiamar and the old town'),
    lead: t('Гостевая стоянка на северо-востоке Майорки. Как связаться с мариной и добраться от причала до стен Алькудии.', 'Гостьова стоянка на північному сході Майорки. Як зв’язатися з мариною і дістатися від причалу до мурів Алькудії.', 'Visitor berthing in north-east Mallorca, with marina contacts and a trip from the quay to Alcúdia old town.'),
    point: [3.1324,39.8392],
    cover: 'mallorca-alcudiamar',
    shorePhoto: 'mallorca-alcudia-gate',
    landmarks: [{name:'Porta del Moll',point:[3.1234,39.8534]},{name:'Pollentia',point:[3.1218,39.8497]}],
    notes: [
      [t('Гостевой причал', 'Гостьовий причал', 'Visitor berthing'), t('Запрашивайте место непосредственно в Alcudiamar. При подходе различайте вход в яхтенную марину и акваторию коммерческого порта с паромами. При переходе вокруг Форментора заранее проверьте волну на открытом участке и подтверждение места на ночь.', 'Запитуйте місце безпосередньо в Alcudiamar. На підході розрізняйте вхід до яхтової марини й акваторію комерційного порту з поромами. На переході навколо Форментора перевірте хвилю на відкритій ділянці й підтвердьте місце на ніч.', 'Request a berth directly from Alcudiamar. Distinguish the yacht marina entrance from the commercial ferry harbour. For a passage around Formentor, check sea state on the exposed leg and confirm an overnight berth.')],
      [t('За городские стены', 'За міські мури', 'Inside the town walls'), t('Старый город расположен в стороне от набережной. Идите к воротам Porta del Moll или возьмите местный автобус. Руины римской Поллентии можно добавить отдельным заходом. В старом городе попробуйте коку с овощами или тушёный тумбет.', 'Старе місто розташоване осторонь набережної. Ідіть до брами Porta del Moll або скористайтеся місцевим автобусом. Руїни римської Поллентії можна відвідати окремо. У старому місті скуштуйте коку з овочами або тушкований тумбет.', 'The old town is inland from the waterfront. Walk towards Porta del Moll or take a local bus. Add the Roman remains of Pollentia as a separate stop. Try vegetable coca or tumbet in the old town.')],
    ],
    sources: [alcudia, ['Alcudiamar · Marina services and plan', 'https://www.alcudiamar.es/storage/app/uploads/public/6a0/30e/83b/6a030e83bacfc063587097.pdf']],
  },
} satisfies Record<string, LocalPlace>;

export const mallorcaGuide: WorldGuide = {
  country: t('Испания · Балеарские острова', 'Іспанія · Балеарські острови', 'Spain · Balearic Islands'),
  title: t('Майорка под парусом: Пальма, Сольер и Алькудия', 'Майорка під вітрилами: Пальма, Сольєр та Алькудія', 'Sailing Mallorca: Palma, Sóller and Alcúdia'),
  lead: t('Где принять яхту в Пальме, как выбрать между югом и берегом Трамунтаны и когда включать Кабреру в план недели.', 'Де прийняти яхту в Пальмі, як обрати між півднем і берегом Трамунтани та коли включати Кабреру в план тижня.', 'Where to pick up a yacht in Palma, choose between the south and the Tramuntana coast, and fit Cabrera into the week.'),
  cover: 'balearics-mallorca',
  shorePhoto: 'mallorca-palma-la-seu',
  places: [
    ...Object.entries(mallorcaPlaces).map(([id, place]) => ({ id, name: place.name, note: place.lead, point: place.point })),
    {
      id: 'cabrera', name: t('Кабрера · Порт', 'Кабрера · Порт', 'Cabrera · Harbour'), point: [2.931, 39.148],
      note: t('В акватории парка требуется разрешение на навигацию. Для ночёвки в гавани отдельно бронируйте буй.',
        'В акваторії парку потрібен дозвіл на навігацію. Для ночівлі в гавані окремо бронюйте буй.',
        'A navigation permit is required in park waters. Reserve a separate mooring buoy for an overnight stay in the harbour.'),
      url: cabreraReservations[1],
    },
  ],
  plans: [
    [t('Юг острова и Кабрера', 'Південь острова й Кабрера', 'South coast and Cabrera'), t('Начните с Пальмы, оставьте время на приёмку и короткий первый выход. После стоянки у южного берега посещайте Кабреру, когда есть подходящее погодное окно и оформлены нужные разрешения. Для ночёвки заранее бронируйте буй через администрацию парка. Держите запасной план на южном берегу.', 'Почніть із Пальми, залиште час на приймання й короткий перший вихід. Після стоянки біля південного берега відвідуйте Кабреру, коли є погодне вікно й оформлені потрібні дозволи. Для ночівлі завчасно бронюйте буй через адміністрацію парку. Майте запасний план на південному березі.', 'Start in Palma with time for handover and a short first sail. After a south-coast stop, visit Cabrera when the weather window and permits are in place. Reserve an overnight buoy through the park in advance. Keep a south-coast fallback.')],
    [t('Трамунтана и северо-восток', 'Трамунтана й північний схід', 'The Tramuntana and north-east'), t('Из Пальмы выходите на северо-запад через район Андрайча, когда позволяет зыбь. Сольер и Алькудию планируйте отдельными этапами. Перед проходом вокруг Форментора проверьте ветер и волну, подтвердите следующую стоянку и оставьте день на возврат.', 'З Пальми йдіть на північний захід через район Андрайча, коли дозволяє накат. Сольєр та Алькудію плануйте окремими етапами. Перед проходом навколо Форментора перевірте вітер і хвилю, підтвердьте наступну стоянку й залиште день на повернення.', 'Head north-west from Palma via the Andratx area when swell allows. Plan Sóller and Alcúdia as separate legs. Check wind and sea state before rounding Formentor, confirm the next berth and keep a day in reserve for the return.')],
  ],
  season: [
    [t('Весна и осень', 'Весна й осінь', 'Spring and autumn'), t('Планируйте гибкие переходы. После прохода фронта на открытых участках может сохраняться зыбь. Перед бронированием ночёвки сверьте работу служб марины.', 'Плануйте гнучкі переходи. Після фронту на відкритих ділянках може триматися накат. Перед бронюванням ночівлі звірте роботу служб марини.', 'Build in flexibility. Swell can persist on exposed legs after a front. Confirm marina services before booking an overnight stop.')],
    [t('Лето', 'Літо', 'Summer'), t('Запрашивайте гостевые места до выхода. Смотрите прогноз по часам: дневной бриз меняет условия в бухтах. Для Кабреры отдельно сверяйте наличие буёв.', 'Запитуйте гостьові місця до виходу. Дивіться погодинний прогноз: денний бриз змінює умови в бухтах. Для Кабрери окремо перевіряйте наявність буїв.', 'Request visitor berths before departure. Check the hourly forecast as the daytime sea breeze changes conditions in bays. Check buoy availability separately for Cabrera.')],
    [t('Зима', 'Зима', 'Winter'), t('Короткий световой день и проходящие фронты сокращают выбор переходов. Для выхода из Пальмы держите вариант с возвратом в ту же марину.', 'Короткий світловий день і фронти скорочують вибір переходів. Для виходу з Пальми майте варіант із поверненням у ту саму марину.', 'Short daylight and passing fronts narrow the choice of legs. For trips out of Palma, keep an option to return to the same marina.')],
  ],
  forecast: mallorcaForecast,
  charter: [[t('Точка выдачи в Пальме', 'Точка видачі в Пальмі', 'Pickup in Palma'), t('La Lonja — одна из чартерных баз. Уточните в договоре точный понтон, документы шкипера, разрешённую акваторию и срок возврата. Сольер и Алькудию сравнивайте как места гостевой стоянки. Бронируя лодку в одном из этих портов, подтвердите место выдачи напрямую у оператора.', 'La Lonja — одна з чартерних баз. Уточніть у договорі понтон, документи шкіпера, дозволену акваторію й строк повернення. Сольєр та Алькудію порівнюйте як місця гостьової стоянки. Бронюючи човен у цих портах, підтвердьте місце видачі в оператора.', 'La Lonja is one of Palma’s charter bases. Confirm the pontoon, skipper paperwork, cruising area and return deadline in the contract. Compare Sóller and Alcúdia as visitor stops. If booking a boat there, confirm the pickup point directly with the operator.')]],
  shore: [[t('Три прогулки от воды', 'Три прогулянки від води', 'Three trips ashore'), t('В Пальме пройдите к собору и рынку Оливар. В Сольере совместите набережную с трамваем до старого города. От марины Алькудии отправляйтесь за городские стены и к руинам Поллентии.', 'У Пальмі пройдіть до собору й ринку Олівар. У Сольєрі поєднайте набережну з поїздкою трамваєм до старого міста. Від марини Алькудії рушайте до міських мурів і руїн Поллентії.', 'In Palma, visit the cathedral and Olivar market. In Sóller, combine the waterfront with a tram ride into town. From Alcudiamar, visit the old town walls and the remains of Pollentia.')]],
  sources: [laLonja, soller, alcudia, cabrera, cabreraReservations, airport],
};
