import type { LocalHarbour } from './local-harbours';

const cannes = 'https://www.igymarinas.com/marinas/igy-vieux-port-de-cannes/';
const canto = 'https://www.cannes.com/en/boating-beaches/ports-of-cannes/port-canto.html/';
const vauban = 'https://portvauban.yachts/access-navigation/';

export const rivieraHarbours = {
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
} satisfies Record<string, LocalHarbour>;
