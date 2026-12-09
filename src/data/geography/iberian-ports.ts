import type { LocalHarbour } from './local-harbours';
import type { MarinaContact } from './marina-contacts';
import type { GeoPhotoId } from './saronic-photos';

export type Copy = [string, string, string];
export type Link = [string, string];
export const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];

type Port = {
  name: Copy;
  point: [number, number];
  photo: GeoPhotoId;
  marina: [name: string, address: string, source: string, phone?: string, vhf?: string];
  arrival: Copy;
  ashore: Copy;
  landmarks?: LocalHarbour['landmarks'];
};

export const iberianPorts: Record<string, Port> = {
  roses: {
    name: t('Росас', 'Росас', 'Roses'), point: [3.1792,42.2570], photo: 'iberia-roses',
    marina: ['Port Esportiu de Roses','Avinguda de Rhode s/n, 17480 Roses','https://www.portroses.com/es/contacto','+34 972 154 412','9'],
    arrival: t('Запрашивайте место в Port Esportiu. У Росаса есть отдельная рыбацкая гавань. На выходе к Кап-де-Креус сверяйте трамонтану и места укрытия по пути.', 'Запитуйте місце в Port Esportiu. У Росасі є окрема рибальська гавань. На виході до Кап-де-Креус звіряйте трамонтану й укриття на шляху.', 'Book with Port Esportiu. Roses also has a separate fishing harbour. Check tramontane conditions and shelter options before rounding Cap de Creus.'),
    ashore: t('От марины пройдите по набережной к Цитадели. Для вечерней прогулки в другую сторону подойдёт дорога к маяку; в городе попробуйте suquet de peix.', 'Від марини пройдіть набережною до Цитаделі. Для вечірньої прогулянки в інший бік підійде дорога до маяка; у місті скуштуйте suquet de peix.', 'Walk along the seafront to the Citadel. The lighthouse makes a walk in the opposite direction. Try suquet de peix fish stew in town.'),
    landmarks: [{name:'Ciutadella de Roses',point:[3.1705,42.2658]}],
  },
  palamos: {
    name: t('Паламос', 'Паламос', 'Palamós'), point: [3.1324,41.8470], photo: 'iberia-palamos',
    marina: ['Port Marina Palamós','Port Marina Palamós, 17230 Palamós','https://www.marinapalamos.com/contacto/','+34 972 601 000','9'],
    arrival: t('Для захода укажите Port Marina Palamós на восточной стороне города. Рыбацкая гавань и круизный порт находятся с другой стороны мыса. Уточните место и схему подхода.', 'Для заходу вкажіть Port Marina Palamós на східному боці міста. Рибальська гавань і круїзний порт лежать по інший бік мису. Уточніть місце й схему підходу.', 'For a visit, specify Port Marina Palamós on the east side of town. The fishing and cruise port lies on the other side of the headland. Confirm your berth and approach diagram.'),
    ashore: t('За мысом к западу от марины найдёте Museu de la Pesca и рыбный рынок. В меню ищите красную креветку Паламоса. Для прогулки на восток подойдёт пляж La Fosca.', 'За мисом на захід від марини знайдете Museu de la Pesca й рибний ринок. У меню шукайте червону креветку Паламоса. Для прогулянки на схід підійде пляж La Fosca.', 'West of the marina, walk around the headland to Museu de la Pesca and the fish market. Look for red Palamós prawns on menus, or walk east to La Fosca beach.'),
    landmarks: [{name:'Museu de la Pesca',point:[3.1277,41.8452]}],
  },
  barcelona: {
    name: t('Барселона', 'Барселона', 'Barcelona'), point: [2.2002,41.3870], photo: 'iberia-barcelona',
    marina: ['Port Olímpic','Edifici de Capitania, Moll de Xaloc, 08005 Barcelona','https://portolimpic.barcelona/en/contact/contact-form','+34 93 356 10 16'],
    arrival: t('Сначала сверьте название марины с бронью: Port Olímpic у пляжей, Port Vell у старого города и чартерные базы за пределами города — разные адреса. Для Port Olímpic запросите точный понтон у оператора.', 'Спочатку звірте назву марини з бронюванням: Port Olímpic біля пляжів, Port Vell біля старого міста й чартерні бази поза містом — різні адреси. Для Port Olímpic запитайте точний понтон в оператора.', 'Confirm the marina name on the booking. Port Olímpic by the beaches, Port Vell by the old town and charter bases outside the city are different addresses. Ask the operator for your exact pontoon.'),
    ashore: t('От Port Olímpic идите по набережной к Барселонете. За рынком и обедом можно свернуть вглубь квартала. Для старого города оставьте отдельные полдня.', 'Від Port Olímpic ідіть набережною до Барселонети. За ринком і обідом можна звернути вглиб кварталу. Для старого міста залиште окремі пів дня.', 'Follow the waterfront from Port Olímpic to Barceloneta and turn inland for its market and lunch. Give the old city a separate half day.'),
    landmarks: [{name:'Mercat de la Barceloneta',point:[2.1894,41.3796]}],
  },
  cambrils: {
    name: t('Камбрильс', 'Камбрільс', 'Cambrils'), point: [1.0615,41.0649], photo: 'iberia-cambrils',
    marina: ['Club Nàutic Cambrils','Passeig Miramar 44, 43850 Cambrils','https://www.clubnauticcambrils.com/contacta/','+34 977 360 531','9'],
    arrival: t('Клуб принимает вызовы на VHF 9. Уточните место для захода в общей гавани с рыбацкими судами. Для перехода на юг к дельте Эбро отдельно оценивайте прогноз у устья.', 'Клуб приймає виклики на VHF 9. Уточніть місце для заходу в спільну гавань із рибальськими суднами. Для переходу на південь до дельти Ебро окремо оцініть прогноз біля гирла.', 'Call the club on VHF 9 and confirm your berth in the harbour shared with fishing boats. If continuing south towards the Ebro Delta, check the forecast at the river mouth separately.'),
    ashore: t('Начните с Torre del Port у набережной и рыбных ресторанов. В старый Камбрильс можно дойти пешком. На обед ищите fideus rossos — подрумяненную лапшу с морепродуктами.', 'Почніть із Torre del Port біля набережної й рибних ресторанів. До старого Камбрільса можна дійти пішки. На обід шукайте fideus rossos — підрум’янену локшину з морепродуктами.', 'Start at waterfront Torre del Port and the seafood restaurants, then walk to old Cambrils. Look for fideus rossos, toasted noodles with seafood.'),
    landmarks: [{name:'Torre del Port',point:[1.0604,41.0661]}],
  },
  valencia: {
    name: t('Валенсия', 'Валенсія', 'València'), point: [-0.3251,39.4609], photo: 'iberia-valencia',
    marina: ['La Marina de València','Moll de la Duana, 46024 València','https://www.comunitatvalenciana.com/en/valencia/valencia/water-sports/la-marina-de-valencia'],
    arrival: t('Уточните, в каком бассейне оформлена бронь и через какой вход подходить. Городская Marina и Real Club Náutico de Valencia находятся по разные стороны района торгового порта.', 'Уточніть, у якому басейні оформлене бронювання та через який вхід підходити. Міська Marina і Real Club Náutico de Valencia розташовані по різні боки району торговельного порту.', 'Confirm the basin on your booking and which entrance to use. The city marina and Real Club Náutico de Valencia are on different sides of the commercial port area.'),
    ashore: t('У причалов посмотрите Veles e Vents и старые портовые склады, затем прогуляйтесь в Кабаньяль. За Mercat Central и рисом на обед лучше ехать в исторический центр.', 'Біля причалів подивіться Veles e Vents і старі портові склади, потім прогуляйтеся в Кабаньяль. На Mercat Central і рис на обід краще їхати до історичного центру.', 'See Veles e Vents and the old port sheds, then walk into El Cabanyal. For Mercat Central and a rice lunch, go into the historic centre.'),
    landmarks: [{name:'Veles e Vents',point:[-0.3218,39.4608]}],
  },
  denia: {
    name: t('Дения', 'Денія', 'Dénia'), point: [0.1152,38.8391], photo: 'iberia-denia',
    marina: ['Marina de Dénia','Dársena de Babor s/n, 03700 Dénia','https://www.marinadedenia.com/en/contact-us/','+34 966 424 307','9'],
    arrival: t('Marina de Dénia и El Portet — разные марины. Перед входом назовите выбранный бассейн и уточните понтон. У входа в порт следите за движением паромов на Балеары.', 'Marina de Dénia й El Portet — різні марини. Перед входом назвіть обраний басейн і уточніть понтон. Біля входу до порту стежте за поромами на Балеари.', 'Marina de Dénia and El Portet are different marinas. Confirm your basin and pontoon, and watch Balearic ferry traffic at the harbour entrance.'),
    ashore: t('С набережной идите к замку через старый рыбацкий квартал Baix la Mar. На обед попробуйте местный рис с морепродуктами или красную креветку Дении.', 'З набережної йдіть до замку через старий рибальський квартал Baix la Mar. На обід скуштуйте місцевий рис із морепродуктами або червону креветку Денії.', 'Walk to the castle through the old fishing quarter of Baix la Mar. Try a local seafood rice or Dénia red prawns for lunch.'),
    landmarks: [{name:'Castell de Dénia',point:[0.1077,38.8420]}],
  },
  alicante: {
    name: t('Аликанте', 'Аліканте', 'Alicante'), point: [-0.4821,38.3402], photo: 'iberia-alicante',
    marina: ['Marina Alicante','Muelle de Levante 8, 03001 Alicante','https://www.marinaalicante.com/contacto/','+34 965 213 600','9'],
    arrival: t('Свяжитесь с Marina Alicante до входа и уточните причал ожидания. При выходе к Табарке заранее проверьте границы морского заповедника и разрешённые места стоянки.', 'Зв’яжіться з Marina Alicante до входу й уточніть причал очікування. При виході до Табарки завчасно перевірте межі морського заповідника й дозволені місця стоянки.', 'Call Marina Alicante before entry and check where to wait. If heading to Tabarca, check marine reserve boundaries and permitted mooring areas in advance.'),
    ashore: t('С причала пройдите на Explanada de España. Дальше можно подняться к замку Санта-Барбара или свернуть в Mercado Central за обедом.', 'З причалу пройдіть на Explanada de España. Далі можна піднятися до замку Санта-Барбара або звернути в Mercado Central на обід.', 'Start on Explanada de España, then visit Santa Bárbara Castle or head to Mercado Central for lunch.'),
    landmarks: [{name:'Castillo de Santa Bárbara',point:[-0.4783,38.3491]}],
  },
  cartagena: {
    name: t('Картахена', 'Картахена', 'Cartagena'), point: [-0.9847,37.5968], photo: 'iberia-cartagena',
    marina: ['Yacht Port Cartagena','Paseo Alfonso XII, 30202 Cartagena','https://yachtportcartagena.com/atencion-al-cliente/','+34 968 121 213','9'],
    arrival: t('Гостевой причал запрашивают у Yacht Port Cartagena на VHF 9. В общей акватории есть военные и коммерческие причалы. Заход планируйте по официальной схеме, отдельно от связи с мариной.', 'Гостьовий причал запитують у Yacht Port Cartagena на VHF 9. У спільній акваторії є військові й комерційні причали. Захід плануйте за офіційною схемою, окремо від зв’язку з мариною.', 'Request a berth from Yacht Port Cartagena on VHF 9. The harbour also contains naval and commercial quays. Consult the official approach information separately from the marina call.'),
    ashore: t('От Paseo Alfonso XII идите к римскому театру и в старый центр. У места стоянки есть музей подводной археологии ARQVA. В кафе попробуйте местный кофе asiático.', 'Від Paseo Alfonso XII йдіть до римського театру й старого центру. Біля стоянки є музей підводної археології ARQVA. У кав’ярні скуштуйте місцеву каву asiático.', 'Walk from Paseo Alfonso XII to the Roman theatre and old town. The ARQVA underwater archaeology museum is close to the berth. Try the local asiático coffee.'),
    landmarks: [{name:'Museo Nacional ARQVA',point:[-0.9812,37.5976]},{name:'Teatro Romano',point:[-0.9847,37.5987]}],
  },
  almerimar: {
    name: t('Альмеримар', 'Альмеримар', 'Almerimar'), point: [-2.7938,36.6947], photo: 'iberia-almerimar',
    marina: ['Puerto Deportivo Almerimar','Dársena de la Batea, 04711 Almerimar','https://almerimarpuerto.com/contacto/','+34 950 607 755','9'],
    arrival: t('Попросите у капитании номер бассейна и место ожидания. На длинном участке к Картахене заранее подберите запасной порт и проверьте условия у Кабо-де-Гата.', 'Запитайте в капітанії номер басейну й місце очікування. На довгій ділянці до Картахени завчасно оберіть запасний порт і перевірте умови біля Кабо-де-Гата.', 'Ask the harbour office for your basin and where to wait. For the long run towards Cartagena, choose an alternative port and check the forecast around Cabo de Gata.'),
    ashore: t('С причала пройдите по набережной к пляжу. Для прогулки на природе выберите заповедные водоёмы Punta Entinas-Sabinar и сверяйте доступ по обозначенным тропам.', 'Від причалу пройдіть набережною до пляжу. Для прогулянки на природі оберіть заповідні водойми Punta Entinas-Sabinar і звірте доступ позначеними стежками.', 'Follow the waterfront to the beach. For a nature walk, look for the marked trails around the Punta Entinas-Sabinar wetlands.'),
  },
  'puerto-banus': {
    name: t('Пуэрто-Банус', 'Пуерто-Банус', 'Puerto Banús'), point: [-4.9539,36.4839], photo: 'iberia-banus',
    marina: ['Puerto Banús','Torre de Control, Puerto Banús, 29660 Marbella','https://puerto-banus.com/en/contact/','+34 952 909 800','9'],
    arrival: t('Запрашивайте причал у Puerto Banús заранее. Марина находится западнее центра Марбельи и имеет свой диспетчерский офис. В сезон уточните цену, габариты места и действующую схему захода.', 'Запитуйте причал у Puerto Banús заздалегідь. Марина розташована західніше центру Марбельї й має окремий офіс. У сезон уточніть ціну, розміри місця й чинну схему заходу.', 'Request a berth in advance. Puerto Banús is west of central Marbella and has its own control office. In season, confirm cost, berth dimensions and current arrival instructions.'),
    ashore: t('Пройдите восточным променадом к пляжу. Для старого города Марбельи с Plaza de los Naranjos выделите отдельную поездку. У берега ищите espeto — сардины на шампуре.', 'Пройдіть східним променадом до пляжу. На старе місто Марбельї з Plaza de los Naranjos виділіть окрему поїздку. Біля берега шукайте espeto — сардини на шампурі.', 'Walk east along the beach promenade. Make a separate trip to Marbella’s old town and Plaza de los Naranjos. Look for espeto, sardines grilled on skewers.'),
  },
  estepona: {
    name: t('Эстепона', 'Естепона', 'Estepona'), point: [-5.1575,36.4193], photo: 'iberia-estepona',
    marina: ['Puerto Deportivo de Estepona','Av. Luis Braille s/n, 29680 Estepona','https://marinasmediterraneo.es/en/estepona/estepona-contacto/','+34 952 801 866','9'],
    arrival: t('Перед заходом уточните у капитании место и условия на входе. Участок до Сотогранде идёт вдоль открытого побережья. При планировании выхода к проливу проверьте ветер у берега и дальше на запад.', 'Перед заходом уточніть у капітанії місце й умови на вході. Ділянка до Сотогранде йде вздовж відкритого узбережжя. Для виходу до протоки перевірте вітер біля берега й далі на захід.', 'Before entry, ask the harbour office about your berth and conditions at the entrance. The leg to Sotogrande follows an open coast. Check the wind at the coast and farther west before heading for the strait.'),
    ashore: t('От марины идите вдоль Playa de la Rada к старому городу. По другую сторону гавани находится Playa del Cristo. Рыбный обед можно запланировать сразу у причала.', 'Від марини йдіть уздовж Playa de la Rada до старого міста. З іншого боку гавані лежить Playa del Cristo. Рибний обід можна запланувати біля причалу.', 'Follow Playa de la Rada to the old town. Playa del Cristo lies on the other side of the marina. For a quick fish lunch, stay by the quays.'),
    landmarks: [{name:'Playa del Cristo',point:[-5.1623,36.4178]}],
  },
  mao: {
    name: t('Мао', 'Мао', 'Maó'), point: [4.2670,39.8918], photo: 'iberia-mahon',
    marina: ['Marina de Menorca · Port de Maó','Port de Maó, 07701 Maó','https://www.descobreixmenorca.com/es/menorca-en-barco/puertos-deportivos-y-amarres-en-menorca/',undefined,'9'],
    arrival: t('Гавань длинная, у разных операторов разные причалы. Сверьте название марины, сторону гавани и понтон. На подходе оставьте место паромам и другим крупным судам.', 'Гавань довга, у різних операторів різні причали. Звірте назву марини, бік гавані й понтон. На підході залишайте простір поромам та іншим великим суднам.', 'Maó is a long harbour with several operators. Confirm the marina, the side of the harbour and the pontoon. Give ferries and other large vessels room on the approach.'),
    ashore: t('Поднимитесь с набережной в старый город к Mercat des Peix. На рынке можно попробовать сыр Mahón-Menorca. Для крепости Ла-Мола оставьте отдельную поездку.', 'Підніміться з набережної до старого міста й Mercat des Peix. На ринку можна скуштувати сир Mahón-Menorca. Для фортеці Ла-Мола залиште окрему поїздку.', 'Climb from the waterfront to Mercat des Peix in the old city and try Mahón-Menorca cheese. Allow a separate trip for La Mola fortress.'),
    landmarks: [{name:'Mercat des Peix',point:[4.2664,39.8889]}],
  },
  ciutadella: {
    name: t('Сьютаделья', 'Сьютаделья', 'Ciutadella'), point: [3.8345,40.0022], photo: 'iberia-ciutadella',
    marina: ['PortsIB · Port de Ciutadella','Port de Ciutadella, 07760 Ciutadella de Menorca','https://www.portsib.es/puerto/port-de-ciutadella/','+34 971 628 089'],
    arrival: t('Уточните у PortsIB, в каком бассейне доступно гостевое место. Исторический порт у центра и паромная Dársena de Son Blanc — разные точки. Сверьте прогноз у западного берега Менорки.', 'Уточніть у PortsIB, у якому басейні доступне гостьове місце. Історичний порт біля центру й поромна Dársena de Son Blanc — різні точки. Звірте прогноз біля західного берега Менорки.', 'Confirm the visitor basin with PortsIB. The historic port by the centre and the ferry terminal at Son Blanc are separate. Check the west-coast forecast before arrival.'),
    ashore: t('Из старой гавани поднимитесь на Plaça des Born и пройдите под аркадами к собору. За местным блюдом ищите caldereta de llagosta, которую часто заказывают заранее.', 'Зі старої гавані підніміться на Plaça des Born і пройдіть під аркадами до собору. За місцевою стравою шукайте caldereta de llagosta, яку часто замовляють заздалегідь.', 'Climb from the old harbour to Plaça des Born and walk under the arcades to the cathedral. Caldereta de llagosta, the local lobster stew, is often ordered ahead.'),
    landmarks: [{name:'Plaça des Born',point:[3.8358,39.9998]}],
  },
  eivissa: {
    name: t('Ибица · Эйвисса', 'Ібіца · Ейвісса', 'Ibiza Town · Eivissa'), point: [1.4462,38.9130], photo: 'iberia-ibiza',
    marina: ['Marina Ibiza','Passeig Joan Carles I, 07800 Eivissa','https://www.marinaibiza.com/','+34 971 318 040','9'],
    arrival: t('Марина Ibiza, Marina Botafoch и коммерческие причалы — разные точки в одном порту. Сверьте марину и понтон. Для выхода на Форментеру учитывайте движение быстрых паромов.', 'Marina Ibiza, Marina Botafoch і комерційні причали — різні точки в одному порту. Звірте марину й понтон. Для виходу на Форментеру врахуйте рух швидких поромів.', 'Marina Ibiza, Marina Botafoch and the commercial quays are separate parts of one harbour. Confirm the marina and pontoon. Watch fast ferry traffic when sailing towards Formentera.'),
    ashore: t('Обойдите гавань до квартала La Marina и поднимитесь к стенам Dalt Vila. Если времени мало, выделите час на Portal de ses Taules и виды с бастиона.', 'Обійдіть гавань до кварталу La Marina й підніміться до мурів Dalt Vila. Якщо часу мало, виділіть годину на Portal de ses Taules і краєвиди з бастіону.', 'Go around the harbour to La Marina and climb to the walls of Dalt Vila. If time is short, allow an hour for Portal de ses Taules and the bastion views.'),
    landmarks: [{name:'Portal de ses Taules',point:[1.4355,38.9086]}],
  },
  'la-savina': {
    name: t('Ла-Савина', 'Ла-Савіна', 'La Savina'), point: [1.4156,38.7339], photo: 'iberia-formentera',
    marina: ['Port Formentera Marina','Dársena de Levante, Puerto de La Savina, 07870 Formentera','https://www.portformentera.com/en/contacto','+34 971 370 053','9'],
    arrival: t('На подходе свяжитесь с выбранной мариной и держитесь в стороне от паромов. Если места нет, заранее проверьте действующие зоны посидонии и разрешённые варианты стоянки на дату перехода.', 'На підході зв’яжіться з обраною мариною й тримайтеся осторонь поромів. Якщо місця немає, завчасно перевірте чинні зони посідонії та дозволені варіанти стоянки на дату переходу.', 'Call your marina on approach and keep clear of ferries. If no berth is available, check current seagrass protection zones and legal mooring options for your dates.'),
    ashore: t('У порта можно взять велосипед и проехать к соляным ландшафтам или пляжам Сес-Ильетес. Проверьте режим доступа в парк. В обед попробуйте ensalada payesa.', 'Біля порту можна взяти велосипед і поїхати до соляних ландшафтів або пляжів Сес-Ільєтес. Перевірте режим доступу до парку. На обід скуштуйте ensalada payesa.', 'Rent a bike by the port for the salt pans or Ses Illetes beaches. Check park access and try ensalada payesa for lunch.'),
    landmarks: [{name:'Estany Pudent',point:[1.4313,38.7285]}],
  },
  arrecife: {
    name: t('Арресифе', 'Арресіфе', 'Arrecife'), point: [-13.5448,28.9634], photo: 'iberia-arrecife',
    marina: ['Marina Lanzarote','Av. Olof Palme s/n, 35500 Arrecife','https://marinalanzarote.com/en/arrival-procedure/','+34 928 663 263','9'],
    arrival: t('Marina Lanzarote находится внутри порта Арресифе. Следуйте опубликованной схеме и свяжитесь с офисом на VHF 9. Это отдельная гавань от Пуэрто-Калеро и Рубикона.', 'Marina Lanzarote розташована всередині порту Арресіфе. Дотримуйтеся опублікованої схеми й зв’яжіться з офісом на VHF 9. Це окрема гавань від Пуерто-Калеро й Рубікона.', 'Marina Lanzarote is inside the port of Arrecife. Follow its published arrival diagram and call on VHF 9. It is a different harbour from Puerto Calero and Rubicón.'),
    ashore: t('Пройдите до лагуны Charco de San Ginés и старых улиц у воды. На обед закажите рыбу и papas arrugadas с соусом mojo.', 'Пройдіть до лагуни Charco de San Ginés і старих вулиць біля води. На обід замовте рибу та papas arrugadas із соусом mojo.', 'Walk to Charco de San Ginés lagoon and the old streets by the water. Try fish and papas arrugadas with mojo for lunch.'),
    landmarks: [{name:'Charco de San Ginés',point:[-13.5486,28.9647]}],
  },
  'puerto-calero': {
    name: t('Пуэрто-Калеро', 'Пуерто-Калеро', 'Puerto Calero'), point: [-13.7046,28.9161], photo: 'iberia-calero',
    marina: ['Marina Puerto Calero','Puerto Calero, 35571 Yaiza, Lanzarote','https://www.caleromarinas.com/en/puerto-calero/marina/approaching-puerto-calero/','+34 928 511 285','9'],
    arrival: t('По инструкции марины вызовите офис на VHF 9 до входа. Уточните место до выхода из предыдущего порта. На переходе к Фуэртевентуре проверяйте прогноз в проливе Бокаина отдельно от условий в марине.', 'За інструкцією марини викличте офіс на VHF 9 до входу. Уточніть місце до виходу з попереднього порту. На переході до Фуертевентури перевіряйте прогноз у протоці Бокаїна окремо від умов у марині.', 'Call on VHF 9 before entering, as the marina requests, and check space before leaving your previous port. For Fuerteventura, check the Bocaina Strait separately from the conditions at the berth.'),
    ashore: t('Для прогулки выберите прибрежную тропу к Пуэрто-дель-Кармен. Виноградники Ла-Херии и вулканические пейзажи Тиманфайи требуют отдельной поездки по суше.', 'Для прогулянки оберіть прибережну стежку до Пуерто-дель-Кармен. Виноградники Ла-Херії та вулканічні краєвиди Тіманфаї потребують окремої поїздки суходолом.', 'Take the coastal path towards Puerto del Carmen. Allow a separate trip inland for La Geria vineyards or the volcanic landscape of Timanfaya.'),
  },
  'marina-rubicon': {
    name: t('Плайя-Бланка · Рубикон', 'Плая-Бланка · Рубікон', 'Playa Blanca · Rubicón'), point: [-13.8158,28.8577], photo: 'iberia-rubicon',
    marina: ['Marina Rubicón','Calle El Berrugo 2, 35580 Playa Blanca, Lanzarote','https://www.marinarubicon.com/','+34 928 519 012','9'],
    arrival: t('В Плайя-Бланке есть паромный порт и отдельная Marina Rubicón восточнее. Перед выходом на Фуэртевентуру сверяйте трафик паромов, ветер и волну в проливе Бокаина.', 'У Плая-Бланці є поромний порт і окрема Marina Rubicón східніше. Перед виходом на Фуертевентуру звірте рух поромів, вітер і хвилю в протоці Бокаїна.', 'Playa Blanca has a ferry harbour and the separate Marina Rubicón farther east. Check ferry traffic, wind and sea state in the Bocaina Strait before departing for Fuerteventura.'),
    ashore: t('От марины можно пройти к башне Castillo de las Coloradas. Для поездки на пляжи Папагайо проверьте доступ по суше и условия на открытом берегу.', 'Від марини можна пройти до вежі Castillo de las Coloradas. Для поїздки на пляжі Папагайо перевірте доступ суходолом і умови на відкритому березі.', 'Walk to Castillo de las Coloradas from the marina. For the Papagayo beaches, check land access and conditions on the exposed coast.'),
    landmarks: [{name:'Castillo de las Coloradas',point:[-13.8119,28.8558]}],
  },
  'morro-jable': {
    name: t('Морро-Хабле', 'Морро-Хабле', 'Morro Jable'), point: [-14.3613,28.0490], photo: 'iberia-morro-jable',
    marina: ['Puertos Canarios · Morro Jable','Puerto de Morro Jable, 35625 Pájara, Fuerteventura','https://puertoscanarios.es/en/project/morro-jable-en/'],
    arrival: t('В порту есть паромный и рыбацкий трафик. До выхода согласуйте гостевой причал через Puertos Canarios. Из Лансароте это переход вдоль Фуэртевентуры, и северные остановки лучше планировать отдельно.', 'У порту є поромний і рибальський рух. До виходу узгодьте гостьовий причал через Puertos Canarios. З Лансароте це перехід уздовж Фуертевентури, а північні зупинки краще планувати окремо.', 'The harbour handles ferries and fishing boats. Arrange a visitor berth with Puertos Canarios before leaving. From Lanzarote this is a run down the length of Fuerteventura, so plan separate stops in the north.'),
    ashore: t('От порта идите в старый Морро-Хабле, затем по набережной к пляжу и маяку Хандии. У рыбацкого порта можно найти свежую местную рыбу.', 'Від порту йдіть до старого Морро-Хабле, потім набережною до пляжу й маяка Хандії. Біля рибальського порту можна знайти свіжу місцеву рибу.', 'Walk from the port into old Morro Jable, then along the beach towards the Jandía lighthouse. The fishing harbour is a good place to look for local fish.'),
    landmarks: [{name:'Faro de Morro Jable',point:[-14.3297,28.0465]}],
  },
  'las-palmas': {
    name: t('Лас-Пальмас', 'Лас-Пальмас', 'Las Palmas'), point: [-15.4253,28.1282], photo: 'iberia-las-palmas',
    marina: ['Muelle Deportivo de Las Palmas','Muelle Deportivo, Las Palmas de Gran Canaria','https://marina.palmasport.es/wp-content/uploads/2021/06/Marina-de-Las-Palmas-JUNIO-2021.pdf','+34 928 214 750'],
    arrival: t('Для яхты ищите Muelle Deportivo, а не паромный причал Пуэрто-де-ла-Лус. Заранее подтвердите гостевое место, особенно в сезон океанских переходов.', 'Для яхти шукайте Muelle Deportivo, а не поромний причал Пуерто-де-ла-Лус. Завчасно підтвердьте гостьове місце, особливо в сезон океанських переходів.', 'Ask for Muelle Deportivo when arriving by yacht. Puerto de la Luz also handles ferries and commercial ships. Confirm visitor space early during the ocean-crossing season.'),
    ashore: t('За провизией и обедом отправляйтесь в Вегету и Mercado de Vegueta. Для пляжного дня оставьте время на Las Canteras на другой стороне города.', 'За провіантом і обідом вирушайте до Вегети й Mercado de Vegueta. На пляжний день залиште час для Las Canteras на іншому боці міста.', 'For provisions and lunch, go to Vegueta and its market. For a beach day, allow time for Las Canteras on the opposite side of the city.'),
    landmarks: [{name:'Mercado de Vegueta',point:[-15.4140,28.1022]}],
  },
  'santa-cruz-tenerife': {
    name: t('Санта-Крус-де-Тенерифе', 'Санта-Крус-де-Тенерифе', 'Santa Cruz de Tenerife'), point: [-16.2444,28.4695], photo: 'iberia-tenerife',
    marina: ['Marina Santa Cruz','Dársena de Los Llanos, 38001 Santa Cruz de Tenerife','https://www.marinasantacruz.com/en/the-marina/general-information','+34 922 292 184','9'],
    arrival: t('По инструкции марины, VHF 9 связывает с Marina Santa Cruz, а 12 — с Tenerife Port Control. Уточните маршрут внутри большого порта до входа и место у марины.', 'За інструкцією марини VHF 9 з’єднує з Marina Santa Cruz, а 12 — з Tenerife Port Control. Уточніть маршрут усередині великого порту до входу й місце в марині.', 'The marina’s instructions list VHF 9 for Marina Santa Cruz and 12 for Tenerife Port Control. Confirm your route within the large harbour and your berth before entry.'),
    ashore: t('От причала начните с Plaza de España и Mercado de Nuestra Señora de África. Поездку в Ла-Лагуну или к Тейде планируйте отдельным днём.', 'Від причалу почніть із Plaza de España й Mercado de Nuestra Señora de África. Поїздку до Ла-Лагуни чи Тейде плануйте окремим днем.', 'Start ashore at Plaza de España and Mercado de Nuestra Señora de África. Give La Laguna or Mount Teide a separate day trip.'),
    landmarks: [{name:'Plaza de España',point:[-16.2477,28.4673]}],
  },
  'san-sebastian-gomera': {
    name: t('Сан-Себастьян-де-ла-Гомера', 'Сан-Себастьян-де-ла-Гомера', 'San Sebastián de La Gomera'), point: [-17.1095,28.0906], photo: 'iberia-gomera',
    marina: ['Marina La Gomera','Puerto de San Sebastián, 38800 La Gomera','https://www.puertosdetenerife.org/en/marinas/marina-la-gomera/','+34 922 141 769','9'],
    arrival: t('Марина находится в коммерческом порту рядом с городом. До подхода подтвердите место и уточните границы паромной акватории. Для перехода с Тенерифе проверьте зону ускорения ветра.', 'Марина розташована в комерційному порту поруч із містом. До підходу підтвердьте місце й уточніть межі поромної акваторії. Для переходу з Тенерифе перевірте зону посилення вітру.', 'The marina is inside the commercial harbour near town. Confirm space and check the ferry manoeuvring area. For the passage from Tenerife, check for wind acceleration.'),
    ashore: t('Короткую прогулку начните с Torre del Conde и центра Сан-Себастьяна. Поездку в Гарахонай выделите отдельно. Из местного попробуйте almogrote — острую сырную пасту.', 'Коротку прогулянку почніть із Torre del Conde й центру Сан-Себастьяна. Поїздку в Гарахонай виділіть окремо. З місцевого скуштуйте almogrote — гостру сирну пасту.', 'Start with Torre del Conde and the centre of San Sebastián. Allow a separate trip to Garajonay and try almogrote, the island’s spicy cheese spread.'),
    landmarks: [{name:'Torre del Conde',point:[-17.1134,28.0911]}],
  },
  'santa-cruz-la-palma': {
    name: t('Санта-Крус-де-ла-Пальма', 'Санта-Крус-де-ла-Пальма', 'Santa Cruz de La Palma'), point: [-17.7657,28.6775], photo: 'iberia-la-palma',
    marina: ['Marina La Palma','Puerto de Santa Cruz de La Palma, 38700 La Palma','https://www.caleromarinas.com/en/marina-la-palma/information/emergency-info/'],
    arrival: t('Marina La Palma находится у столицы на восточном берегу. Если рассматриваете Тасакорте на западе, проверяйте его отдельно: к нему нужен переход на другую сторону острова.', 'Marina La Palma розташована біля столиці на східному березі. Якщо розглядаєте Тасакорте на заході, перевіряйте його окремо: до нього потрібен перехід на інший бік острова.', 'Marina La Palma is by the capital on the east coast. If considering Tazacorte in the west, check it separately: reaching it requires sailing to the other side of the island.'),
    ashore: t('Пройдите по Avenida Marítima к домам с деревянными балконами, затем к Plaza de España. Поездку в национальный парк Кальдера-де-Табуриенте лучше планировать отдельно.', 'Пройдіть Avenida Marítima до будинків із дерев’яними балконами, потім до Plaza de España. Поїздку до національного парку Кальдера-де-Табурієнте краще спланувати окремо.', 'Follow Avenida Marítima to the wooden balconies and then Plaza de España. Plan Caldera de Taburiente National Park as a separate trip inland.'),
  },
  'la-restinga': {
    name: t('Ла-Рестинга', 'Ла-Рестінга', 'La Restinga'), point: [-17.9825,27.6408], photo: 'iberia-el-hierro',
    marina: ['Puertos Canarios · La Restinga','Puerto de La Restinga, 38917 El Hierro','https://puertoscanarios.es/project/la-restinga/'],
    arrival: t('В маленькой гавани есть местные рыбацкие и дайверские суда. Запросите место заранее и сравните с Ла-Эстакой на другом берегу Эль-Йерро. Для стоянок вокруг порта проверьте режим морского заповедника.', 'У невеликій гавані є місцеві рибальські й дайверські судна. Запитайте місце заздалегідь і порівняйте з Ла-Естакою на іншому березі Ель-Єрро. Для стоянок навколо порту перевірте режим морського заповідника.', 'The small harbour serves local fishing and dive boats. Enquire ahead and compare La Estaca on the other side of El Hierro. Check marine reserve rules for any stop outside the harbour.'),
    ashore: t('Набережная и рыбные кафе рядом с причалом. Для знакомства с берегом Mar de las Calmas выбирайте местного дайв-оператора и сверяйте условия на дату выхода.', 'Набережна й рибні кафе поруч із причалом. Для знайомства з берегом Mar de las Calmas обирайте місцевого дайв-оператора й звіряйте умови на дату виходу.', 'The promenade and fish restaurants are by the harbour. To explore Mar de las Calmas, ask a local dive operator about conditions on the day.'),
  },
  funchal: {
    name: t('Фуншал', 'Фуншал', 'Funchal'), point: [-16.9074,32.6459], photo: 'iberia-funchal',
    marina: ['Marina do Funchal','Marina do Funchal, 9000 Funchal','https://www.marinadofunchal.pt/islandmadeira/contactos/','+351 291 232 717','9'],
    arrival: t('Подтвердите гостевое место непосредственно у Marina do Funchal. Гавань находится в главном порту, где работают паромы и круизные суда. Для аренды заранее уточните, где встречает экипаж и входит ли шкипер.', 'Підтвердьте гостьове місце безпосередньо в Marina do Funchal. Гавань розташована в головному порту, де працюють пороми й круїзні судна. Для оренди заздалегідь уточніть місце зустрічі й чи входить шкіпер.', 'Confirm a visitor berth directly with Marina do Funchal. It is inside the main port, which also handles ferries and cruise ships. For charter, ask where you meet and whether a skipper is included.'),
    ashore: t('От марины пройдите в Zona Velha и к Mercado dos Lavradores. На обед ищите espada — рыбу-саблю, которую здесь часто подают с бананом.', 'Від марини пройдіть у Zona Velha й до Mercado dos Lavradores. На обід шукайте espada — рибу-шаблю, яку тут часто подають із бананом.', 'Walk to Zona Velha and Mercado dos Lavradores from the marina. Look for espada, black scabbardfish, often served here with banana.'),
    landmarks: [{name:'Mercado dos Lavradores',point:[-16.9047,32.6478]}],
  },
  'quinta-do-lorde': {
    name: t('Кинта-ду-Лорде', 'Кінта-ду-Лорде', 'Quinta do Lorde'), point: [-16.7084,32.7416], photo: 'iberia-quinta',
    marina: ['Marina Quinta do Lorde','Sítio da Piedade, 9200-044 Caniçal, Madeira','https://quintadolorde.pt/en/services/','+351 291 969 607','9'],
    arrival: t('Марина лежит у восточной оконечности Мадейры. Оператор просит вызвать на VHF 9 для помощи на подходе. До выхода в сторону Порту-Санту сверьте ветер у мыса и океанскую зыбь.', 'Марина лежить біля східного краю Мадейри. Оператор просить виклик на VHF 9 для допомоги на підході. До виходу в бік Порту-Санту звірте вітер біля мису й океанську хвилю.', 'The marina is by the eastern tip of Madeira. The operator asks for a call on VHF 9 for arrival assistance. Check headland wind and ocean swell before heading to Porto Santo.'),
    ashore: t('Выделите несколько часов на маршрут Понта-де-Сан-Лоренсу. Уточните актуальный доступ и бронирование тропы. Для обеда у рыбацкого порта съездите в Канисал.', 'Виділіть кілька годин на маршрут Понта-де-Сан-Лоренсу. Уточніть чинний доступ і бронювання стежки. На обід біля рибальського порту з’їздіть до Канісала.', 'Allow a few hours for the Ponta de São Lourenço walk and check current trail access and booking. For lunch by the fishing harbour, head into Caniçal.'),
    landmarks: [{name:'Ponta de São Lourenço · Baía d’Abra',point:[-16.7005,32.7434]}],
  },
  calheta: {
    name: t('Кальета', 'Кальєта', 'Calheta'), point: [-17.1750,32.7186], photo: 'iberia-calheta',
    marina: ['Porto de Recreio da Calheta','Av. D. Manuel I, 9370 Calheta, Madeira','https://portorecreiocalheta.pt/index.php/pt/contactos','+351 916 598 064'],
    arrival: t('Кальета — вариант для западной части южного берега. Перед выходом уточните свободный причал и рабочий канал у гавани. Для перехода в Фуншал проверьте прогноз у мысов по пути.', 'Кальєта — варіант для західної частини південного берега. Перед виходом уточніть вільний причал і робочий канал у гавані. Для переходу до Фуншала перевірте прогноз біля мисів на шляху.', 'Calheta serves the western part of the south coast. Confirm berth availability and the working channel directly. For the leg to Funchal, check the forecast around headlands along the way.'),
    ashore: t('Пляж находится рядом с яхтенной гаванью. Для прогулки по городу поднимитесь к бывшему сахарному заводу и музею современного искусства MUDAS.', 'Пляж розташований поруч із яхтовою гаванню. Для прогулянки містом підніміться до колишнього цукрового заводу й музею сучасного мистецтва MUDAS.', 'The beach is next to the harbour. Walk up into town for the former sugar mill and MUDAS contemporary art museum.'),
    landmarks: [{name:'MUDAS · Museu de Arte Contemporânea',point:[-17.1819,32.7220]}],
  },
  'porto-santo': {
    name: t('Порту-Санту', 'Порту-Санту', 'Porto Santo'), point: [-16.3103,33.0621], photo: 'iberia-porto-santo',
    marina: ['Marina Porto Santo','Estrada Jorge Moura Caldeira de Freitas, 9400-240 Porto Santo','https://www.visitportugal.com/en/node/132955','+351 291 208 617','9'],
    arrival: t('Марина находится внутри коммерческого порта. Свяжитесь на VHF 9 и уточните место ожидания. Переход на Мадейру планируйте с отдельным погодным окном и запасом времени на обратный путь.', 'Марина розташована всередині комерційного порту. Зв’яжіться на VHF 9 і уточніть місце очікування. Перехід на Мадейру плануйте з окремим погодним вікном і запасом часу на повернення.', 'The marina is inside the commercial harbour. Contact on VHF 9 and ask where to wait. Give the open-water passage to Madeira its own weather window and keep time in reserve for the return.'),
    ashore: t('Из гавани отправляйтесь к Вила-Балейре, дому-музею Колумба и длинному песчаному пляжу. Для короткой остановки удобно взять велосипед у города.', 'З гавані вирушайте до Віла-Балейри, будинку-музею Колумба й довгого піщаного пляжу. Для короткої зупинки зручно взяти велосипед біля міста.', 'Head from the harbour to Vila Baleira, the Columbus house museum and the long sandy beach. A bike works well for a short stop.'),
    landmarks: [{name:'Casa Colombo · Museu de Porto Santo',point:[-16.3353,33.0604]}],
  },
};

const arrivalTitle = t('Подход и гостевое место', 'Підхід і гостьове місце', 'Approach and visitor berths');
const shoreTitle = t('Что посмотреть рядом', 'Що подивитися поруч', 'What to see ashore');

export function iberianHarbour(port: Port): LocalHarbour {
  return {
    name: port.name,
    title: t(`${port.name[0]} на яхте · ${port.marina[0]}`, `${port.name[1]} на яхті · ${port.marina[0]}`, `${port.name[2]} by yacht · ${port.marina[0]}`),
    lead: port.arrival,
    point: port.point,
    cover: port.photo,
    landmarks: port.landmarks ?? [],
    notes: [[arrivalTitle, port.arrival], [shoreTitle, port.ashore]],
    sources: [[port.marina[0], port.marina[2]]],
  };
}

export const iberianMarinaContacts = Object.fromEntries(Object.entries(iberianPorts).map(([id, port]) => {
  const [name, address, website, phone, vhf] = port.marina;
  const portControl = id === 'santa-cruz-tenerife' ? [{ channel: '12', name: 'Tenerife Port Control' }] : [];
  return [id, {
    name, address, website,
    phones: phone ? [{ number: phone }] : [],
    radio: vhf ? [{ channel: vhf, name }, ...portControl] : [],
  } satisfies MarinaContact];
}));
