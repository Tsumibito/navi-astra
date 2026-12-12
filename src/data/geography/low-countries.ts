import type { WaterLevelSource } from './local-harbours';
import type { LocalHarbour } from './local-harbours';
import type { WorldGuide } from './world-sailing';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];
type Link = [string, string];

export const lakeForecast: Link = ['KNMI · Marifoonbericht', 'https://www.knmi.nl/nederland-nu/maritiem/marifoon'];
export const lakeLevels = ['Rijkswaterstaat · Waterbericht', 'https://www.rijkswaterstaat.nl/water/waterbericht', [
  'Уровень Эйсселмера регулируется и может меняться под действием ветра. Перед подходом к мелководной гавани или шлюзу сверьте текущий уровень и местные извещения.',
  'Рівень Ейсселмера регулюється і може змінюватися під дією вітру. Перед підходом до мілководної гавані чи шлюзу звірте поточний рівень і місцеві сповіщення.',
  'The IJsselmeer is a managed lake and wind can change local water levels. Check current levels and notices before approaching a shallow harbour or lock.',
]] satisfies WaterLevelSource;
export const belgianForecast: Link = ['Kustweerbericht · Vlaamse kust', 'https://www.kustweerbericht.be/'];
export const belgianTides: Link = ['Vlaamse Hydrografie · Getijgegevens', 'https://www.agentschapmdk.be/nl/publicaties?category=nautische-publicaties#getijgegevens'];
const iselmar: Link = ['Iselmar · Passanten', 'https://www.iselmar.nl/passanten'];
const charter: Link = ['Yachtcharter Lemmer · Iselmar base', 'https://yachtcharterlemmer.com/base-at-iselmar-marina/'];
const frieseHoek: Link = ['Friese Hoek · Visitor berths', 'https://www.friesehoek.nl/en/berth-friese-hoek/'];
const canal: Link = ['Rijkswaterstaat · Prinses Margrietkanaal', 'https://www.rijkswaterstaat.nl/water/vaarwegenoverzicht/prinses-margrietkanaal'];
const pumpingStation: Link = ['Ir. D.F. Woudagemaal', 'https://www.woudagemaal.nl/gemaal-lemmer'];
const buyshaven: Link = ['Buyshaven · Visitor berths', 'https://www.buyshaven.nl/transients'];
const naviduct: Link = ['Varen doe je Samen · Enkhuizen', 'https://www.varendoejesamen.nl/knooppunten/knooppunt-5-10-enkhuizen'];
const museum: Link = ['Visit Enkhuizen · Zuiderzeemuseum', 'https://visitenkhuizen.nl/locatie/zuiderzeemuseum/'];
const kycn: Link = ['KYCN · Bezoekers', 'https://www.kycn.be/nl/bezoekers'];
const westsails: Link = ['WestSails · Royal Yacht Club Nieuwpoort', 'https://westsails.be/en/about-us/'];
const westCoast: Link = ['West Coast Sailing · Charter bases', 'https://altairyachtcharter.be/en/westcoastsailing/homeport'];
const westhoek: Link = ['Westhoek Marina · Rental location', 'https://www.jacht-huren.be/locatie/'];
const westfront: Link = ['Nieuwpoort · Westfront', 'https://www.nieuwpoort.be/westfrontnieuwpoort'];
const rbsc: Link = ['RBSC · Jachthaven Zeebrugge', 'https://www.rbsc.be/nl/Marinazbg'];
const portControl: Link = ['RBSC · Port Control and harbour plan', 'https://www.rbsc.be/nl/approachzeebrugge'];
const bruges: Link = ['Visit Bruges', 'https://www.visitbruges.be/en'];
const ostend: Link = ['RNSYC · Visitor berths', 'https://www.rnsyc.be/visitors/'];
const mercator: Link = ['Mercator Marina · Lock hours', 'https://www.mercatormarina.be/en/opening-hours'];
const blankenberge: Link = ['VVW Blankenberge · Visitors', 'https://www.vvwblankenberge.be/nl/visitors'];

export const ijsselmeerPorts = {
  lemmer: {
    name: t('Леммер', 'Леммер', 'Lemmer'),
    title: t('Леммер на яхте: чартер в Iselmar и выход на Эйсселмер', 'Леммер на яхті: чартер в Iselmar і вихід на Ейсселмер', 'Lemmer by yacht: Iselmar charter base and the IJsselmeer'),
    lead: t('Где принять лодку, какую марину выбрать для гостевой стоянки и как устроен выход из каналов Фрисландии на Эйсселмер.', 'Де прийняти човен, яку марину обрати для гостьової стоянки та як вийти з каналів Фрисландії на Ейсселмер.', 'Where to collect your boat, which marina to use as a visitor and how the Frisian waterways connect to the IJsselmeer.'),
    point: [5.6863, 52.8509],
    cover: 'ijsselmeer-lemmer-lock',
    marinas: ['lemmer', 'friese-hoek'],
    landmarks: [{name: 'Friese Hoek', point: [5.7066, 52.8371], marinaId: 'friese-hoek'}, {name: 'Lemstersluis', point: [5.7095, 52.8427]}, {name: 'Ir. D.F. Woudagemaal', point: [5.6775, 52.8460]}],
    notes: [
      [t('Где получить яхту и где встать на ночь', 'Де отримати яхту й стати на ніч', 'Yacht handover and overnight berths'), t('Yachtcharter Lemmer выдаёт лодки в Iselmar на Plattedijk 16. В реквизитах оператора есть другой адрес — Grutto 12B. Запросите номер понтона у базы. Для ночёвки со стороны озера можно спросить гостевое место во Friese Hoek: марина расположена перед входом в городской канал.', 'Yachtcharter Lemmer видає човни в Iselmar на Plattedijk 16. У реквізитах оператора є інша адреса — Grutto 12B. Запитайте в бази номер понтона. Для ночівлі з боку озера можна запитати гостьове місце у Friese Hoek перед входом до міського каналу.', 'Yachtcharter Lemmer hands over boats at Iselmar, Plattedijk 16. Grutto 12B is the address in the operator’s company details. Ask the base for your pontoon. For a lake-side overnight stop, enquire at Friese Hoek before the entrance to the town canal.')],
      [t('Старый шлюз и паровая насосная станция', 'Старий шлюз і парова насосна станція', 'The old lock and steam pumping station'), t('В центре пройдите вдоль канала к Lemstersluis и посмотрите, как яхты проходят через старый шлюз. Запланируйте отдельно Woudagemaal: у действующей паровой насосной станции есть экскурсии, а дни работы оборудования публикуются отдельно.', 'У центрі пройдіть уздовж каналу до Lemstersluis і подивіться, як яхти проходять старий шлюз. Окремо заплануйте Woudagemaal: на чинній паровій насосній станції є екскурсії, а дні роботи обладнання публікують окремо.', 'Walk along the town canal to Lemstersluis and watch boats pass through the old lock. Allow a separate visit for Woudagemaal, a working steam pumping station with guided visits and separately announced steaming days.')],
    ],
    passages: [[t('Два выхода к озеру', 'Два виходи до озера', 'Two routes to the lake'), t('Путь через центр проходит через Lemstersluis. На западном обходе расположен Prinses Margrietsluis, которым также пользуются грузовые суда. Проверьте часы работы и извещения для выбранного шлюза до выхода из марины.', 'Шлях через центр проходить через Lemstersluis. На західному обході розташований Prinses Margrietsluis, яким також користуються вантажні судна. До виходу з марини звірте години роботи та сповіщення для обраного шлюзу.', 'The town route uses Lemstersluis. The western route uses Prinses Margrietsluis, also used by commercial vessels. Check current operating hours and notices for the lock you plan to use before leaving the marina.')]],
    sources: [iselmar, charter, frieseHoek, canal, pumpingStation],
  },
  enkhuizen: {
    name: t('Энкхёйзен', 'Енкгейзен', 'Enkhuizen'),
    title: t('Энкхёйзен на яхте: марина Buyshaven и шлюз в Маркермер', 'Енкгейзен на яхті: марина Buyshaven і шлюз у Маркермер', 'Enkhuizen by yacht: Buyshaven marina and the lock to Markermeer'),
    lead: t('Гостевой понтон Buyshaven, прогулка к музею Зёйдерзе и переход через дамбу между двумя озёрами.', 'Гостьовий понтон Buyshaven, прогулянка до музею Зейдерзе й перехід через дамбу між двома озерами.', 'The visitor pontoon at Buyshaven, a walk to the Zuiderzee Museum and the lock between the two lakes.'),
    point: [5.284917, 52.697806],
    cover: 'ijsselmeer-enkhuizen-harbour',
    landmarks: [{name: 'Drommedaris', point: [5.2925, 52.7001]}, {name: 'Zuiderzeemuseum', point: [5.2998, 52.7049]}, {name: 'Naviduct Krabbersgat', point: [5.291, 52.6886]}],
    notes: [
      [t('Как запросить место в Buyshaven', 'Як запросити місце в Buyshaven', 'Checking in at Buyshaven'), t('По инструкции марины сначала подойдите к гостевому понтону S и свяжитесь с офисом по VHF 31 или телефону. Назовите длину, ширину и осадку. Железнодорожный вокзал рядом: здесь удобно поменять часть экипажа.', 'За інструкцією марини спочатку підійдіть до гостьового понтона S і зв’яжіться з офісом на VHF 31 або телефоном. Назвіть довжину, ширину й осадку. Залізнична станція поруч, тут зручно змінити частину екіпажу.', 'The marina directs visitors to pontoon S first. Call on VHF 31 or by phone and give your length, beam and draught. The railway station is close enough for a crew change.')],
      [t('Городские ворота и музей Зёйдерзе', 'Міська брама й музей Зейдерзе', 'Town gate and Zuiderzee Museum'), t('От вокзала идите через гавань к башне Drommedaris и дальше вдоль старых улиц к Zuiderzeemuseum. Если хочется увидеть музейную деревню, сверьте сезонный график открытой части. Для обеда у гавани можно попробовать местную копчёную рыбу.', 'Від станції йдіть через гавань до вежі Drommedaris і далі старими вулицями до Zuiderzeemuseum. Якщо хочете побачити музейне село, звірте сезонний графік просто неба. На обід біля гавані можна скуштувати місцеву копчену рибу.', 'Walk from the station via the harbour and Drommedaris tower to the Zuiderzee Museum. Check seasonal opening for its outdoor village. For lunch by the harbour, look for locally smoked fish.')],
    ],
    passages: [[t('Дальше на Маркермер', 'Далі на Маркермер', 'Continuing to Markermeer'), t('Для продолжения к Хорну проверьте работу Naviduct Krabbersgat. Это отдельное шлюзование, поэтому оставьте запас времени, если в тот же день нужно вернуться на Эйсселмер.', 'Для продовження до Горна перевірте роботу Naviduct Krabbersgat. Це окреме шлюзування, тож залиште запас часу, якщо того самого дня потрібно повернутися на Ейсселмер.', 'Check Naviduct Krabbersgat before continuing towards Hoorn. Budget for another lock passage if you need to return to the IJsselmeer that day.')]],
    sources: [buyshaven, naviduct, museum],
  },
} satisfies Record<string, LocalHarbour>;

export const belgianPorts = {
  nieuwpoort: {
    name: t('Ньивпорт', 'Ньївпорт', 'Nieuwpoort'),
    title: t('Ньивпорт на яхте: гостевой причал KYCN и чартер на каналах', 'Ньївпорт на яхті: гостьовий причал KYCN і чартер на каналах', 'Nieuwpoort by yacht: KYCN visitor pontoon and canal hire'),
    lead: t('Куда обращаться за гостевым местом с моря, где выдают парусные яхты и лодки для каналов и что посмотреть в старом городе.', 'Куди звертатися по гостьове місце з моря, де видають вітрильні яхти й човни для каналів і що подивитися в старому місті.', 'Where to call for a berth when arriving from sea, where sailing yachts and canal boats are handed over and what to see in the old town.'),
    point: [2.740389, 51.142389],
    cover: 'belgium-nieuwpoort-marina',
    marinas: ['nieuwpoort', 'vlaamse-yachthaven', 'westhoek-marina'],
    landmarks: [{name: 'Vlaamse Yachthaven', point: [2.7461, 51.1415], marinaId: 'vlaamse-yachthaven'}, {name: 'Westhoek Marina', point: [2.7722, 51.1384], marinaId: 'westhoek-marina'}, {name: 'Westfront Nieuwpoort', point: [2.7556, 51.1354]}, {name: 'Nieuwpoort-Bad', point: [2.7179, 51.1518]}],
    notes: [
      [t('Гостевой понтон и выдача лодок', 'Гостьовий понтон і видача човнів', 'Visitor pontoon and boat handover'), t('Ищите гостевой понтон V у KYCN, на нём же расположен топливный причал. О наличии места и порядке заправки спросите на VHF 31. Парусные яхты WestSails базируются в KYCN. У West Coast Sailing другая точка выдачи: понтон A в Vlaamse Yachthaven на Watersportlaan. Для аренды моторной лодки на каналах Westhoek Marina указывает адрес выдачи Brugsevaart 48. У морских и канальных лодок разная разрешённая акватория.', 'Шукайте гостьовий понтон V у KYCN, там само є паливний причал. Про наявність місць і заправлення запитайте на VHF 31. Вітрильні яхти WestSails базуються в KYCN. У West Coast Sailing інша точка видачі: понтон A у Vlaamse Yachthaven на Watersportlaan. Для оренди моторного човна на каналах Westhoek Marina вказує адресу видачі Brugsevaart 48. Морські й канальні човни мають різні дозволені акваторії.', 'Look for visitor pontoon V at KYCN, where the fuel dock is also located. Ask about space and refuelling on VHF 31. WestSails bases its sailing yachts at KYCN. West Coast Sailing uses pontoon A at Vlaamse Yachthaven on Watersportlaan. Westhoek Marina lists Brugsevaart 48 as its canal motorboat pickup address. Check the permitted cruising area on the hire agreement.')],
      [t('От гавани к Westfront', 'Від гавані до Westfront', 'From the harbour to Westfront'), t('На речной стороне города стоит памятник Альберту I и музей Westfront у шлюзового комплекса Ganzenpoot. За прогулкой по дюнам и пляжем отправляйтесь в Nieuwpoort-Bad. У воды поищите крокеты с серыми североморскими креветками.', 'На річковому боці міста є пам’ятник Альберту I й музей Westfront біля шлюзового комплексу Ganzenpoot. За прогулянкою дюнами й пляжем вирушайте до Nieuwpoort-Bad. Біля води пошукайте крокети із сірими північноморськими креветками.', 'Visit the King Albert I memorial and Westfront museum by the Ganzenpoot lock complex on the inland side. For the dunes and beach, head to Nieuwpoort-Bad. Look for grey North Sea shrimp croquettes by the waterfront.')],
    ],
    passages: [[t('Переход до Остенде', 'Перехід до Остенде', 'Passage to Ostend'), t('Перед выходом сверьте прогноз у берега и направление приливного течения на переходе. В Остенде выберите марину до подхода: гостевой причал RNSYC и Mercator с проходом через шлюз требуют разного планирования.', 'Перед виходом звірте прибережний прогноз і напрямок припливної течії на переході. В Остенде оберіть марину до підходу: гостьовий причал RNSYC і Mercator із проходом через шлюз потребують різного планування.', 'Check the coastal forecast and tidal stream before departure. Choose your Ostend marina before arriving: the RNSYC visitor option and a berth beyond the lock at Mercator call for different planning.')]],
    sources: [kycn, westsails, westCoast, westhoek, westfront, ostend, mercator],
  },
  zeebrugge: {
    name: t('Зебрюгге', 'Зебрюгге', 'Zeebrugge'),
    title: t('Зебрюгге на яхте: вход в порт и гостевой причал RBSC', 'Зебрюгге на яхті: вхід до порту й гостьовий причал RBSC', 'Zeebrugge by yacht: harbour entry and the RBSC visitor pontoon'),
    lead: t('Как связаться с портом и маринами, где принять яхту в Tijdok и куда пройти от причала за свежей рыбой.', 'Як зв’язатися з портом і маринами, де прийняти яхту в Tijdok і куди піти від причалу по свіжу рибу.', 'How to call Port Control and the marinas, where to collect a yacht in Tijdok and where to find fresh fish ashore.'),
    point: [3.2009, 51.3334],
    cover: 'belgium-zeebrugge-marina',
    marinas: ['zeebrugge', 'tijdok'],
    landmarks: [{name: 'BZYC · Tijdokhaven', point: [3.2013, 51.3314], marinaId: 'tijdok'}, {name: 'Rederskaai', point: [3.1996, 51.3318]}],
    notes: [
      [t('С кем связываться на подходе', 'З ким зв’язуватися на підході', 'Who to call on approach'), t('Заход к RBSC проходит через коммерческий порт. До входа свяжитесь с Port Control на VHF 71 и следуйте указаниям по движению. За место в самой марине отвечает отдельный офис RBSC на VHF 31. Сверьте схему захода у клуба. West Coast Sailing выдаёт яхты в соседнем Tijdok, у BZYC. Оператор указывает понтоны C–D, а клуб принимает вызовы на VHF 12.', 'Захід до RBSC проходить через комерційний порт. До входу зв’яжіться з Port Control на VHF 71 і виконуйте вказівки щодо руху. За місце в самій марині відповідає окремий офіс RBSC на VHF 31. Звірте схему заходу в клубі. West Coast Sailing видає яхти в сусідньому Tijdok, у BZYC. Оператор вказує понтони C–D, а клуб приймає виклики на VHF 12.', 'Access to RBSC is through the commercial port. Call Port Control on VHF 71 before entry and follow its traffic instructions. The separate RBSC marina office handles berths on VHF 31. Check the club’s approach diagram. West Coast Sailing uses the adjacent Tijdok basin at BZYC, where the operator lists pontoons C–D and the marina listens on VHF 12.')],
      [t('Рыбный квартал и поездка в Брюгге', 'Рибний квартал і поїздка до Брюгге', 'The fishing quarter and a trip to Bruges'), t('Начните с Rederskaai и старого рыбного квартала. Это место для обеда с рыбой или креветками. Брюгге стоит выделить полдня отдельно: сверьте обратный транспорт, если возвращаетесь к яхте вечером.', 'Почніть із Rederskaai й старого рибного кварталу. Тут можна пообідати рибою чи креветками. На Брюгге варто виділити пів дня окремо й перевірити зворотний транспорт, якщо повертаєтесь до яхти ввечері.', 'Start on Rederskaai in the old fishing quarter for a fish or shrimp lunch. Give Bruges a separate half day and check your return transport if coming back to the boat in the evening.')],
    ],
    passages: [[t('Берегом на запад или дальше в Зеландию', 'Узбережжям на захід або далі в Зеландію', 'West along the coast or onwards to Zeeland'), t('На запад сравните Бланкенберге и Остенде по условиям входа. На восток в сторону Зеландии заранее спланируйте движение в районе устья Западной Шельды с её судоходством и приливным течением.', 'На захід порівняйте Бланкенберге й Остенде за умовами входу. На схід у бік Зеландії завчасно сплануйте рух у районі гирла Західної Шельди з її судноплавством і припливною течією.', 'Westbound, compare the entry conditions at Blankenberge and Ostend. If heading east towards Zeeland, plan for commercial traffic and tidal streams around the Western Scheldt approaches.')]],
    sources: [rbsc, portControl, westCoast, bruges, blankenberge],
  },
} satisfies Record<string, LocalHarbour>;

const portStops = (ports: Record<string, LocalHarbour>) =>
  Object.entries(ports).map(([id, port]) => ({ id, name: port.name, note: port.lead, point: port.point }));

export const ijsselmeerGuide: WorldGuide = {
  country: t('Нидерланды', 'Нідерланди', 'Netherlands'),
  title: t('Эйсселмер под парусом: Леммер и Энкхёйзен', 'Ейсселмер під вітрилами: Леммер та Енкгейзен', 'Sailing the IJsselmeer: Lemmer and Enkhuizen'),
  lead: t('Два берега, чартерная база во Фрисландии и гостевая марина у старого Энкхёйзена. Как выбрать погоду для перехода и где работают шлюзы.', 'Два береги, чартерна база у Фрисландії та гостьова марина біля старого Енкгейзена. Як обрати погоду для переходу й де працюють шлюзи.', 'Two shores, a Frisian charter base and a visitor marina by historic Enkhuizen. Plan your lake crossing around wind and lock operations.'),
  cover: 'ijsselmeer-enkhuizen-harbour',
  shorePhoto: 'ijsselmeer-lemmer-lock',
  places: portStops(ijsselmeerPorts),
  forecast: lakeForecast,
  waterLevel: lakeLevels,
  plans: [
    [t('Из Леммера в Энкхёйзен', 'З Леммера до Енкгейзена', 'Lemmer to Enkhuizen'), t('Оставьте день на переход через озеро. При старте в Iselmar прибавьте время на выход из внутренних вод. Если прогноз обещает сильный встречный ветер, отложите пересечение и проведите день на каналах Фрисландии, согласованных с базой.', 'Залиште день на перехід через озеро. При старті з Iselmar додайте час на вихід із внутрішніх вод. Якщо прогноз обіцяє сильний зустрічний вітер, відкладіть перетин і проведіть день на каналах Фрисландії, узгоджених із базою.', 'Allow a day for the lake crossing, including lock time if you start at Iselmar. If strong headwinds are forecast, postpone the crossing and spend a day on the Frisian waterways permitted by your charter base.')],
    [t('Продлить маршрут до Хорна', 'Продовжити маршрут до Горна', 'Extend the route to Hoorn'), t('Из Энкхёйзена в Хорн идут через Naviduct Krabbersgat на Маркермер. Уточните режим шлюза и оставьте отдельный день на возвращение к базе. В короткий уик-энд удобнее ограничиться Эйсселмером.', 'З Енкгейзена до Горна йдуть через Naviduct Krabbersgat на Маркермер. Уточніть режим шлюзу й залиште окремий день на повернення до бази. На короткі вихідні зручніше обмежитися Ейсселмером.', 'From Enkhuizen, pass through Naviduct Krabbersgat onto Markermeer for Hoorn. Check lock operations and leave a separate return day. For a short weekend, stay on the IJsselmeer.')],
  ],
  season: [
    [t('Лето', 'Літо', 'Summer'), t('На выходных заранее уточняйте гостевое место. На открытом мелководном озере при устойчивом ветре может быстро подняться короткая волна.', 'На вихідних завчасно уточнюйте гостьове місце. На відкритому мілководному озері за сталого вітру може швидко піднятися коротка хвиля.', 'Check visitor space for weekends. A sustained wind can quickly build a steep chop on the shallow, open lake.')],
    [t('Весна и осень', 'Весна й осінь', 'Spring and autumn'), t('Уточняйте график шлюзов и офисов марин, особенно в начале и конце сезона. По прогнозу KNMI отдельно проверьте район IJsselmeer и, если идёте через дамбу, район Marken.', 'Уточнюйте графік шлюзів та офісів марин, особливо на початку й наприкінці сезону. У прогнозі KNMI окремо перевірте район IJsselmeer і, якщо йдете через дамбу, район Marken.', 'Confirm lock and marina office hours, particularly at either end of the season. Check the KNMI outlook for IJsselmeer and also for Marken if crossing the dam.')],
  ],
  charter: [[t('Приёмка в Леммере', 'Приймання в Леммері', 'Picking up in Lemmer'), t('У Yachtcharter Lemmer есть лодки с выдачей в Iselmar. Попросите указать допустимую акваторию и пределы по ветру. Для маршрута через каналы запишите осадку и высоту мачты и проверьте подвижные мосты.', 'Yachtcharter Lemmer видає човни в Iselmar. Попросіть вказати дозволену акваторію й обмеження за вітром. Для маршруту каналами запишіть осадку й висоту щогли та перевірте розвідні мости.', 'Yachtcharter Lemmer hands over boats at Iselmar. Ask which waters you may use and what wind limits apply. For canal routes, note the boat’s draught and air draught and check opening bridges.')]],
  shore: [[t('Два города бывшего Зёйдерзе', 'Два міста колишнього Зейдерзе', 'Two towns of the former Zuiderzee'), t('В Леммере посмотрите шлюз у старой гавани и паровую станцию Woudagemaal. В Энкхёйзене оставьте несколько часов на Zuiderzeemuseum и прогулку у Drommedaris.', 'У Леммері подивіться шлюз біля старої гавані й парову станцію Woudagemaal. В Енкгейзені залиште кілька годин на Zuiderzeemuseum і прогулянку біля Drommedaris.', 'Visit Lemmer’s old harbour lock and Woudagemaal steam pumping station. In Enkhuizen, allow a few hours for the Zuiderzee Museum and Drommedaris tower.')]],
  sources: [charter, buyshaven, canal, naviduct, pumpingStation, museum],
};

export const belgianCoastGuide: WorldGuide = {
  country: t('Бельгия · Северное море', 'Бельгія · Північне море', 'Belgium · North Sea'),
  title: t('Бельгийский берег под парусом: от Ньивпорта до Зебрюгге', 'Бельгійський берег під вітрилами: від Ньївпорта до Зебрюгге', 'Sailing the Belgian coast: Nieuwpoort to Zeebrugge'),
  lead: t('Где искать гостевой причал, как сравнить четыре гавани и где проверить приливные течения перед переходом вдоль берега.', 'Де шукати гостьовий причал, як порівняти чотири гавані й де перевірити припливні течії перед переходом уздовж берега.', 'Where to berth as a visitor, how four harbours compare and where to check tides before a coastal passage.'),
  cover: 'belgium-nieuwpoort-marina',
  shorePhoto: 'belgium-zeebrugge-marina',
  places: [
    ...portStops(belgianPorts).slice(0, 1),
    { id: 'ostend', name: t('Остенде', 'Остенде', 'Ostend'), point: [2.922, 51.234], url: ostend[1], note: t('RNSYC принимает гостей у порта. Если хотите в центральную Mercator Marina, отдельно проверьте расписание её шлюза.', 'RNSYC приймає гостей біля порту. Якщо хочете до центральної Mercator Marina, окремо перевірте графік її шлюзу.', 'RNSYC takes visitors by the harbour. For central Mercator Marina, check its lock schedule separately.') },
    { id: 'blankenberge', name: t('Бланкенберге', 'Бланкенберге', 'Blankenberge'), point: [3.119, 51.311], url: blankenberge[1], note: t('Гостевая стоянка рядом с пляжем и городом. Перед подходом уточните доступную глубину и условия входа у марины.', 'Гостьова стоянка поруч із пляжем і містом. Перед підходом уточніть доступну глибину й умови входу в марині.', 'Visitor berths near the beach and town. Check available depth and entry conditions with the marina before approaching.') },
    ...portStops(belgianPorts).slice(1),
  ],
  forecast: belgianForecast,
  plans: [
    [t('На запад: Ньивпорт и Остенде', 'На захід: Ньївпорт і Остенде', 'West: Nieuwpoort and Ostend'), t('В Ньивпорте запросите место у KYCN. В Остенде выберите гавань до выхода: RNSYC удобен для короткой остановки, а для Mercator нужно попасть в рабочее окно шлюза. Сверьте течение на переходе и прогноз у обоих входов.', 'У Ньївпорті запитайте місце в KYCN. В Остенде оберіть гавань до виходу: RNSYC зручний для короткої зупинки, а до Mercator треба встигнути на робоче вікно шлюзу. Звірте течію на переході й прогноз біля обох входів.', 'Ask KYCN for a berth in Nieuwpoort. In Ostend, choose before departure: RNSYC works for a short stop and Mercator needs a lock window. Check the tidal stream and the forecast at both entrances.')],
    [t('На восток: Бланкенберге и Зебрюгге', 'На схід: Бланкенберге й Зебрюгге', 'East: Blankenberge and Zeebrugge'), t('Бланкенберге удобен для пляжа. Перед заходом уточните глубину у входа. В Зебрюгге согласуйте движение через коммерческий порт на VHF 71 и отдельно запросите причал у RBSC.', 'Бланкенберге зручний для пляжу. Перед заходом уточніть глибину біля входу. У Зебрюгге узгодьте рух через комерційний порт на VHF 71 та окремо запитайте причал у RBSC.', 'Use Blankenberge for the beach and confirm the depth at the entrance. In Zeebrugge, coordinate commercial-port entry on VHF 71 and arrange a berth separately with RBSC.')],
  ],
  season: [
    [t('Лето', 'Літо', 'Summer'), t('На выходных запросите причал заранее. Время выходов выбирайте по ветру, видимости и направлению приливного течения.', 'На вихідних завчасно запитайте причал. Час виходу обирайте за вітром, видимістю й напрямком припливної течії.', 'Ask for a berth ahead of busy weekends. Time departures around wind, visibility and the direction of the tidal stream.')],
    [t('Весна и осень', 'Весна й осінь', 'Spring and autumn'), t('Короткий световой день сокращает запас на подход. При ветре против течения отдельно оцените волнение у входов и оставьте запасной вариант на берегу.', 'Короткий світловий день зменшує запас часу на підхід. За вітру проти течії окремо оцініть хвилювання біля входів і залиште запасний варіант на березі.', 'Shorter daylight reduces the margin on approach. With wind against tide, pay particular attention to sea state at the entrances and keep an alternative in reach.')],
  ],
  charter: [[t('Где принять парусную яхту', 'Де прийняти вітрильну яхту', 'Where to pick up a sailing yacht'), t('WestSails базируется в KYCN в Ньивпорте. West Coast Sailing указывает две базы: Vlaamse Yachthaven в Ньивпорте и BZYC в Зебрюгге. Сверьте у оператора базу, понтон и требования к шкиперу. Для отдельной поездки по каналам Westhoek Marina выдаёт моторные лодки у Brugsevaart.', 'WestSails базується в KYCN у Ньївпорті. West Coast Sailing вказує дві бази: Vlaamse Yachthaven у Ньївпорті та BZYC у Зебрюгге. Звірте в оператора базу, понтон і вимоги до шкіпера. Для окремої подорожі каналами Westhoek Marina видає моторні човни біля Brugsevaart.', 'WestSails is based at KYCN in Nieuwpoort. West Coast Sailing lists two bases: Vlaamse Yachthaven in Nieuwpoort and BZYC in Zeebrugge. Confirm your base, pontoon and skipper requirements with the operator. For a separate canal trip, Westhoek Marina hands over motorboats at Brugsevaart.')]],
  shore: [[t('Дюны, рыбные гавани и Брюгге', 'Дюни, рибні гавані й Брюгге', 'Dunes, fishing harbours and Bruges'), t('Для прогулки по пляжу выберите Ньивпорт-Бад или Бланкенберге. У причалов Зебрюгге попробуйте североморскую рыбу. Если есть полдня на суше, съездите в Брюгге.', 'Для прогулянки пляжем оберіть Ньївпорт-Бад або Бланкенберге. Біля причалів Зебрюгге скуштуйте північноморську рибу. Якщо маєте пів дня на суші, з’їздіть до Брюгге.', 'Choose Nieuwpoort-Bad or Blankenberge for a beach walk. Try North Sea fish near the Zeebrugge quays. With half a day ashore, visit Bruges.')]],
  sources: [kycn, westsails, westCoast, westhoek, ostend, mercator, blankenberge, rbsc, portControl],
};
