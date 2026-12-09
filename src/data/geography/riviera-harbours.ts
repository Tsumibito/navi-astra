import { provenceHarbours } from './provence-harbours';
import type { LocalHarbour } from './local-harbours';

const cannes = 'https://www.igymarinas.com/marinas/igy-vieux-port-de-cannes/';
const canto = 'https://www.cannes.com/en/boating-beaches/ports-of-cannes/port-canto.html/';
const vauban = 'https://portvauban.yachts/access-navigation/';

export const rivieraHarbours: Record<string, LocalHarbour> = {
  ...provenceHarbours,
  cannes: {
    name: ['Канны', 'Канни', 'Cannes'],
    title: ['Канны на яхте: Старый порт, Port Canto и Леринские острова', 'Канни на яхті: Старий порт, Port Canto й Леринські острови', 'Cannes by yacht: Vieux-Port, Port Canto and the Lérins Islands'],
    lead: ['Где остановиться в Каннах, как дойти до рынка Форвиль и Ле-Сюке и что проверить перед выходом к Леринским островам.', 'Де зупинитися в Каннах, як дійти до ринку Форвіль і Ле-Сюке та що перевірити перед виходом до Леринських островів.', 'Choose a Cannes berth, walk to Forville market and Le Suquet, and plan a visit to the Lérins Islands.'],
    point: [7.0143, 43.5483],
    cover: 'riviera-cannes-port',
    shorePhoto: 'riviera-cannes-lerins',
    marinas: ['cannes', 'port-canto'],
    landmarks: [
      { name: 'Port Pierre Canto', point: [7.0325, 43.5403], marinaId: 'port-canto' },
      { name: 'Marché Forville', kind: 'sight', point: [7.0119, 43.5519] },
      { name: 'Le Suquet', kind: 'sight', point: [7.0101, 43.5507] },
      { name: 'Fort Royal · Sainte-Marguerite', kind: 'sight', point: [7.0454, 43.5246] },
    ],
    notes: [
      [['Старый порт или Port Canto', 'Старий порт чи Port Canto', 'Old Port or Port Canto'], [
        'Vieux-Port удобен, если собираетесь пешком в Ле-Сюке, на рынок или на катер к островам. Port Canto расположен на восточном конце Круазет и подходит, если вы встречаетесь со своим оператором в этой части города. Порты принимают заявки отдельно. Перед выходом уточните гостевое место, осадку, точку регистрации и доступ к топливу. На даты крупных выставок согласуйте место и береговой доступ заранее.',
        'Vieux-Port зручний для прогулянки до Ле-Сюке, ринку чи катера на острови. Port Canto розташований на східному кінці Круазет і підходить для зустрічі з оператором у цій частині міста. Порти приймають заявки окремо. Перед виходом уточніть гостьове місце, осадку, точку реєстрації й доступ до пального. На дати великих виставок погодьте стоянку та доступ із берега завчасно.',
        'Vieux-Port is convenient for Le Suquet, the market and island ferries. Port Canto is at the eastern end of La Croisette, useful if your operator is based there. Book with the specific harbour. Confirm visitor space, draught, check-in point and access to fuel ahead, especially around major exhibitions.',
      ]],
      [['Форвиль, Ле-Сюке и Круазет', 'Форвіль, Ле-Сюке й Круазет', 'Forville, Le Suquet and La Croisette'], [
        'От Старого порта начните с рынка Форвиль, где можно купить рыбу и овощи на лодку, затем поднимитесь в Ле-Сюке за видом на бухту. Рынок обновляют по этапам, поэтому проверьте, где сейчас стоят торговцы. Для прогулки без подъёма оставайтесь у воды и идите по Круазет в сторону Port Canto.',
        'Від Старого порту почніть із ринку Форвіль, де можна купити рибу й овочі на борт, а далі підніміться до Ле-Сюке за краєвидом на бухту. Ринок оновлюють поетапно, тож перевірте, де зараз торгують. Для прогулянки без підйому ідіть уздовж води Круазет у бік Port Canto.',
        'Start at Forville market for fish and produce, then climb Le Suquet for a view across the bay. The market is being refurbished in phases, so check the current stall locations. For a level walk, follow the waterfront along La Croisette towards Port Canto.',
      ]],
    ],
    passages: [
      [['Леринские острова и запасной вариант', 'Леринські острови й запасний варіант', 'Lérins Islands and a fallback'], [
        'На Сент-Маргерит можно посмотреть Форт-Руаяль, на Сент-Онора выделите время для монастыря. Для стоянки разберите ограничения и расположение сезонных буёв в Анс-Сент-Анн, проверьте открытость выбранной точки ветру и зыби и обходите заросли посидонии. Если тихой стоянки или высадки нет, оставьте яхту в порту и отправьтесь паромом от Vieux-Port.',
        'На Сент-Маргеріт можна оглянути Форт-Руаяль, на Сент-Онора виділіть час на монастир. Для стоянки перевірте обмеження, розташування сезонних буїв в Анс-Сент-Анн, вітер і хвилювання та оминайте зарості посидонії. Якщо стоянка або висадка незручні, залиште яхту в порту й сідайте на пором від Vieux-Port.',
        'Visit Fort Royal on Sainte-Marguerite or allow time for the monastery on Saint-Honorat. Before stopping, check the rules and seasonal moorings at Anse Sainte-Anne, the wind and swell exposure, and the seagrass limits. If berthing or landing is unsuitable, leave the boat in port and take the ferry from Vieux-Port.',
      ]],
      [['Где встречать экипаж', 'Де зустріти екіпаж', 'Where to meet the crew'], [
        'Из аэропорта Ниццы можно ехать поездом TER или автобусом 81. От вокзала Канн к Старому порту удобно идти через центр, а до Port Canto с сумками проще проверить городской автобус или такси. Для приёмки яхты заранее возьмите геометку офиса или понтона.',
        'З аеропорту Ніцци можна їхати потягом TER або автобусом 81. Від вокзалу Канн до Старого порту зручно йти через центр, а до Port Canto з сумками краще перевірити міський автобус або таксі. Для приймання яхти завчасно отримайте геопозначку офісу чи понтона.',
        'From Nice Airport take TER or coach 81. Walk through town from Cannes station to Vieux-Port, or check a local bus or taxi for Port Canto with bags. For handover, get the operator’s office or pontoon pin ahead.',
      ]],
    ],
    sources: [['IGY Vieux-Port', cannes], ['Ville de Cannes · Port Canto', canto], ['Ville de Cannes · Marché Forville', 'https://www.cannes.com/fr/mairie/annuaire-pratique/equipements-municipaux/marche-provencal-forville.html'], ['Ville de Cannes · Îles de Lérins', 'https://cannes.com/fr/index/les-iles-de-lerins.html'], ['Ville de Cannes · Règles en mer', 'https://www.cannes.com/fr/cadre-de-vie/plages-mer-nautisme/securite-et-urgence-en-mer.html']],
  },
  antibes: {
    name: ['Антиб', 'Антіб', 'Antibes'],
    title: ['Антиб на яхте: Port Vauban, Старый город и мыс Антиб', 'Антіб на яхті: Port Vauban, Старе місто й мис Антіб', 'Antibes by yacht: Port Vauban, the Old Town and Cap d’Antibes'],
    lead: ['Заход в Port Vauban, путь от вокзала к причалу, рынок и музей Пикассо рядом со стоянкой.', 'Захід до Port Vauban, шлях від вокзалу до причалу, ринок і музей Пікассо поряд зі стоянкою.', 'Arriving at Port Vauban, getting from the station to your berth, and visiting the market and Picasso Museum ashore.'],
    point: [7.1263, 43.5862],
    cover: 'riviera-antibes-vauban',
    shorePhoto: 'riviera-antibes-grimaldi',
    landmarks: [
      { name: 'Gare d’Antibes', kind: 'train', point: [7.1198, 43.5858] },
      { name: 'Marché provençal', kind: 'sight', point: [7.1261, 43.5808] },
      { name: 'Musée Picasso', kind: 'sight', point: [7.1281, 43.5806] },
      { name: 'Fort Carré', kind: 'sight', point: [7.1298, 43.5912] },
    ],
    notes: [
      [['Гостевая стоянка в Port Vauban', 'Гостьова стоянка в Port Vauban', 'Visitor berths at Port Vauban'], [
        'Порт примыкает к Старому городу, но путь от причала до выхода зависит от бассейна. При запросе места передайте капитании длину, ширину и осадку яхты. На подходе используйте VHF 09, дождитесь назначения места и уточните, где удобно заправиться или принять пассажиров. Для команды с багажом отправьте геометку входа, а не только адрес Avenue de Verdun.',
        'Порт прилягає до Старого міста, але шлях від причалу до виходу залежить від басейну. Запитуючи місце, передайте капітанії довжину, ширину й осадку яхти. На підході використовуйте VHF 09, дочекайтеся призначення місця та уточніть заправку чи посадку пасажирів. Для команди з багажем надішліть геопозначку входу, а не лише адресу Avenue de Verdun.',
        'Vauban adjoins the Old Town, but the walk out of the marina depends on your basin. Give the harbour office your length, beam and draught. Call on VHF 09 on approach and confirm your berth, fuel or passenger pickup point. Send the crew an entrance pin as well as the Avenue de Verdun address.',
      ]],
      [['Рынок, Пикассо и крепостные стены', 'Ринок, Пікассо й фортечні мури', 'Market, Picasso and the ramparts'], [
        'Для короткой остановки сходите на провансальский рынок у Cours Masséna и попробуйте socca. Музей Пикассо находится рядом, в замке Гримальди. На более длинную прогулку оставьте набережную под крепостными стенами или Форт-Карре с противоположной стороны портовой акватории. Мыс Антиб удобнее планировать как отдельную прогулку.',
        'Для короткої зупинки сходіть на провансальський ринок біля Cours Masséna й скуштуйте socca. Музей Пікассо поруч, у замку Грімальді. Для довшої прогулянки залиште набережну під фортечними мурами або Форт-Карре з протилежного боку гавані. Мис Антіб краще планувати як окрему прогулянку.',
        'For a short stop, visit the Provençal market at Cours Masséna and try socca. The Picasso Museum is nearby in Château Grimaldi. For a longer walk, follow the ramparts or head around the harbour to Fort Carré. Treat Cap d’Antibes as a separate outing.',
      ]],
    ],
    passages: [
      [['Переход к Каннам', 'Перехід до Канн', 'Passage towards Cannes'], [
        'Для перехода на запад сравните прогноз вдоль мыса Антиб и условия уже в Каннском заливе. Если гостевое место в Каннах не подтверждено, уточните альтернативу до отхода. Леринские острова удобно рассматривать отдельно, с учётом правил стоянки, высадки и ветра на обратном пути.',
        'Для переходу на захід порівняйте прогноз уздовж мису Антіб та умови в Каннській затоці. Якщо гостьове місце в Каннах не підтверджено, уточніть альтернативу до відходу. Леринські острови плануйте окремо, зважаючи на правила стоянки, висадки й вітер на зворотному шляху.',
        'For a westbound passage, compare the forecast around Cap d’Antibes with conditions in Cannes Bay. Arrange a fallback before leaving if your Cannes berth is unconfirmed. Treat the Lérins as a separate stop, with its own access, landing and return-weather checks.',
      ]],
      [['Поезд, автобус и приёмка яхты', 'Потяг, автобус і приймання яхти', 'Train, coach and yacht handover'], [
        'Из аэропорта Ниццы проверьте TER от Nice Saint-Augustin или автобус 82. Gare d’Antibes удобно использовать как ориентир встречи на берегу. Если оператор написал Juan-les-Pins или другой порт, уточните адрес прежде, чем ехать в Port Vauban.',
        'З аеропорту Ніцци перевірте TER від Nice Saint-Augustin або автобус 82. Gare d’Antibes зручно використати як орієнтир зустрічі на березі. Якщо оператор написав Juan-les-Pins або інший порт, уточніть адресу до поїздки в Port Vauban.',
        'From Nice Airport check TER from Nice Saint-Augustin or coach 82. Gare d’Antibes is a useful shoreside meeting point. If the operator says Juan-les-Pins or another port, verify the address before going to Port Vauban.',
      ]],
    ],
    sources: [['Port Vauban · Accès', vauban], ['Office de tourisme · Antibes', 'https://www.antibesjuanlespins.com/decouvrir/visiter-antibes-en/visiter-antibes-juan-les-pins-en-1-jour'], ['Nice Aéroport · Transport', 'https://www.nice.aeroport.fr/en/directions/public-transport']],
  },
  nice: {
    name: ['Ницца', 'Ніцца', 'Nice'],
    title: ['Ницца на яхте: Port Lympia, Старый город и смена экипажа', 'Ніцца на яхті: Port Lympia, Старе місто й зміна екіпажу', 'Nice by yacht: Port Lympia, Old Nice and crew changes'],
    lead: ['Где запросить гостевое место в Port Lympia, как добраться от аэропорта до причала и что посмотреть в пешей доступности от яхты.', 'Де запитати гостьове місце в Port Lympia, як дістатися від аеропорту до причалу й що подивитися пішки від яхти.', 'Request a berth in Port Lympia, find your quay from the airport and explore Old Nice on foot.'],
    point: [7.2863, 43.6969],
    cover: 'riviera-nice-port',
    landmarks: [
      { name: 'Tram · Port Lympia', kind: 'train', point: [7.2846, 43.6990] },
      { name: 'Cours Saleya', kind: 'sight', point: [7.2765, 43.6956] },
      { name: 'Colline du Château', kind: 'sight', point: [7.2795, 43.6951] },
      { name: 'Place Garibaldi', kind: 'sight', point: [7.2795, 43.7012] },
    ],
    notes: [
      [['Гостевой заход в Port Lympia', 'Гостьовий захід до Port Lympia', 'Visitor berthing in Port Lympia'], [
        'Запросите место у Service Plaisance, сообщите габариты яхты и время прихода. При подходе используйте VHF 09, уточните бассейн, причал и операции с топливом. В общей акватории ходят коммерческие суда и паромы, поэтому заранее сверяйте порядок захода и назначение по радио. При смене экипажа отправьте точный адрес набережной: остановка трамвая и причал могут оказаться по разные стороны бассейна.',
        'Запитайте місце у Service Plaisance, повідомте габарити яхти й час прибуття. На підході використовуйте VHF 09, уточніть басейн, причал і заправку. У спільній акваторії ходять торговельні судна й пороми, тому звірте порядок заходу та вказівки по радіо. Для зміни екіпажу надішліть точну адресу набережної: трамвайна зупинка й причал можуть бути по різні боки басейну.',
        'Ask Service Plaisance for a berth and give the boat dimensions and ETA. Use VHF 09 on approach and confirm basin, berth and fuel arrangements. Ferries and commercial craft share the harbour, so check the arrival procedure and follow radio instructions. Give joining crew the quay address, since the tram stop may be on the other side of the basin.',
      ]],
      [['Рынок, Старый город и Замковый холм', 'Ринок, Старе місто й Замковий пагорб', 'Market, Old Nice and Castle Hill'], [
        'На короткой остановке пройдите через площадь Гарибальди к Старому городу и Cours Saleya. На рынке можно взять свежие продукты, а на обед попробовать socca или pan bagnat. Если есть больше времени, поднимитесь на Замковый холм. Оттуда видно и Старый город, и гавань. С тяжёлыми закупками оставьте подъём на другой день.',
        'На короткій зупинці пройдіть через площу Гарібальді до Старого міста й Cours Saleya. На ринку можна купити свіжі продукти, а на обід скуштувати socca або pan bagnat. Якщо є більше часу, підніміться на Замковий пагорб. Звідти видно Старе місто й гавань. З важкими покупками відкладіть підйом.',
        'For a short stop, walk via Place Garibaldi into Old Nice and Cours Saleya. Pick up produce at the market and try socca or pan bagnat. With more time, climb Castle Hill for views of both the Old Town and the harbour. Save the climb for a different outing if carrying heavy provisions.',
      ]],
    ],
    passages: [
      [['Вильфранш и прогулка вдоль берега', 'Вільфранш і прогулянка узбережжям', 'Villefranche and a coastal walk'], [
        'Для следующей стоянки сравните возможность захода в Ла-Дарс и условия в бухте Вильфранша. При неудобной погоде можно оставить яхту в Ницце и пройти часть пути по береговой тропе от Port Lympia. Сверьте доступность тропы и спланируйте обратный путь по суше.',
        'Для наступної стоянки порівняйте можливість заходу до Ла-Дарс та умови в бухті Вільфранша. За незручної погоди залиште яхту в Ніцці й пройдіть частину шляху береговою стежкою від Port Lympia. Перевірте доступність стежки й заплануйте повернення суходолом.',
        'For the next stop, compare berth access at La Darse with conditions in Villefranche Bay. If the weather makes a sail unattractive, leave the boat in Nice and walk part of the coast from Port Lympia. Check path access and plan the return by land.',
      ]],
      [['Как собрать экипаж у яхты', 'Як зібрати екіпаж біля яхти', 'Getting the crew to the boat'], [
        'Из терминалов аэропорта трамвай 2 идёт до Port Lympia. От Nice-Ville сначала сверяйте маршрут до гавани. Для прибывающих с багажом лучше указать номер понтона, береговой вход и контакт того, кто встретит у ворот.',
        'Від терміналів аеропорту трамвай 2 іде до Port Lympia. Від Nice-Ville спочатку звірте шлях до гавані. Для тих, хто прибуває з багажем, укажіть номер понтона, береговий вхід і контакт людини, яка зустріне біля воріт.',
        'Tram 2 connects the airport terminals with Port Lympia. From Nice-Ville, check the onward trip to the harbour. Send crew carrying bags the pontoon number, shoreside entrance and the contact for meeting them at the gate.',
      ]],
    ],
    sources: [['Métropole · Port de Nice', 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-nice/'], ['Port de Nice · Règlement maritime', 'https://leportdenice.com/reglementation-maritime/'], ['Office de tourisme · Cours Saleya', 'https://www.explorenicecotedazur.com/culture/cours-saleya/']],
  },
  villefranche: {
    name: ['Вильфранш-сюр-Мер', 'Вільфранш-сюр-Мер', 'Villefranche-sur-Mer'],
    title: ['Вильфранш-сюр-Мер на яхте: Ла-Дарс, рейд и Старый город', 'Вільфранш-сюр-Мер на яхті: Ла-Дарс, рейд і Старе місто', 'Villefranche-sur-Mer by yacht: La Darse, the bay and the Old Town'],
    lead: ['Как выбрать стоянку в Ла-Дарс или на рейде, где согласовать высадку и куда идти от причала.', 'Як обрати стоянку в Ла-Дарс або на рейді, де погодити висадку й куди йти від причалу.', 'Choose between La Darse and a stop in the bay, check where to land and explore the Old Town ashore.'],
    point: [7.3084, 43.6981],
    cover: 'riviera-villefranche-darse',
    shorePhoto: 'riviera-villefranche',
    marinas: ['villefranche', 'villefranche-sante'],
    landmarks: [
      { name: 'Port de la Santé', marinaId: 'villefranche-sante', point: [7.3122, 43.7031] },
      { name: 'Citadelle Saint-Elme', kind: 'sight', point: [7.3126, 43.7016] },
      { name: 'Chapelle Saint-Pierre', kind: 'sight', point: [7.3129, 43.7034] },
      { name: 'Gare de Villefranche-sur-Mer', kind: 'train', point: [7.3162, 43.7072] },
    ],
    notes: [
      [['Ла-Дарс, порт Сантé или рейд', 'Ла-Дарс, порт Санте чи рейд', 'La Darse, Port de la Santé or the bay'], [
        'Ла-Дарс находится на западной стороне бухты. Для ночёвки запросите гостевое место заранее и уточните, где принимает капитания. Port de la Santé обслуживает отдельную акваторию у старого города. Если яхта остаётся на рейде, согласуйте высадку на тузике с капитанией и проверьте действующие ограничения, движение судов, ветер и зыбь. Рейд и место высадки оценивайте отдельно.',
        'Ла-Дарс розташований на західному боці бухти. Для ночівлі завчасно запитайте гостьове місце й уточніть, де приймає капітанія. Port de la Santé обслуговує окрему акваторію біля старого міста. Якщо яхта лишається на рейді, погодьте висадку з капітанією та перевірте правила, рух суден, вітер і хвилювання. Оцініть рейд і місце висадки окремо.',
        'La Darse is on the west side of the bay. Request a visitor berth in advance and confirm where to report. Port de la Santé serves a separate waterfront by the Old Town. If the yacht stays in the bay, agree tender landing with the harbour office and check restrictions, traffic, wind and swell. Assess the anchoring and landing conditions separately.',
      ]],
      [['Цитадель, набережная и часовня Кокто', 'Цитадель, набережна й каплиця Кокто', 'Citadel, waterfront and Cocteau chapel'], [
        'Из Ла-Дарс пройдите вдоль берега к цитадели Сен-Эльм, затем к набережной старого города. Рядом с портом Сантé находится часовня Сен-Пьер с росписями Жана Кокто. За кофе или обедом можно остаться у воды, а на более длинную прогулку оставить старые улицы вокруг Rue Obscure.',
        'З Ла-Дарс пройдіть уздовж берега до цитаделі Сен-Ельм, далі до набережної старого міста. Поруч із портом Санте є каплиця Сен-П’єр із розписами Жана Кокто. За кавою чи обідом можна лишитися біля води, а для довшої прогулянки залишити старі вулиці навколо Rue Obscure.',
        'Follow the waterfront from La Darse to the Saint-Elme citadel and the Old Town. By Port de la Santé stands the Chapelle Saint-Pierre with Jean Cocteau’s murals. Stay on the waterfront for coffee or lunch, or allow time to explore the lanes around Rue Obscure.',
      ]],
    ],
    passages: [
      [['Приход с моря и запасной вариант', 'Прихід із моря й запасний варіант', 'Arriving by sea and a fallback'], [
        'При переходе из Ниццы проверьте ветер у мыса и волнение на входе в бухту. Если планировали высадку с рейда, уточните, где и на каких условиях принимают тузик. При неудобной зыби можно договориться о гостевом месте или добраться до Вильфранша из Ниццы по суше.',
        'На переході з Ніцци перевірте вітер біля мису й хвилювання на вході до бухти. Якщо планували висадку з рейду, уточніть, де й на яких умовах приймають човен. За незручної хвилі можна погодити гостьове місце або дістатися Вільфранша з Ніцци суходолом.',
        'On the way from Nice, check the wind off the headland and swell at the bay entrance. If landing from anchor, verify where the tender can come ashore and under what conditions. In awkward swell, arrange a berth or visit Villefranche from Nice by land.',
      ]],
      [['Где выйти из поезда', 'Де вийти з потяга', 'Getting there by train'], [
        'Из аэропорта Ниццы проверьте TER от Nice Saint-Augustin до Villefranche-sur-Mer. От вокзала к старому городу и Ла-Дарс идут в разные части набережной. С сумками согласуйте встречу у нужного входа или закажите машину до капитании Ла-Дарс.',
        'З аеропорту Ніцци перевірте TER від Nice Saint-Augustin до Villefranche-sur-Mer. Від вокзалу до старого міста й Ла-Дарс ідуть у різні частини набережної. З сумками домовтеся про зустріч біля потрібного входу або замовте авто до капітанії Ла-Дарс.',
        'From Nice Airport, check TER from Nice Saint-Augustin to Villefranche-sur-Mer. The Old Town and La Darse lie on different parts of the waterfront from the station. With bags, arrange a meeting at the right entrance or take a car to the La Darse harbour office.',
      ]],
    ],
    sources: [['Département · Capitainerie de la Darse', 'https://ports-villefranche.departement06.fr/capitainerie-du-port-de-la-darse'], ['Département · Règlement portuaire', 'https://ports-villefranche.departement06.fr/sites/port_villefranche/files/media/downloads/reglement-interieur-2026-vdef.pdf'], ['Office de tourisme · Villefranche', 'https://www.explorenicecotedazur.com/explorer/villes-villages/littoral/villefranche-sur-mer/']],
  },
  'saint-jean-cap-ferrat': {
    name: ['Сен-Жан-Кап-Ферра', 'Сен-Жан-Кап-Ферра', 'Saint-Jean-Cap-Ferrat'],
    title: ['Сен-Жан-Кап-Ферра на яхте: марина, Палома и тропы полуострова', 'Сен-Жан-Кап-Ферра на яхті: марина, Палома й стежки півострова', 'Saint-Jean-Cap-Ferrat by yacht: marina, Paloma and the peninsula trails'],
    lead: ['Гостевой заход в марину, прогулки от причала к Паломе и Больё, пересадка с поезда и возвращение к яхте.', 'Гостьовий захід до марини, прогулянки від причалу до Паломи й Больє, пересадка з потяга й повернення до яхти.', 'Plan a visitor berth, walks from the marina to Paloma or Beaulieu, and a rail-to-berth crew transfer.'],
    point: [7.3355, 43.6901],
    cover: 'riviera-cap-ferrat-port',
    landmarks: [
      { name: 'Plage Cros deï Pin', kind: 'sight', point: [7.3327, 43.6917] },
      { name: 'Paloma · Anse de la Scaletta', kind: 'sight', point: [7.3430, 43.6867] },
      { name: 'Chapelle Saint-Hospice', kind: 'sight', point: [7.3476, 43.6874] },
      { name: 'Villa Ephrussi de Rothschild', kind: 'sight', point: [7.3288, 43.6966] },
    ],
    notes: [
      [['Гостевое место и услуги марины', 'Гостьове місце й послуги марини', 'Visitor berths and marina services'], [
        'Запросите место у капитании до отхода, сообщите длину, ширину, осадку и время прибытия. При подходе порт указывает VHF 09. Уточните назначенный бассейн, доступ к топливу и береговой вход. В порту есть санитарные помещения и сервис приёма стоков, а рядом с причалами можно купить продукты. Проверьте часы конкретной услуги перед заходом.',
        'Запитайте місце в капітанії до відходу, повідомте довжину, ширину, осадку й час прибуття. На підході порт указує VHF 09. Уточніть басейн, доступ до пального й береговий вхід. У порту є санітарні приміщення та приймання стоків, а біля причалів можна купити продукти. Перевірте години потрібної послуги перед заходом.',
        'Request a visitor berth before leaving and give length, beam, draught and ETA. The port lists VHF 09 for arrivals. Confirm basin, fuel and shoreside access. The marina has washrooms and pump-out, and you can buy provisions near the quays. Check the hours of the service you need.',
      ]],
      [['Палома, Сент-Оспис и короткий маршрут в Больё', 'Палома, Сент-Оспіс і короткий маршрут до Больє', 'Paloma, Saint-Hospice and a short walk to Beaulieu'], [
        'Для прогулки от причала выберите тропу к Паломе и часовне Сент-Оспис. На другой стороне деревни начинается променад Мориса Рувье к Больё-сюр-Мер. Турофис указывает 1,3 км от деревни в одну сторону. Перед длинной прогулкой по открытому берегу проверьте доступность троп, их могут закрывать из-за волнения или ветра.',
        'Для прогулянки від причалу оберіть стежку до Паломи й каплиці Сент-Оспіс. На іншому боці селища починається променад Моріса Рув’є до Больє-сюр-Мер. Турофіс указує 1,3 км від селища в один бік. Перед довгою прогулянкою відкритим берегом перевірте доступність стежок, їх можуть закривати через хвилювання чи вітер.',
        'Walk from the quay to Paloma or the Saint-Hospice chapel. On the other side of the village, Promenade Maurice Rouvier leads to Beaulieu-sur-Mer. The tourist office gives 1.3 km one way from the village. Check path access before a longer coast walk, since swell or wind can close exposed paths.',
      ]],
    ],
    passages: [
      [['Стоянки по разные стороны мыса', 'Стоянки по різні боки мису', 'Stops on either side of the cape'], [
        'Перед переходом сравните условия в бухте Вильфранша и на восточном берегу полуострова. Если гостевое место в Сен-Жане не подтверждено, запросите альтернативу до выхода. Для купания или высадки отдельно проверьте волну, правила якорной стоянки и зоны посидонии.',
        'Перед переходом порівняйте умови в бухті Вільфранша й на східному березі півострова. Якщо місце в Сен-Жані не підтверджено, запитайте альтернативу до виходу. Для купання чи висадки окремо перевірте хвилю, правила якірної стоянки й зони посидонії.',
        'Compare conditions in Villefranche Bay and on the east side of the peninsula before going. If a Saint-Jean berth is unconfirmed, arrange a fallback before leaving. For swimming or landing, check swell, anchoring rules and seagrass limits separately.',
      ]],
      [['С поезда до понтона', 'З потяга до понтона', 'From train to pontoon'], [
        'Из аэропорта Ниццы проложите путь через TER до Beaulieu-sur-Mer, затем проверьте автобус или такси до марины. Променад Мориса Рувье удобен для прогулки налегке, а с сумками проще встретиться у подъезда к порту.',
        'З аеропорту Ніцци прокладіть шлях через TER до Beaulieu-sur-Mer, далі перевірте автобус або таксі до марини. Променад Моріса Рув’є зручний для прогулянки без вантажу, а з сумками краще зустрітися біля під’їзду до порту.',
        'From Nice Airport, plan TER to Beaulieu-sur-Mer and check the onward bus or taxi to the marina. The coastal promenade is a pleasant walk when travelling light. With crew bags, agree to meet at the port entrance.',
      ]],
    ],
    sources: [['Métropole · Port de Saint-Jean-Cap-Ferrat', 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-saint-jean-cap-ferrat/'], ['Office de tourisme · Sentiers pédestres', 'https://www.saintjeancapferrat-tourisme.fr/a-voir-a-faire/sentiers-pedestres/']],
  },
  'beaulieu-sur-mer': {
    name: ['Больё-сюр-Мер', 'Больє-сюр-Мер', 'Beaulieu-sur-Mer'],
    title: ['Больё-сюр-Мер на яхте: две марины и вилла Керилос', 'Больє-сюр-Мер на яхті: дві марини й вілла Керілос', 'Beaulieu-sur-Mer by yacht: two marinas and Villa Kérylos'],
    lead: ['Как выбрать между Beaulieu Plaisance и портом Фурми, где встретить экипаж с поезда и куда пойти от причала.', 'Як обрати між Beaulieu Plaisance і портом Фурмі, де зустріти екіпаж із потяга й куди піти від причалу.', 'Choose between Beaulieu Plaisance and Port des Fourmis, meet crew off the train and plan a walk from the quay.'],
    point: [7.3395, 43.7079],
    cover: 'riviera-beaulieu',
    shorePhoto: 'riviera-fourmis',
    marinas: ['beaulieu-sur-mer', 'beaulieu-fourmis'],
    landmarks: [
      { name: 'Port des Fourmis', point: [7.3322, 43.7036], marinaId: 'beaulieu-fourmis' },
      { name: 'Villa Kérylos', point: [7.3345, 43.7023], kind: 'sight' },
      { name: 'Gare de Beaulieu-sur-Mer', point: [7.3317, 43.7067], kind: 'train' },
    ],
    notes: [
      [['Два порта с разными условиями', 'Два порти з різними умовами', 'Two ports with different limits'], [
        'Для крейсерской яхты начните с Beaulieu Plaisance у пляжа Petite Afrique. Согласуйте гостевое место и назовите осадку, затем запросите разрешение на вход по VHF 09. У порта Фурми отдельная капитания. Она указывает максимум 12 м длины и 1,5 м осадки. Если яхта подходит по размерам, всё равно заранее уточните, есть ли гостевое место.',
        'Для крейсерської яхти почніть із Beaulieu Plaisance біля пляжу Petite Afrique. Узгодьте гостьове місце й назвіть осадку, а тоді запросіть дозвіл на вхід через VHF 09. У порту Фурмі окрема капітанія. Вона вказує максимум 12 м довжини та 1,5 м осадки. Навіть якщо яхта підходить за розмірами, завчасно уточніть наявність гостьового місця.',
        'For a cruising yacht, start with Beaulieu Plaisance by Petite Afrique beach. Arrange a visitor berth, give your draught and call VHF 09 for permission to enter. Port des Fourmis has a separate harbour office and lists a maximum length of 12 m and draught of 1.5 m. Confirm that a visitor berth is available even if the yacht fits.',
      ]],
      [['Керилос и прогулка в Сен-Жан', 'Керілос і прогулянка до Сен-Жана', 'Villa Kérylos and the walk to Saint-Jean'], [
        'Вилла Керилос стоит у порта Фурми. Внутри можно увидеть, как в начале XX века представляли древнегреческий дом. После виллы продолжите вдоль бухты по променаду Мориса Рувье к Сен-Жан-Кап-Ферра. Если времени мало, от Beaulieu Plaisance проще сходить на соседний пляж Petite Afrique.',
        'Вілла Керілос стоїть біля порту Фурмі. Усередині можна побачити, як на початку XX століття уявляли давньогрецький дім. Після вілли пройдіть уздовж бухти променадом Моріса Рув’є до Сен-Жан-Кап-Ферра. Якщо часу мало, від Beaulieu Plaisance простіше піти на сусідній пляж Petite Afrique.',
        'Villa Kérylos, next to Port des Fourmis, shows how an early twentieth-century architect imagined a house in ancient Greece. Follow the bay along the Maurice Rouvier promenade to Saint-Jean-Cap-Ferrat. For a shorter stop from Beaulieu Plaisance, Petite Afrique beach is next door.',
      ]],
    ],
    passages: [
      [['Переход к Кап-д’Ай', 'Перехід до Кап-д’Ай', 'The leg to Cap d’Ail'], [
        'Капитания Кап-д’Ай указывает около 4 морских миль от Больё. Перед выходом уточните место в следующей марине и проверьте волну на открытом участке. Если планируете лишь прогулку по берегу, до Кап-д’Ай ходит TER.',
        'Капітанія Кап-д’Ай указує близько 4 морських миль від Больє. Перед виходом уточніть місце в наступній марині й перевірте хвилю на відкритій ділянці. Для прогулянки берегом до Кап-д’Ай можна доїхати TER.',
        'The Cap d’Ail harbour office gives about 4 nautical miles from Beaulieu. Confirm your next berth and check swell on the exposed leg before leaving. TER provides an alternative for a shore visit.',
      ]],
      [['Где встретить экипаж', 'Де зустріти екіпаж', 'Where to meet your crew'], [
        'Из аэропорта Ниццы можно ехать на TER от Nice Saint-Augustin до Beaulieu-sur-Mer. Отправьте экипажу название порта и геометку входа к понтону. От станции к двум портам идут в разных направлениях.',
        'З аеропорту Ніцци можна доїхати TER від Nice Saint-Augustin до Beaulieu-sur-Mer. Надішліть екіпажу назву порту й геопозначку входу до понтона. Від станції до двох портів ідуть у різних напрямках.',
        'From Nice Airport, take TER from Nice Saint-Augustin to Beaulieu-sur-Mer. Send the crew the harbour name and a pin for the pontoon entrance. The two ports are in different directions from the station.',
      ]],
    ],
    sources: [['Beaulieu Plaisance · Guide 2026', 'https://beaulieu.portsdazur.org/wp-content/uploads/2026/03/beaulieu-plaisance-brochure-2026.pdf'], ['Ports d’Azur · Port des Fourmis', 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-beaulieu-fourmis/'], ['Villa Kérylos', 'https://www.villakerylos.fr/'], ['Port de Cap d’Ail', 'https://www.portdecapdail.fr/nous-contacter/'], ['SNCF Connect · TER', 'https://www.sncf-connect.com/train/horaires/beaulieu-sur-mer/vintimille']],
  },
  'cap-dail': {
    name: ['Кап-д’Ай', 'Кап-д’Ай', 'Cap d’Ail'],
    title: ['Кап-д’Ай на яхте: марина у Монако и тропа к пляжу Мала', 'Кап-д’Ай на яхті: марина біля Монако й стежка до пляжу Мала', 'Cap d’Ail by yacht: the marina by Monaco and the Mala coastal path'],
    lead: ['Где запросить гостевое место во французской марине у Фонвьея, как довезти багаж и куда пройти от причала пешком.', 'Де запитати гостьове місце у французькій марині біля Фонв’єя, як довезти багаж і куди піти від причалу.', 'Request a berth in the French marina beside Fontvieille, get crew bags to the dock and walk towards Mala beach.'],
    point: [7.4164, 43.7253],
    cover: 'riviera-cap-dail',
    shorePhoto: 'riviera-cap-dail-trail',
    landmarks: [
      { name: 'Plage Marquet', point: [7.4130, 43.7250], kind: 'sight' },
      { name: 'Pointe des Douaniers', point: [7.4050, 43.7199], kind: 'sight' },
      { name: 'Gare de Cap-d’Ail', point: [7.3943, 43.7206], kind: 'train' },
    ],
    notes: [
      [['Заход рядом с Фонвьеем', 'Захід біля Фонв’єя', 'Arriving beside Fontvieille'], [
        'Port de Cap d’Ail находится на французской стороне границы и принимает заявки через собственную капитанию. Перед отходом запросите место, а на подходе свяжитесь с мариной по VHF 09. При сильном западном ветре порт предупреждает о волне и отражённом волнении в бассейне. Согласуйте с капитанией, стоит ли заходить, и заранее выберите запасную стоянку.',
        'Port de Cap d’Ail розташований із французького боку кордону й приймає заявки через власну капітанію. Перед відходом запитайте місце, а на підході зв’яжіться з мариною через VHF 09. За сильного західного вітру порт попереджає про хвилю та відбите хвилювання в басейні. Узгодьте з капітанією, чи варто заходити, і завчасно оберіть запасну стоянку.',
        'Port de Cap d’Ail is on the French side of the border and takes bookings through its own harbour office. Request a berth before departure and call VHF 09 on approach. The port warns of swell and reflected waves in the basin with strong westerlies. Check conditions with the harbour office and arrange a fallback.',
      ]],
      [['От пляжа Марке к Мала', 'Від пляжу Марке до Мала', 'From Marquet beach towards Mala'], [
        'Пляж Марке примыкает к марине. От него береговая тропа идёт на запад через мыс Дуанье к пляжу Мала. Если до возвращения на борт мало времени, развернитесь у мыса. На длинную прогулку возьмите воду и проверьте, открыт ли проход по берегу после волнения.',
        'Пляж Марке прилягає до марини. Від нього берегова стежка йде на захід через мис Дуан’є до пляжу Мала. Якщо до повернення на борт мало часу, розверніться біля мису. На довгу прогулянку візьміть воду й перевірте, чи відкритий прохід берегом після хвилювання.',
        'Marquet beach adjoins the marina. The coastal path leads west via Pointe des Douaniers towards Mala beach. Turn back at the headland if you have little time ashore. Take water for the longer walk and check whether the coastal path has reopened after heavy seas.',
      ]],
    ],
    passages: [
      [['Стоянка и встреча у нужного входа', 'Стоянка й зустріч біля потрібного входу', 'Berthing and meeting at the right gate'], [
        'Попросите капитанию указать понтон и береговой вход. На этом участке рядом несколько портов, поэтому в сообщении экипажу напишите полное название Port de Cap d’Ail. В порту есть топливная станция. Если заправка нужна перед выходом, уточните у капитании режим работы.',
        'Попросіть капітанію вказати понтон і береговий вхід. На цій ділянці поруч кілька портів, тому напишіть екіпажу повну назву Port de Cap d’Ail. У порту є паливна станція. Якщо потрібне пальне перед виходом, уточніть у капітанії години роботи.',
        'Ask the harbour office for the pontoon and shoreside gate. Several marinas are close together here, so give the crew the full name Port de Cap d’Ail. The port has a fuel station. Check its opening hours if you need to refuel before leaving.',
      ]],
      [['Из Ниццы с багажом', 'Із Ніцци з багажем', 'From Nice with bags'], [
        'TER останавливается в Кап-д’Ай, но местная станция расположена западнее марины. Если у экипажа тяжёлые сумки, сравните поезд до Monaco–Monte-Carlo с дальнейшим такси и прямую машину из аэропорта. Водителю отправьте точку входа в марину.',
        'TER зупиняється в Кап-д’Ай, але місцева станція розташована західніше від марини. Якщо в екіпажу важкі сумки, порівняйте потяг до Monaco–Monte-Carlo з подальшим таксі й пряму поїздку машиною з аеропорту. Водієві надішліть точку входу до марини.',
        'TER serves Cap-d’Ail, but the station is west of the marina. With heavy bags, compare the train to Monaco–Monte-Carlo plus a taxi with a direct ride from the airport. Send your driver a pin for the marina gate.',
      ]],
    ],
    sources: [['Port de Cap d’Ail · Capitainerie', 'https://www.portdecapdail.fr/nous-contacter/'], ['Métropole · Port de Cap d’Ail', 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-cap-dail/'], ['SNCF Connect · TER', 'https://www.sncf-connect.com/train/horaires/beaulieu-sur-mer/vintimille']],
  },
  menton: {
    name: ['Ментон', 'Ментона', 'Menton'],
    title: ['Ментон на яхте: Старый порт, Гараван и рынок', 'Ментона на яхті: Старий порт, Гараван і ринок', 'Menton by yacht: Vieux-Port, Garavan and the covered market'],
    lead: ['Как выбрать между двумя портами у границы с Италией, где купить продукты для яхты и на какой станции встретить команду.', 'Як обрати між двома портами біля кордону з Італією, де купити продукти на яхту й на якій станції зустріти команду.', 'Choose between the two marinas near the Italian border, provision ashore and pick the right railway station for your crew.'],
    point: [7.5103, 43.7754],
    cover: 'riviera-menton',
    shorePhoto: 'riviera-menton-garavan',
    marinas: ['menton', 'menton-garavan'],
    landmarks: [
      { name: 'Port de Garavan', point: [7.5178, 43.7824], marinaId: 'menton-garavan' },
      { name: 'Marché des Halles', point: [7.5057, 43.7748], kind: 'sight' },
      { name: 'Bastion · Musée Jean Cocteau', point: [7.5071, 43.7743], kind: 'sight' },
      { name: 'Gare de Menton', point: [7.4931, 43.7747], kind: 'train' },
      { name: 'Gare de Menton-Garavan', point: [7.5173, 43.7853], kind: 'train' },
    ],
    notes: [
      [['Старый порт или Гараван', 'Старий порт чи Гараван', 'Vieux-Port or Garavan'], [
        'Из Старого порта удобно идти в исторический центр, на рынок или на набережную Саблет. Гараван расположен восточнее, ближе к границе с Италией. Там есть топливный причал и судоремонтные услуги. Оба порта обслуживает один оператор, но заявку подавайте на конкретную гавань. Согласуйте бассейн, место и время прибытия. При вызове на VHF 09 назовите порт.',
        'Зі Старого порту зручно піти в історичний центр, на ринок або на набережну Саблет. Гараван розташований східніше, ближче до кордону з Італією. Там є паливний причал і ремонтні послуги. Обидва порти обслуговує один оператор, але заявку подавайте на конкретну гавань. Узгодьте басейн, місце й час прибуття. Під час виклику на VHF 09 назвіть порт.',
        'Vieux-Port is convenient for the old town, the market and the Sablettes waterfront. Garavan is farther east towards Italy and has a fuel dock and boatyard services. The same operator runs both, so reserve the harbour you want and confirm the basin, berth and ETA. Name the port when calling on VHF 09.',
      ]],
      [['Рынок, местный лимон и Бастион', 'Ринок, лимон із Ментони й Бастіон', 'The market, Menton lemons and the Bastion'], [
        'За продуктами на лодку идите в крытый рынок Marché des Halles. У продавцов стоит спросить лимон из Ментона с маркировкой IGP и попробовать местное лимонное варенье. У воды зайдите в Бастион, где выставлены работы Жана Кокто. Если осталось время, поднимитесь от Саблет к базилике Сен-Мишель за видом на гавань.',
        'По продукти на борт ідіть на критий ринок Marché des Halles. У продавців варто запитати лимон із Ментони з позначкою IGP і скуштувати місцеве лимонне варення. Біля води зайдіть у Бастіон, де виставлено роботи Жана Кокто. Якщо залишився час, підніміться від Саблет до базиліки Сен-Мішель за краєвидом на гавань.',
        'Provision at the covered Marché des Halles. Look for IGP Menton lemons and try locally made lemon jam. The Bastion on the waterfront displays work by Jean Cocteau. If you have time, climb from Les Sablettes to the Saint-Michel basilica for a harbour view.',
      ]],
    ],
    passages: [
      [['Дальше к итальянской границе', 'Далі до італійського кордону', 'Continuing towards Italy'], [
        'Если идёте дальше к Лигурии, Гараван удобен как последняя французская остановка перед переходом. Подтвердите время работы заправки. Для арендованной яхты заранее согласуйте с оператором выход в Италию и уточните документы на борту. Для короткой поездки без яхты можно проверить TER до Вентимильи.',
        'Якщо йдете далі до Лігурії, Гараван зручний як остання французька зупинка перед переходом. Підтвердьте години роботи заправки. Для орендованої яхти завчасно погодьте з оператором вихід до Італії й уточніть документи на борту. Для короткої поїздки без яхти перевірте TER до Вентімільї.',
        'If continuing towards Liguria, Garavan is a convenient last French stop. Confirm fuel-dock hours before departure. With a charter yacht, agree the Italian leg with your operator and check the documents on board. For a short land trip, check TER to Ventimiglia.',
      ]],
      [['Две железнодорожные станции', 'Дві залізничні станції', 'Two railway stations'], [
        'Для Старого порта из Ниццы выбирайте центральную станцию Menton, для Гаравана ищите поезд с остановкой Menton-Garavan. При позднем прилёте проверьте последний поезд и доступ к понтону после закрытия офиса. В сообщении команде укажите и станцию, и гавань.',
        'Для Старого порту з Ніцци обирайте центральну станцію Menton, для Гаравана шукайте потяг із зупинкою Menton-Garavan. За пізнього прильоту перевірте останній потяг і доступ до понтона після закриття офісу. У повідомленні команді вкажіть і станцію, і гавань.',
        'From Nice, use central Menton station for Vieux-Port and look for a train stopping at Menton-Garavan for the eastern marina. With a late flight, check the last train and pontoon access when the office is closed. Tell the crew both the station and the harbour.',
      ]],
    ],
    sources: [['Ports de Menton · Réservation et capitainerie', 'https://www.ports-menton.fr/'], ['Office de tourisme · Les ports', 'https://www.menton-riviera-merveilles.fr/menton-et-le-littoral/les-ports/'], ['Office de tourisme · Ville de Menton', 'https://www.menton-riviera-merveilles.fr/offres/ville-de-menton-menton-fr-3095248/'], ['SNCF Connect · TER', 'https://www.sncf-connect.com/train/horaires/beaulieu-sur-mer/vintimille']],
  },
};
