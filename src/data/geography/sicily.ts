import { buildHarbours, buildMarinaContacts, t } from './italian-port-format';
import type { MarinaPlanning } from './marina-planning';
import { egadiRules, sicilyPorts, stromboliRules } from './sicily-ports';
import type { WorldGuide } from './world-sailing';

export const sicilyHarbours = buildHarbours(sicilyPorts);
export const sicilyMarinaContacts = buildMarinaContacts(sicilyPorts);

export const sicilyMarinaProfiles: Record<string, MarinaPlanning> = Object.fromEntries(
  Object.entries(sicilyPorts).map(([id, port]) => [id, {
    ...port.planning,
    access: port.arrival,
    evidence: { checkedAt: '2026-12-10', sources: [port.marina[2], ...port.references.map(([, url]) => url)] },
  }]),
);

const forecast = ['Aeronautica Militare · METEOMAR','https://www.meteoam.it/it/meteomar'] satisfies WorldGuide['forecast'];
const keyStops = ['palermo-villa-igiea','trapani','marsala','favignana','portorosa','lipari-pignataro','riposto','siracusa','marina-di-ragusa'] as const;

export const sicilyGuide = {
  country: t('Италия · Сицилия','Італія · Сицилія','Italy · Sicily'),
  title: t('Сицилия на яхте: марины, Эгадские и Липарские острова','Сицилія на яхті: марини, Егадські й Ліпарські острови','Sailing Sicily: marinas, the Egadi and the Aeolian Islands'),
  lead: t('Выберите базу под свой маршрут. Палермо, Трапани и Марсала удобны для запада, Портороза и Капо-д’Орландо — для Липарских островов, Рипосто и Сиракуза — для восточного берега.', 'Оберіть базу під свій маршрут. Палермо, Трапані й Марсала зручні для заходу, Портороза й Капо-д’Орландо — для Ліпарських островів, Ріпосто та Сиракуза — для східного узбережжя.', 'Choose a base for your route. Palermo, Trapani and Marsala serve the west, Portorosa and Capo d’Orlando the Aeolian Islands, and Riposto and Siracusa the east coast.'),
  cover: 'sicily-favignana',
  shorePhoto: 'sicily-siracusa',
  places: keyStops.map(id => ({ id, name: sicilyPorts[id].name, note: sicilyPorts[id].lead, point: sicilyPorts[id].point })),
  plans: [
    [t('Палермо и Эгадские острова','Палермо й Егадські острови','Palermo and the Egadi Islands'),
      t('Для недели вокруг Эгадских островов посмотрите, есть ли подходящая лодка в Марсале или Трапани. Если берёте её в Палермо, оставьте время на обратный переход вдоль северо-западного берега. Перед выходом проверьте границы заповедника, правила якорной стоянки и варианты гостевых мест на Фавиньяне.',
        'Для тижня біля Егадських островів перевірте, чи є відповідна яхта в Марсалі або Трапані. Якщо берете її в Палермо, залиште час на зворотний перехід уздовж північно-західного узбережжя. Перед виходом уточніть межі заповідника, правила якірної стоянки й гостьові місця на Фавіньяні.',
        'For a week in the Egadi Islands, check boat availability in Marsala or Trapani. If starting in Palermo, save time for the return along the northwest coast. Check reserve boundaries, anchoring rules and Favignana visitor berths before sailing.')],
    [t('Липарские острова из Фурнари','Ліпарські острови з Фурнарі','The Aeolian Islands from Furnari'),
      t('Из Порторозы или Капо-д’Орландо выберите первую подтверждённую стоянку на Липари, Салине или Вулькано. Для поездки на Стромболи рассмотрите пассажирский рейс со стоянки на другом острове. На возвращение к базе оставьте день с подходящим прогнозом.',
        'З Порторози чи Капо-д’Орландо оберіть першу підтверджену стоянку на Ліпарі, Саліні або Вулькано. Для поїздки на Стромболі розгляньте пасажирський рейс зі стоянки на іншому острові. На повернення до бази залиште день зі сприятливим прогнозом.',
        'From Portorosa or Capo d’Orlando, secure a first berth on Lipari, Salina or Vulcano. For Stromboli, consider a passenger boat from another island. Leave a suitable weather window for returning to base.')],
    [t('Восточный и южный берег','Східне й південне узбережжя','East and south coasts'),
      t('Для Этны и Ортиджии подойдут Рипосто, Катания и Сиракуза. Южнее разберите по отдельности переход к Марцамеми, обход мыса Пассеро и выход в сторону Рагузы и Ликаты. При короткой неделе можно сосредоточиться на восточном берегу.',
        'Для Етни й Ортиджії підійдуть Ріпосто, Катанія та Сиракуза. Південніше окремо сплануйте перехід до Марцамемі, обхід мису Пассеро й вихід у бік Рагузи й Лікати. На короткий тиждень можна обрати східне узбережжя.',
        'Riposto, Catania and Siracusa suit an Etna and Ortigia itinerary. Farther south, plan Marzamemi, the rounding of Capo Passero and the legs towards Ragusa and Licata separately. On a shorter trip, stay on the east coast.')],
  ],
  season: [
    [t('Лето','Літо','Summer'), t('Заранее запрашивайте островные причалы и подтверждайте условия возврата до выхода. Для переезда экипажа держите под рукой пассажирское расписание.', 'Завчасно запитуйте острівні причали й підтверджуйте умови повернення до виходу. Для переїзду екіпажу тримайте під рукою пасажирський розклад.', 'Request island berths early and confirm return arrangements before sailing. Keep the passenger ferry timetable handy for crew changes.')],
    [t('Весна и осень','Весна й осінь','Spring and autumn'), t('Сверяйте работу сезонных понтонов и тендеров. После смены ветра смотрите на остаточную волну у входов и открытых островных остановок.', 'Звіряйте роботу сезонних понтонів і тендерів. Після зміни вітру враховуйте залишкову хвилю біля входів і відкритих острівних зупинок.', 'Check whether seasonal pontoons and tenders are operating. After a wind shift, consider residual swell at harbour entrances and exposed island stops.')],
  ],
  charter: [[t('Где принять и вернуть яхту','Де прийняти й повернути яхту','Yacht handover and return'),
    t('Сверьте название марины с договором. Даже в одном городе офисы и гостевые понтоны могут быть в разных бассейнах. Получите адрес встречи и срок возврата, затем подберите аэропорт и первый переход.', 'Звірте назву марини з договором. Навіть в одному місті офіси й гостьові понтони можуть бути в різних басейнах. Отримайте адресу зустрічі й час повернення, тоді оберіть аеропорт і перший перехід.', 'Check the marina name against the charter agreement. Offices and visitor pontoons in one town can be in separate basins. Get the meeting address and handback time before choosing flights and the first passage.')]],
  shore: [[t('Что посмотреть с причала','Що подивитися з причалу','What to see from the berth'),
    t('Для короткой остановки подойдут рынок Ортиджии, цитадель Липари и фабрика Флорио на Фавиньяне. Тиндари, Этну и Долину храмов удобнее планировать как отдельные поездки.', 'Для короткої зупинки підійдуть ринок Ортиджії, цитадель Ліпарі й фабрика Флоріо на Фавіньяні. Тіндарі, Етну й Долину храмів зручніше планувати як окремі поїздки.', 'For a short stop, try Ortigia market, Lipari’s citadel or the Florio works on Favignana. Make separate trips to Tindari, Etna and the Valley of the Temples.')]],
  forecast,
  sources: [forecast,['AMP Isole Egadi',egadiRules],['Protezione Civile · Stromboli',stromboliRules]],
} satisfies WorldGuide;
