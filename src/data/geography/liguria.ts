import type { LocalHarbour } from './local-harbours';
import type { MarinaContact } from './marina-contacts';
import type { GeoPhotoId } from './saronic-photos';
import type { WorldGuide } from './world-sailing';

type Copy = LocalHarbour['lead'];
type Port = {
  name: Copy;
  cover: GeoPhotoId;
  point: LocalHarbour['point'];
  marina: [name: string, address: string, website: string, phone?: string, channel?: string];
  sight: [name: string, longitude: number, latitude: number];
  arrival: Copy;
  ashore: Copy;
  access: Copy;
  references?: LocalHarbour['sources'];
};
const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];
const portofinoPark = 'https://www.portofinoamp.it/nautica/porti-e-approdi';
const riviera = 'https://www.rivieradeifiori.it/en/tourist-ports/';
const regionPorts = 'https://lamialiguria.it/hm_active/porti-turistici/';
const rail = 'https://www.trenitalia.com/it/regionale/collegamenti-regionale/cinque-terre-in-treno.html';
const cinqueTerre = 'https://www.parconazionale5terre.it/page.php?id=346';
const mirabelloCharter = 'https://www.mysailingweek.com/wp-content/uploads/My-Sailing-Week-Base-Info-Porto-Mirabello-La-Spezia-EN.pdf';
const forecast = ['ARPAL Liguria · Bollettino mare', 'https://www.arpal.liguria.it/tematiche/meteo/bollettino-mare.html'] satisfies WorldGuide['forecast'];

const ports = {
  ventimiglia: {
    name: t('Вентимилья', 'Вентімілья', 'Ventimiglia'), point: [7.5966,43.7895], cover: 'liguria-ventimiglia',
    marina: ['Cala del Forte', 'Passeggiata G. Marconi, 18039 Ventimiglia', 'https://caladelforte-ventimiglia.it/contact', '+39 0184 33109', '73'],
    sight: ['Cattedrale di Santa Maria Assunta', 7.6028,43.7917],
    arrival: t('Для захода с французской стороны запросите место в Cala del Forte. Марина принимает вызовы на VHF 73 и публикует отдельный телефон швартовщиков для позднего подхода.', 'Для заходу з французького боку запитайте місце в Cala del Forte. Марина приймає виклики на VHF 73 і публікує окремий телефон швартувальників для пізнього підходу.', 'For a first stop from France, book with Cala del Forte. Use VHF 73. The marina lists a separate line-handlers’ number for late arrivals.'),
    ashore: t('Поднимитесь к собору в старом городе. Для закупок на лодку оставьте отдельный выход в нижний город на другом берегу Ройи.', 'Підніміться до собору в старому місті. На закупи для яхти залиште окремий вихід у нижнє місто на іншому березі Рої.', 'Climb to the cathedral in the old town. Allow a separate walk across the Roya for provisions in the lower town.'),
    access: t('Вентимилья удобна для пересадки с французского TER на итальянский поезд. От станции к Cala del Forte с багажом лучше заранее согласовать машину или место встречи.', 'У Вентімільї зручно пересісти з французького TER на італійський потяг. Від станції до Cala del Forte з багажем завчасно узгодьте авто або місце зустрічі.', 'Ventimiglia is the interchange between French TER and Italian trains. From the station, arrange a ride or agree on a meeting point if carrying crew bags.'),
  },
  sanremo: {
    name: t('Сан-Ремо', 'Санремо', 'Sanremo'), point: [7.7892,43.8179], cover: 'liguria-sanremo',
    marina: ['Portosole', 'Corso Salvo D’Acquisto 32, 18038 Sanremo', 'https://www.portosolesanremo.it/', '+39 0184 5371', '09'],
    sight: ['La Pigna',7.7755,43.8200],
    arrival: t('Запрашивайте место именно в Portosole, восточнее Старого порта. Оператор публикует схему бассейна и порядок сообщения о прибытии. Уточните точку встречи у понтона.', 'Запитуйте місце саме в Portosole, на схід від Старого порту. Оператор публікує схему басейну й порядок повідомлення про прибуття. Уточніть місце зустрічі біля понтона.', 'Book with Portosole, east of the Old Port. The operator publishes a basin plan and arrival reporting procedure. Confirm the meeting point at your pontoon.'),
    ashore: t('По набережной идите в центр, затем поднимитесь по переулкам Ла-Пиньи. На более короткую прогулку подойдёт бывшая железнодорожная трасса вдоль берега.', 'Набережною йдіть до центру, далі підніміться провулками Ла-Піньї. Для коротшої прогулянки підійде колишня залізнична колія вздовж берега.', 'Follow the waterfront into town and climb the lanes of La Pigna. For a shorter level walk, follow the former railway along the coast.'),
    access: t('Станция Sanremo находится восточнее центра. Водителю или экипажу укажите Portosole, чтобы не встретиться у Старого порта.', 'Станція Sanremo розташована на схід від центру. Водієві або екіпажу вкажіть Portosole, щоб не зустрітися біля Старого порту.', 'Sanremo station is east of the centre. Specify Portosole for pickup so the crew goes to the right harbour.'),
  },
  'santo-stefano-al-mare': {
    name: t('Санто-Стефано-аль-Маре', 'Санто-Стефано-аль-Маре', 'Santo Stefano al Mare'), point: [7.9063,43.8341], cover: 'liguria-santo-stefano-al-mare',
    marina: ['Marina degli Aregai', 'Via Gianni Cozzi 1, 18010 Santo Stefano al Mare', riviera, '+39 0184 4891', '09'],
    sight: ['Pista ciclabile del Ponente Ligure',7.9005,43.8378],
    arrival: t('Для ночёвки между Сан-Ремо и Империей запрашивайте гостевое место в Marina degli Aregai. При необходимости подберите время заправки и вход к своему понтону.', 'Для ночівлі між Санремо та Імперією запитуйте гостьове місце в Marina degli Aregai. За потреби підберіть час заправлення та вхід до свого понтона.', 'For an overnight between Sanremo and Imperia, request a visitor berth at Marina degli Aregai. Check fuel availability and your pontoon gate if needed.'),
    ashore: t('Из марины выйдите на прибрежную велодорожку по бывшей железной дороге. На короткую прогулку идите к старому центру Санто-Стефано.', 'З марини вийдіть на прибережну велодоріжку колишньою залізницею. Для короткої прогулянки йдіть до старого центру Санто-Стефано.', 'Join the coastal cycle path along the former railway. For a short walk, head into old Santo Stefano.'),
    access: t('Для встречи экипажа проверьте поезд до Taggia–Arma и пересадку на автобус или такси до Via Gianni Cozzi. У города и марины разные точки высадки.', 'Для зустрічі екіпажу перевірте потяг до Taggia–Arma й пересадку на автобус чи таксі до Via Gianni Cozzi. Місто й марина мають різні місця висадки.', 'For crew pickup, check trains to Taggia–Arma and onward bus or taxi to Via Gianni Cozzi. The marina and village have separate drop-off points.'),
  },
  imperia: {
    name: t('Империя', 'Імперія', 'Imperia'), point: [8.0169,43.8793], cover: 'liguria-imperia',
    marina: ['Porto turistico d’Imperia · Porto Maurizio', 'Borgo Marina, 18100 Imperia', riviera, '+39 0183 62679', '09'],
    sight: ['Parasio',8.0136,43.8754],
    arrival: t('Porto Maurizio и Онелья находятся в разных частях Империи. Для гостевой стоянки у Борго-Марины уточняйте место в туристическом порту Porto Maurizio.', 'Porto Maurizio й Онелья лежать у різних частинах Імперії. Для гостьової стоянки біля Борго-Марини запитуйте місце в туристичному порту Porto Maurizio.', 'Porto Maurizio and Oneglia are in different parts of Imperia. For a visitor berth near Borgo Marina, contact Porto Maurizio specifically.'),
    ashore: t('От Борго-Марины поднимитесь в старый квартал Паразио. Рыбные прилавки Онельи на другом берегу городской бухты лучше оставить на отдельную поездку.', 'Від Борго-Марини підніміться до старого кварталу Паразіо. Рибні прилавки Онельї на іншому боці міської бухти краще залишити на окрему поїздку.', 'Climb from Borgo Marina into old Parasio. Save the fish stalls at Oneglia across town for a separate visit.'),
    access: t('Из станции Imperia планируйте отдельную дорогу до марины и пришлите команде адрес Porto Maurizio. Сумки удобнее привезти прямо к береговому входу.', 'Від станції Imperia сплануйте окрему дорогу до марини й надішліть команді адресу Porto Maurizio. Сумки зручніше довезти до берегового входу.', 'Allow a separate transfer from Imperia station. Send the crew the Porto Maurizio address and arrange a drop-off at the marina gate.'),
  },
  andora: {
    name: t('Андора', 'Андора', 'Andora'), point: [8.1552,43.9501], cover: 'liguria-andora',
    marina: ['Porto turistico di Andora', 'Via Aurelia, 17051 Andora', 'https://www.portodiandora.it/it/contatti/', '+39 0182 88313', '09'],
    sight: ['Lungomare di Andora',8.1465,43.9514],
    arrival: t('До выхода запросите назначенный понтон и сверяйте прогноз у Капо-Меле. У городского порта Андоры есть отдельный контакт на случай прибытия вне часов работы офиса.', 'Перед виходом запитайте призначений понтон і звірте прогноз біля Капо-Меле. Міський порт Андори має окремий контакт для прибуття поза годинами роботи офісу.', 'Request your pontoon before departure and check the forecast off Capo Mele. Andora’s harbour lists a separate out-of-hours contact.'),
    ashore: t('За короткую остановку пройдите от порта вдоль пляжей. Средневековая часть Андоры находится выше и дальше от моря: запланируйте отдельную поездку.', 'За коротку зупинку пройдіть від порту вздовж пляжів. Середньовічна частина Андори лежить вище й далі від моря. Заплануйте окрему поїздку.', 'For a short stop, walk along the beaches from the port. The medieval part of Andora is uphill and inland, better as a separate visit.'),
    access: t('Вокзал Andora находится в стороне от набережной. Для встречи команды с тяжёлыми сумками укажите Porto turistico на Via Aurelia.', 'Вокзал Andora осторонь набережної. Для зустрічі команди з важкими сумками вкажіть Porto turistico на Via Aurelia.', 'Andora station is inland from the waterfront. For a road pickup with heavy bags, specify Porto turistico on Via Aurelia.'),
  },
  alassio: {
    name: t('Алассио', 'Алассіо', 'Alassio'), point: [8.1926,44.0155], cover: 'liguria-alassio',
    marina: ['Marina di Alassio · Porto Luca Ferrari', 'Porto Luca Ferrari 4, 17021 Alassio', 'https://marinadialassio.net/contatti/', '+39 0182 645012', '09'],
    sight: ['Muretto di Alassio',8.1714,44.0070],
    arrival: t('Запрашивайте Porto Luca Ferrari у восточного конца города. Для открытого участка у острова Галлинара сверяйте волну и действующие ограничения до выхода.', 'Запитуйте Porto Luca Ferrari біля східного краю міста. На відкритій ділянці біля острова Галлінара звірте хвилю та чинні обмеження перед виходом.', 'Request a berth at Porto Luca Ferrari on the eastern edge of town. Check swell and any local restrictions off Gallinara before leaving.'),
    ashore: t('От порта можно идти на запад к торговой улице Буделло и к стене Муретто. В кондитерских ищите baci di Alassio с шоколадной начинкой.', 'Від порту можна йти на захід до торгової вулиці Буделло й стіни Муретто. У кондитерських шукайте baci di Alassio із шоколадною начинкою.', 'Walk west to the Budello shopping lane and the Muretto wall. Look for chocolate-filled baci di Alassio at local pastry shops.'),
    access: t('Из станции Alassio до марины останется отдельный участок по городу. Для такси называйте Porto Luca Ferrari и уточняйте нужный береговой вход.', 'Від станції Alassio до марини ще треба дістатися містом. Для таксі називайте Porto Luca Ferrari й уточнюйте потрібний береговий вхід.', 'There is a final leg through town from Alassio station. Give your driver Porto Luca Ferrari and check the correct gate.'),
  },
  loano: {
    name: t('Лоано', 'Лоано', 'Loano'), point: [8.2673,44.1379], cover: 'liguria-loano',
    marina: ['Marina di Loano', 'Lungomare Madonna di Loreto 2, 17025 Loano', 'https://www.marinadiloano.it/en/contacts', '+39 019 675445', '09'],
    sight: ['Palazzo Doria',8.2600,44.1297],
    arrival: t('Гостевое место и сервис запрашивайте у Marina di Loano. Если нужна работа с лодкой, согласуйте её с технической зоной отдельно от заявки на стоянку.', 'Гостьове місце й сервіс запитуйте в Marina di Loano. Якщо потрібні роботи з яхтою, погодьте їх із технічною зоною окремо від заявки на стоянку.', 'Contact Marina di Loano for a visitor berth. If you need boat work, book with the service area separately.'),
    ashore: t('Пройдите от портовой набережной к старому центру и Палаццо Дориа. Магазины в городе удобны для пополнения запасов перед выходом на восток.', 'Пройдіть від портової набережної до старого центру й Палаццо Доріа. Крамниці в місті зручні для поповнення запасів перед виходом на схід.', 'Follow the waterfront into the old centre and to Palazzo Doria. Stock up in town before continuing east.'),
    access: t('Станция Loano находится западнее марины. Уточните номер входа и где машину пропустят ближе к понтону.', 'Станція Loano розташована західніше від марини. Уточніть номер входу й де авто пропустять ближче до понтона.', 'Loano station is west of the marina. Confirm the gate and the closest place a car can reach your pontoon.'),
  },
  'finale-ligure': {
    name: t('Финале-Лигуре', 'Фінале-Лігуре', 'Finale Ligure'), point: [8.3650,44.1730], cover: 'liguria-finale-ligure',
    marina: ['Marina di Capo San Donato', 'Via Aurelia, 17024 Finale Ligure', 'https://www.marinafinaleligure.it/marina-di-finale-ligure-capo-s-donato/servizi-e-infrastrutture/', '+39 019 603290', '69'],
    sight: ['Finalborgo · Porta Testa',8.3277,44.1757],
    arrival: t('Запрашивайте стоянку в Capo San Donato у восточной окраины города. При неблагоприятной волне заранее проверьте условия входа у марины и запасной вариант в Лоано.', 'Запитуйте стоянку в Capo San Donato біля східної околиці міста. За несприятливої хвилі завчасно перевірте вхід у марини й запасний варіант у Лоано.', 'Ask for a berth at Capo San Donato east of town. If there is swell, confirm access with the marina and check Loano as a fallback.'),
    ashore: t('Между портом и центром есть прогулка вдоль берега. Стены и площадь Финальборго находятся дальше вглубь, на них стоит выделить отдельное время.', 'Між портом і центром можна пройти вздовж берега. Мури й площа Фінальборго лежать далі вглибині, на них варто залишити окремий час.', 'Walk along the coast from the port into town. The walls and square of inland Finalborgo merit a separate visit.'),
    access: t('От станции Finale Ligure Marina держите в маршруте отдельный участок до Capo San Donato. Название станции может сбить с толку: она обслуживает город, а не причалы.', 'Від станції Finale Ligure Marina заплануйте окрему ділянку до Capo San Donato. Станція обслуговує місто, а причали лежать далі.', 'Allow a separate leg from Finale Ligure Marina station to Capo San Donato. The railway station serves the town, with the yacht harbour farther away.'),
  },
  savona: {
    name: t('Савона', 'Савона', 'Savona'), point: [8.4883,44.3082], cover: 'liguria-savona',
    marina: ['Darsena Vecchia · Assonautica Savona', 'Lungomare Matteotti 1, 17100 Savona', 'https://www.assonauticasavonanews.it/contatti/', '+39 019 821451', '09'],
    sight: ['Fortezza del Priamar',8.4841,44.3044],
    arrival: t('Для захода в старую яхтенную гавань обращайтесь в Assonautica. У Савоны есть коммерческие и круизные причалы. Запросите маршрут в нужный бассейн и отдельно учитывайте движение больших судов.', 'Для заходу в стару яхтову гавань звертайтеся до Assonautica. У Савоні є торгові й круїзні причали. Запитайте шлях до потрібного басейну та окремо врахуйте рух великих суден.', 'Contact Assonautica for the old yacht harbour. Savona also has commercial and cruise berths. Confirm the route to your basin and watch large ship traffic.'),
    ashore: t('От старой гавани пройдите к башне Леон-Панкальдо и крепости Приамар. За обедом попробуйте местную белую farinata из пшеничной муки.', 'Від старої гавані пройдіть до вежі Леон-Панкальдо й фортеці Пріамар. До обіду спробуйте місцеву білу farinata із пшеничного борошна.', 'Walk from the old basin to the Leon Pancaldo tower and Priamar fortress. Look for local white wheat farinata at lunch.'),
    access: t('От вокзала Savona до Darsena Vecchia можно идти через центр. Для такси давайте адрес яхтенной гавани, не круизного терминала.', 'Від вокзалу Savona до Darsena Vecchia можна пройти через центр. Для таксі давайте адресу яхтової гавані, а не круїзного термінала.', 'From Savona station, walk through the centre to Darsena Vecchia. For a taxi, give the yacht harbour address.'),
  },
  varazze: {
    name: t('Варацце', 'Варацце', 'Varazze'), point: [8.5654,44.3533], cover: 'liguria-varazze',
    marina: ['Marina di Varazze', 'Via Maestri d’Ascia 24, 17019 Varazze', 'https://www.d-marin.com/en/marinas/marina-di-varazze/', '+39 019 935321', '09'],
    sight: ['Lungomare Europa · Varazze',8.5913,44.3590],
    arrival: t('Marina di Varazze принимает гостевые заявки. Согласуйте понтон, если планируете поздний приход. Для экипажа, который заканчивает переход в районе Генуи, это вариант западнее большого порта.', 'Marina di Varazze приймає гостьові заявки. Узгодьте понтон, якщо плануєте пізній прихід. Для екіпажу, який завершує перехід біля Генуї, це варіант західніше великого порту.', 'Marina di Varazze takes visitor berth requests. Confirm the pontoon for a late arrival. It is an option west of the main Genoa harbour when ending a leg in the area.'),
    ashore: t('Пройдите от марины через старый центр к Lungomare Europa. На продолжительную прогулку можно отвести больше времени и пройти часть бывшей железной дороги в сторону Коголето.', 'Пройдіть від марини через старий центр до Lungomare Europa. Для довшої прогулянки пройдіть частину колишньої залізниці в бік Коголето.', 'Walk through the old centre to Lungomare Europa. For a longer stop, follow the former railway trail towards Cogoleto.'),
    access: t('От станции Varazze выходите к западной стороне города. Если экипаж приезжает с сумками, встречайтесь у входа на Via Maestri d’Ascia.', 'Від станції Varazze виходьте в західну частину міста. Якщо екіпаж приїжджає із сумками, зустрічайтеся біля входу на Via Maestri d’Ascia.', 'Varazze station is on the west side of town. Meet crew with bags at the Via Maestri d’Ascia entrance.'),
  },
  genoa: {
    name: t('Генуя', 'Генуя', 'Genoa'), point: [8.9234,44.4092], cover: 'liguria-genoa',
    marina: ['Marina Porto Antico', 'Molo Ponte Morosini, 16126 Genova', 'https://marinaportoantico.it/en/contacts-mooring/', '+39 010 2470039', '74'],
    sight: ['Galata Museo del Mare',8.9233,44.4149],
    arrival: t('Porto Antico удобен для ночёвки в центре. Если в подтверждении указана Marina Genova у аэропорта, это совсем другая гавань. Сверьте название марины, понтон и рабочий канал.', 'Porto Antico зручний для ночівлі в центрі. Якщо в підтвердженні вказано Marina Genova біля аеропорту, це інша гавань. Звірте назву марини, понтон і робочий канал.', 'Porto Antico is convenient for a city-centre stay. Marina Genova at the airport is a separate harbour. Confirm your marina, pontoon and working channel.'),
    ashore: t('От причалов пройдите к морскому музею Галата и дальше в переулки старого города. Для еды на борту удобно запастись генуэзской фокаччей у пекарей центра.', 'Від причалів пройдіть до морського музею Галата й далі в провулки старого міста. На борт зручно взяти генуезьку фокачу в пекарнях центру.', 'Walk to Galata Maritime Museum and then into the old town’s alleys. Pick up Genoese focaccia from a bakery for the boat.'),
    access: t('Для Porto Antico проверьте маршрут от Genova Piazza Principe. При прилёте выбирайте трансфер в центр к Ponte Morosini, если именно там ваш понтон.', 'Для Porto Antico перевірте маршрут від Genova Piazza Principe. Після прильоту обирайте трансфер у центр до Ponte Morosini, якщо ваш понтон саме там.', 'For Porto Antico, check the route from Genova Piazza Principe. If flying in, head to Ponte Morosini in the centre when that is your confirmed berth.'),
  },
  camogli: {
    name: t('Камольи', 'Камольї', 'Camogli'), point: [9.1516,44.3508], cover: 'liguria-camogli',
    marina: ['Porto di Camogli · ormeggi', 'Porticciolo, 16032 Camogli', 'https://www.comune.camogli.ge.it/amministrazione/documenti_e_dati/documenti_tecnici_di_supporto/documento_147.html'],
    sight: ['Castello della Dragonara',9.1518,44.3497],
    arrival: t('Маленькая гавань работает с рыбацкими и пассажирскими судами. Возможность гостевого места уточните через опубликованную муниципалитетом схему обслуживания. Для уверенной ночёвки держите подтверждённое место в другой гавани.', 'Мала гавань обслуговує рибальські й пасажирські судна. Наявність гостьового місця звірте через опубліковану муніципалітетом схему обслуговування. Для ночівлі майте підтверджене місце в іншій гавані.', 'This small harbour serves fishing and passenger boats. Check visitor berthing through the municipality’s published service information. Arrange a confirmed fallback for an overnight stop.'),
    ashore: t('Из порта идите к базилике на мысу и замку Драгонара. У воды можно попробовать местную фокаччу. На поездку к аббатству Сан-Фруттуозо проверьте расписание катера.', 'З порту йдіть до базиліки на мисі й замку Драгонара. Біля води спробуйте місцеву фокачу. Для поїздки до абатства Сан-Фруттуозо звірте розклад катера.', 'Walk to the basilica on the headland and Castello della Dragonara. Try focaccia on the waterfront. Check passenger boats for a trip to San Fruttuoso abbey.'),
    access: t('От станции Camogli–San Fruttuoso спуститесь к старому центру. Это запасной способ увидеть Камольи, если заход или высадка с яхты не подтверждены.', 'Від станції Camogli–San Fruttuoso спустіться до старого центру. Це запасний спосіб побачити Камольї, якщо захід або висадка з яхти не підтверджені.', 'Walk down to the old centre from Camogli–San Fruttuoso station. Rail is an alternative if you cannot confirm a berth or landing.'),
  },
  portofino: {
    name: t('Портофино', 'Портофіно', 'Portofino'), point: [9.2126,44.3024], cover: 'liguria-portofino',
    marina: ['Portofino Yacht Marina', 'Molo Umberto I, 16034 Portofino', 'https://www.portofinoyachtmarina.com/en/contacts/', '+39 0185 472070', '12'],
    sight: ['Castello Brown',9.2155,44.3010],
    references: [['Area Marina Protetta Portofino', 'https://www.portofinoamp.it/come/attivita/nautica']],
    arrival: t('Уточняйте гостевой причал и ограничения по габаритам до выхода. Для стоянок вокруг мыса открывайте зональную карту морского парка: условия в гавани и за её пределами различаются.', 'Уточнюйте гостьовий причал і обмеження за габаритами перед виходом. Для стоянок довкола мису відкривайте карту зон морського парку: умови в гавані й поза нею різні.', 'Confirm a visitor berth and dimensional limits before departure. Use the marine park zoning map outside the harbour, where different rules apply.'),
    ashore: t('С площади у воды поднимитесь к церкви Сан-Джорджо и замку Браун. Если нужен только вид на бухту, можно ограничиться первым подъёмом к церкви.', 'З площі біля води підніміться до церкви Сан-Джорджо й замку Браун. Якщо потрібен краєвид на бухту, можна обмежитися першим підйомом до церкви.', 'Climb from the waterfront square to San Giorgio church and Castello Brown. For a shorter stop, the church already has a view over the bay.'),
    access: t('Если причал занят, оставьте яхту в подтверждённой марине и приезжайте через Санта-Маргериту на автобусе или пассажирском катере. Сверьте обратный рейс на свою дату.', 'Якщо причал зайнятий, залиште яхту в підтвердженій марині й приїжджайте через Санта-Маргериту автобусом або катером. Звірте зворотний рейс на свою дату.', 'If the harbour is full, stay in a confirmed marina and visit by bus or passenger boat via Santa Margherita. Check the return timetable.'),
  },
  'santa-margherita-ligure': {
    name: t('Санта-Маргерита-Лигуре', 'Санта-Маргерита-Лігуре', 'Santa Margherita Ligure'), point: [9.2165,44.3291], cover: 'liguria-santa-margherita-ligure',
    marina: ['Marina di Santa Margherita', 'Calata del Porto, 16038 Santa Margherita Ligure', 'https://www.marinadisanta.it/contatti', '+39 335 8411379', '11'],
    sight: ['Villa Durazzo',9.2121,44.3323],
    arrival: t('В общей гавани есть яхты, пассажирские суда и местные рыбаки. Сообщите размеры лодки оператору и запросите точный понтон. Из Санта-Маргериты удобно отдельно съездить в Портофино.', 'У спільній гавані є яхти, пасажирські судна й місцеві рибалки. Повідомте оператору розміри яхти й запитайте точний понтон. Із Санта-Маргерити зручно окремо з’їздити до Портофіно.', 'The harbour serves yachts, passenger boats and fishing vessels. Give the marina your dimensions and ask for the exact pontoon. Portofino is an easy separate shore trip from here.'),
    ashore: t('От причала выйдите к набережной и поднимитесь в сад виллы Дураццо. Если в планах прогулка к Параджи, проверьте, где проходит пешеходный участок.', 'Від причалу вийдіть на набережну й підніміться до саду вілли Дураццо. Для прогулянки до Параджі перевірте, де йде пішохідна ділянка.', 'From the quay, walk up to the gardens of Villa Durazzo. If continuing towards Paraggi, check the pedestrian route along the coast.'),
    access: t('Приезжайте на станцию Santa Margherita Ligure–Portofino, затем уточните пеший путь или такси до Calata del Porto. Для пассажирского катера нужен другой причал.', 'Приїжджайте на станцію Santa Margherita Ligure–Portofino, далі уточніть пішу дорогу чи таксі до Calata del Porto. Для пасажирського катера потрібен інший причал.', 'Use Santa Margherita Ligure–Portofino station and check the final walk or taxi to Calata del Porto. Verify the separate passenger boat landing if transferring.'),
  },
  rapallo: {
    name: t('Рапалло', 'Рапалло', 'Rapallo'), point: [9.2250,44.3448], cover: 'liguria-rapallo',
    marina: ['Porto Carlo Riva', 'Calata Andrea Doria 3, 16035 Rapallo', 'https://portocarloriva.it/ita/contatti/', '+39 0185 472155', '09'],
    sight: ['Castello sul Mare',9.2342,44.3482],
    arrival: t('Porto Carlo Riva и городские причалы на набережной обслуживаются отдельно. Если вам нужен транзитный понтон, в запросе укажите время захода и длину яхты.', 'Porto Carlo Riva й міські причали на набережній обслуговують окремо. Для транзитного понтона вкажіть у заявці час заходу й довжину яхти.', 'Porto Carlo Riva and the municipal waterfront quays are separate. Ask for a visitor pontoon with your ETA and yacht length.'),
    ashore: t('Обойдите бухту по набережной до замка у моря. Подъём к святилищу Монталлегро лучше планировать отдельно и сверять работу канатной дороги.', 'Обійдіть бухту набережною до замку біля моря. Підйом до святині Монталлегро краще планувати окремо й звіряти роботу канатної дороги.', 'Follow the waterfront to the seafront castle. Save the Montallegro sanctuary for a separate outing and check the cable car.'),
    access: t('Из станции Rapallo можно идти через центр. Для экипажа с сумками отправьте адрес Porto Carlo Riva; прогулочные катера и яхтенная марина используют разные места посадки.', 'Від станції Rapallo можна йти через центр. Екіпажу із сумками надішліть адресу Porto Carlo Riva. Прогулянкові катери та яхтова марина мають різні місця посадки.', 'Walk through the centre from Rapallo station. Send crew with bags the Porto Carlo Riva address. Excursion boats and the yacht marina use different boarding points.'),
  },
  chiavari: {
    name: t('Кьявари', 'К’яварі', 'Chiavari'), point: [9.3213,44.3120], cover: 'liguria-chiavari',
    marina: ['Marina di Chiavari', 'Corso Cristoforo Colombo, 16043 Chiavari', 'https://marina-chiavari.it/contattaci/', '+39 0185 364081', '10'],
    sight: ['Piazza Mazzini',9.3241,44.3172],
    arrival: t('Сверяйте оператора и сторону бассейна. Calata Ovest у западной набережной обслуживается отдельно. Для городской марины смотрите опубликованные контакты порта Кьявари.', 'Звіряйте оператора й бік басейну. Calata Ovest біля західної набережної обслуговують окремо. Для міської марини дивіться опубліковані контакти порту К’яварі.', 'Confirm the operator and side of the basin. Calata Ovest is managed separately. For the municipal marina, use the contacts published by Marina di Chiavari.'),
    ashore: t('От порта через вокзал можно пройти под аркады старого города. Для закупок зайдите в район площади Мадзини и торговых улиц вокруг неё.', 'Від порту через вокзал можна пройти під аркади старого міста. По продукти зайдіть до площі Мадзіні й вулиць навколо неї.', 'Walk inland past the station to the old town’s arcades. For provisions, head to Piazza Mazzini and the surrounding streets.'),
    access: t('Станция Chiavari рядом с берегом. При встрече различайте Chiavari и Lavagna: через реку Энтелла лежит другой порт и другая станция.', 'Станція Chiavari біля берега. Для зустрічі розрізняйте Chiavari й Lavagna: за річкою Ентелла інший порт та інша станція.', 'Chiavari station is near the waterfront. Lavagna across the Entella is a separate harbour and railway station.'),
  },
  lavagna: {
    name: t('Лаванья', 'Лаванья', 'Lavagna'), point: [9.3368,44.3062], cover: 'liguria-lavagna',
    marina: ['Marina di Lavagna', 'Calata Porto Turistico, 16033 Lavagna', 'https://www.marinadilavagna.com/', '+39 0185 312626', '09'],
    sight: ['Basilica di Santo Stefano',9.3475,44.3093],
    references: [['F2i Levante · Marina di Lavagna', 'https://www.f2isgr.it/it/media/comunicati-stampa/f2i-levante-firma-la-concessione-e-avvia-la-gestione-della-nuova-marina-di-lavagna.html']],
    arrival: t('В Лаванье большой порт с несколькими причалами и операторами. Сверьте название базы в подтверждении. Гостевое место и выдача чартерной яхты оформляются отдельно.', 'У Лаваньї великий порт із кількома причалами й операторами. Звірте назву бази в підтвердженні. Гостьове місце й видачу чартерної яхти погоджують окремо.', 'Lavagna is a large harbour with several quays and operators. Match the charter base to your confirmation. Arrange a visitor berth separately from yacht handover.'),
    ashore: t('Пройдите от марины в старый центр и к базилике Санто-Стефано. В портовом квартале можно купить продукты перед выходом в сторону Чинкве-Терре.', 'Пройдіть від марини до старого центру й базиліки Санто-Стефано. У портовому кварталі можна купити продукти перед виходом у бік Чинкве-Терре.', 'Walk from the marina to the old town and Santo Stefano basilica. Buy provisions in the port district before continuing towards the Cinque Terre.'),
    access: t('Выходите на станции Lavagna. При встрече с командой передайте конкретные ворота или номер причала: один адрес порта для большого бассейна недостаточен.', 'Виходьте на станції Lavagna. Для зустрічі з командою надішліть конкретні ворота або номер причалу. Однієї адреси на весь басейн замало.', 'Get off at Lavagna station. Share the specific gate or pontoon number rather than relying on a single address for the whole basin.'),
  },
  'sestri-levante': {
    name: t('Сестри-Леванте', 'Сестрі-Леванте', 'Sestri Levante'), point: [9.3907,44.2706], cover: 'liguria-sestri-levante',
    marina: ['Porto di Sestri Levante', 'Porto, Baia delle Favole, 16039 Sestri Levante', regionPorts],
    sight: ['Baia del Silenzio',9.3942,44.2690],
    arrival: t('Порт со стороны Baia delle Favole и пляжная Baia del Silenzio — разные места. Планируйте заход только после подтверждения места или законной стоянки. Для ночёвки можно заранее запросить марину в Лаванье.', 'Порт із боку Baia delle Favole й пляжна Baia del Silenzio — різні місця. Плануйте захід після підтвердження місця або законної стоянки. Для ночівлі можна завчасно запитати марину в Лаваньї.', 'The harbour on Baia delle Favole and the beach at Baia del Silenzio are separate. Confirm a berth or permitted mooring before departure. Lavagna is a fallback for an overnight stop.'),
    ashore: t('Из гавани пройдите через старые улицы к бухте Тишины. Для короткой поездки без яхты удобно совместить обе бухты в одной прогулке.', 'З гавані пройдіть старими вулицями до бухти Тиші. Для короткої поїздки без яхти зручно поєднати обидві бухти в одній прогулянці.', 'Walk through the old streets to the Bay of Silence. Both bays make a single walk if visiting without the boat.'),
    access: t('Из станции Sestri Levante можно пройти в старый центр. Если экипаж встречается в порту, в сообщении укажите Baia delle Favole и конкретный причал.', 'Від станції Sestri Levante можна пройти до старого центру. Якщо екіпаж зустрічається в порту, укажіть Baia delle Favole й конкретний причал.', 'Walk into the old centre from Sestri Levante station. For a marina meeting point, specify Baia delle Favole and the exact quay.'),
  },
  portovenere: {
    name: t('Портовенере', 'Портовенере', 'Porto Venere'), point: [9.8367,44.0506], cover: 'liguria-portovenere',
    marina: ['Porto di Porto Venere', 'Calata Doria, 19025 Porto Venere', 'https://www.comune.portovenere.sp.it/amministrazione/documenti_e_dati/atti_normativi/documento_167.html'],
    sight: ['Chiesa di San Pietro',9.8329,44.0500],
    arrival: t('В проливе у Пальмарии ходят пассажирские катера. Место у набережной подтвердите до подхода. При отсутствии места сравните Ла-Специю и поездку в Портовенере с берега.', 'У протоці біля Пальмарії ходять пасажирські катери. Місце біля набережної підтвердьте до підходу. Якщо місця немає, порівняйте Ла-Спецію й поїздку до Портовенере суходолом.', 'Passenger boats use the channel by Palmaria. Confirm a berth by the waterfront before approaching. If full, consider La Spezia and a shore trip to Porto Venere.'),
    ashore: t('От набережной пройдите по старой улице к церкви Сан-Пьетро на скале. На Пальмарию стоит оставить отдельное время и проверить обратный катер.', 'Від набережної пройдіть старою вулицею до церкви Сан-П’єтро на скелі. На Пальмарію залиште окремий час і звірте зворотний катер.', 'Follow the old street from the waterfront to San Pietro church on the rocks. Allow a separate visit to Palmaria and check the return boat.'),
    access: t('В Портовенере нет железнодорожной станции. Из La Spezia Centrale проверьте автобус и сезонную морскую альтернативу, особенно если у команды много багажа.', 'У Портовенере немає залізничної станції. Від La Spezia Centrale перевірте автобус і сезонний морський варіант, особливо з великим багажем.', 'Porto Venere has no railway station. From La Spezia Centrale, compare a bus with the seasonal passenger boat, especially with crew bags.'),
  },
  'la-spezia': {
    name: t('Ла-Специя', 'Ла-Спеція', 'La Spezia'), point: [9.8342,44.0983], cover: 'liguria-la-spezia',
    marina: ['Porto Mirabello', 'Viale Italia, Molo Mirabello, 19124 La Spezia', 'https://www.d-marin.com/en/marinas/porto-mirabello/', '+39 0187 778108', '73'],
    sight: ['Museo Tecnico Navale',9.8211,44.1002],
    references: [['Trenitalia · Cinque Terre', rail], ['Parco Nazionale delle Cinque Terre', cinqueTerre], ['My Sailing Week · Porto Mirabello', mirabelloCharter]],
    arrival: t('Для городского захода сверяйте Porto Mirabello. Porto Lotti и другие марины залива имеют отдельные подходы. Уточните адрес базы при выдаче и проверьте ограничения рядом с коммерческими и военными акваториями.', 'Для заходу в місто звіряйте Porto Mirabello. Porto Lotti та інші марини затоки мають окремі підходи. Уточніть адресу бази для видачі й обмеження біля торгових і військових акваторій.', 'For a city berth, confirm Porto Mirabello. Porto Lotti and the other marinas have separate approaches. Check your handover address and restrictions near commercial and naval areas.'),
    ashore: t('С марины пройдите к морскому техническому музею и в центр. Для Чинкве-Терре удобно оставить яхту в заливе и воспользоваться региональным поездом.', 'З марини пройдіть до морського технічного музею й у центр. Для Чинкве-Терре зручно залишити яхту в затоці й скористатися регіональним потягом.', 'Walk from the marina to the naval museum and into town. For the Cinque Terre, leave the boat in the gulf and take a regional train.'),
    access: t('Из La Spezia Centrale до Mirabello с сумками стоит запланировать последний участок на такси. My Sailing Week публикует инструкцию по приёмке в Mirabello. В Чинкве-Терре удобно ехать на поезде. Для захода на яхте отдельно проверьте разрешения морского парка.', 'Від La Spezia Centrale до Mirabello із сумками сплануйте останню ділянку на таксі. My Sailing Week публікує інструкцію з приймання яхти в Mirabello. До Чинкве-Терре зручно їхати потягом. Для заходу на яхті окремо перевірте дозволи морського парку.', 'With bags, allow a taxi from La Spezia Centrale to Mirabello. My Sailing Week publishes its Mirabello base instructions. For the Cinque Terre, use the regional train or check the marine park permits before visiting by yacht.'),
  },
} satisfies Record<string, Port>;

const locations: Record<string, Port> = ports;

const railStops: Record<string, LocalHarbour['landmarks'][number]> = {
  ventimiglia: {name: 'Stazione di Ventimiglia', point: [7.6101, 43.7927], kind: 'train'},
  genoa: {name: 'Genova Piazza Principe', point: [8.9217, 44.4169], kind: 'train'},
  'santa-margherita-ligure': {name: 'Santa Margherita Ligure–Portofino', point: [9.2167, 44.3365], kind: 'train'},
  rapallo: {name: 'Stazione di Rapallo', point: [9.2313, 44.3514], kind: 'train'},
  chiavari: {name: 'Stazione di Chiavari', point: [9.3227, 44.3153], kind: 'train'},
  'la-spezia': {name: 'La Spezia Centrale', point: [9.8137, 44.1116], kind: 'train'},
};

function localGuide(id: string, port: Port): LocalHarbour {
  const [name, lon, lat] = port.sight;
  const [marina, , website] = port.marina;
  const landmarks: LocalHarbour['landmarks'] = [{name, point: [lon,lat], kind:'sight'}];
  if (railStops[id]) landmarks.push(railStops[id]);
  const sources: LocalHarbour['sources'] = [[marina, website], ...(port.references ?? [])];
  if (website !== regionPorts) sources.push(['La mia Liguria · Porti turistici', regionPorts]);
  return {
    name: port.name,
    title: t(`${port.name[0]} на яхте: причалы и прогулки`, `${port.name[1]} на яхті: причали й прогулянки`, `${port.name[2]} by yacht: berthing and things to see`),
    lead: t(`${marina}, встреча экипажа и прогулка к ${name}.`, `${marina}, зустріч екіпажу й прогулянка до ${name}.`, `${marina}, crew connections and a visit to ${name}.`),
    point: port.point,
    cover: port.cover,
    marinas: [id],
    landmarks,
    notes: [
      [t('Заход и стоянка','Захід і стоянка','Arrival and berthing'),port.arrival],
      [t('Куда пойти от причала','Куди піти від причалу','What to see from the quay'),port.ashore],
    ],
    passages: [[t('Как добраться до яхты','Як дістатися до яхти','Getting to the boat'),port.access]],
    sources,
  };
}

export const liguriaHarbours = Object.fromEntries(Object.entries(locations).map(([id, port]) => [id, localGuide(id, port)]));
export const liguriaMarinaContacts: Record<string, MarinaContact> = Object.fromEntries(Object.entries(locations).map(([id, port]) => {
  const [name, address, website, phone, channel] = port.marina;
  return [id, { name, address, website, phones: phone ? [{number: phone}] : [], radio: channel ? [{channel}] : [] }];
}));

export const liguriaGuide = {
  country: t('Италия · Лигурийское море','Італія · Лігурійське море','Italy · Ligurian Sea'),
  title: t('Лигурия на яхте: от Вентимильи до Ла-Специи','Лігурія на яхті: від Вентімільї до Ла-Спеції','Sailing Liguria: Ventimiglia to La Spezia'),
  lead: t('Марины западной Лигурии, Генуя, Портофино и залив Ла-Специи. Где менять экипаж, какие гавани сравнить и как попасть в Чинкве-Терре с берега.','Марини західної Лігурії, Генуя, Портофіно й затока Ла-Спеції. Де змінювати екіпаж, які гавані порівняти і як дістатися Чинкве-Терре суходолом.','Marinas of western Liguria, Genoa, Portofino and the Gulf of La Spezia. Compare berths, crew connections and a shore visit to the Cinque Terre.'),
  cover: 'liguria-portofino',
  shorePhoto: 'liguria-sestri-levante',
  places: ['ventimiglia', 'loano', 'genoa', 'santa-margherita-ligure', 'lavagna', 'la-spezia'].map(id => ({
    id, name: locations[id].name, note: locations[id].arrival, point: locations[id].point,
  })),
  plans: [
    [t('Запад от границы до Савоны','Захід від кордону до Савони','The west coast from the border to Savona'),
      t('Начните с Вентимильи либо Сан-Ремо. Для короткой недели выбирайте две-три стоянки между Империей и Савоной, сверяя условия у мысов. Поезд позволяет сменить часть экипажа по пути.','Почніть із Вентімільї або Санремо. Для короткого тижня виберіть дві-три стоянки між Імперією й Савоною, звіряючи умови біля мисів. Потяг дає змогу змінити частину екіпажу дорогою.','Start from Ventimiglia or Sanremo. For a short week, choose two or three stops between Imperia and Savona and check conditions off the headlands. Rail makes a mid-trip crew change easier.')],
    [t('Восток от Генуи до Ла-Специи','Схід від Генуї до Ла-Спеції','The east coast from Genoa to La Spezia'),
      t('Сравните Санта-Маргериту, Рапалло и Лаванью для ночёвки. Портофино и Чинкве-Терре удобно совместить с посещением с берега. На заключительную ночь оставьте место в заливе Ла-Специи.','Порівняйте Санта-Маргериту, Рапалло й Лаванью для ночівлі. Портофіно й Чинкве-Терре зручно поєднати з відвідинами суходолом. На останню ніч залиште місце в затоці Ла-Спеції.','Compare Santa Margherita, Rapallo and Lavagna for an overnight berth. Visit Portofino and the Cinque Terre by land where useful. Keep the final night within the Gulf of La Spezia.')],
  ],
  season: [
    [t('Весна и осень','Весна й осінь','Spring and autumn'), t('Меньше спрос на места, но короче дни и могут меняться рейсы катеров. Проверяйте волну перед выбором следующей гавани.','Менший попит на місця, але коротші дні й можуть змінюватися рейси катерів. Перевіряйте хвилю перед вибором гавані.','Berths are generally less busy, while days are shorter and ferry schedules can change. Check swell before choosing your next harbour.')],
    [t('Лето','Літо','Summer'), t('На выходные и праздники бронируйте марины заранее. Для популярных бухт отдельно сверяйте ограничения и доступность высадки.','На вихідні й свята бронюйте марини завчасно. Для популярних бухт окремо звіряйте обмеження й доступність висадки.','Reserve marinas ahead at weekends and holidays. Check restrictions and landing options separately in popular bays.')],
  ],
  forecast,
  charter: [[t('Где встречаться с оператором','Де зустрічатися з оператором','Where to meet your operator'),
    t('У Генуи и Ла-Специи по нескольку марин. До оплаты получите точный адрес, понтон, время выдачи и письменное подтверждение района плавания, особенно если идёте во Францию.','У Генуї та Ла-Спеції по кілька марин. До оплати отримайте точну адресу, понтон, час видачі й письмове підтвердження району плавання, особливо якщо йдете до Франції.','Genoa and La Spezia both have several marinas. Before paying, confirm the address, pontoon, handover time and authorised cruising area, especially if sailing into France.')]],
  shore: [[t('Чинкве-Терре на поезде','Чинкве-Терре потягом','The Cinque Terre by train'),
    t('Из Ла-Специи есть региональные поезда к деревням. Выберите две остановки на день и оставьте время на обратную дорогу. Так не придётся искать место у каждой деревни.','З Ла-Спеції є регіональні потяги до сіл. Оберіть дві зупинки на день і залиште час на повернення без пошуку стоянки біля кожного села.','Regional trains link La Spezia with the villages. Pick two stops for a day trip and leave time for the return so you can keep the boat in one berth.')]],
  sources: [['La mia Liguria · Porti turistici', regionPorts], ['Area Marina Protetta Portofino', portofinoPark], ['Trenitalia · Cinque Terre',rail], ['Parco Nazionale delle Cinque Terre',cinqueTerre], forecast],
} satisfies WorldGuide;
