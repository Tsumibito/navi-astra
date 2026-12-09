import { elbaWeekPath, regionalPlacePath, worldSailingPath } from '~/lib/world-sailing-paths.mjs';
import { locales, type PilotLocale } from './saronic-guide';
import { tuscanyHarbours } from './tuscany';

type Copy = [string, string, string];
const t = (ru: string, ua: string, en: string): Copy => [ru, ua, en];

export const title = t('Эльба на яхте за 7 дней из Скарлино', 'Ельба на яхті за 7 днів зі Скарліно', 'Elba in 7 Days by Yacht from Scarlino');
export const description = t(
  'Круговой маршрут из Скарлино вокруг Эльбы. Переходы по дням и милям, контакты марин и запасной план по погоде.',
  'Круговий маршрут зі Скарліно навколо Ельби. Переходи за днями й милями, контакти марин і запасний план на випадок зміни погоди.',
  'A sailing loop from Scarlino around Elba with daily distances, marina contacts and a shorter plan for unsettled weather.',
);

const days = [
  { to: 'scarlino', nm: 0, note: t(
    'Примите яхту в Пунтоне. Точное место встречи, время выдачи и срок возвращения уточняйте у чартерной базы. Если заезжаете через Фоллонику, закупите продукты по дороге.',
    'Прийміть яхту в Пунтоне. Точне місце зустрічі, час видачі та строк повернення уточніть у чартерної бази. Якщо їдете через Фоллоніку, закупіть продукти дорогою.',
    'Take over the yacht at Puntone. Confirm the pontoon, handover slot and return deadline with your charter base. If travelling via Follonica, provision on the way.',
  ) },
  { to: 'porto-azzurro', nm: 18, note: t(
    'Первый переход ведёт к восточному берегу Эльбы. Запросите гостевое место в D’Alarcon заранее. Вечером пройдите от причала к площади Маттеотти.',
    'Перший перехід веде до східного берега Ельби. Завчасно запитайте гостьове місце в D’Alarcon. Увечері пройдіть від причалу до площі Маттеотті.',
    'Cross to Elba’s east coast and request a visitor berth at D’Alarcon in advance. Walk from the marina to Piazza Matteotti in the evening.',
  ) },
  { to: 'portoferraio', nm: 15, note: t(
    'Пройдите вдоль восточного и северного берега. Следите за паромами у Рио-Марины, Каво и Портоферрайо. Darsena Medicea удобна для старого города, ESAOM — отдельная марина с верфью.',
    'Пройдіть уздовж східного й північного берега. Стежте за поромами біля Ріо-Маріни, Каво й Портоферрайо. Darsena Medicea зручна для старого міста, ESAOM — окрема марина з верф’ю.',
    'Follow the east and north coasts, allowing for ferries off Rio Marina, Cavo and Portoferraio. Darsena Medicea serves the old town, while ESAOM has a separate marina and yard.',
  ) },
  { to: 'marciana-marina', nm: 8, note: t(
    'Короткий переход по северному берегу оставляет время на прогулку в Котоне. Если дальше ожидается волнение, можно остаться на северном берегу и снять западный обход с плана.',
    'Короткий перехід північним берегом залишає час на прогулянку до Котоне. Якщо далі очікується хвилювання, можна залишитися на північному березі й виключити західний обхід із плану.',
    'A short leg along the north shore leaves time to walk to Cotone. If the outlook deteriorates, consider staying on the north side and dropping the west-coast rounding.',
  ) },
  { to: 'marina-di-campo', nm: 16, note: t(
    'Обход западной оконечности — главный погодный рубеж недели. До отхода проверьте волну на открытом берегу, условия подхода к Марина-ди-Кампо и подтверждение места. Не закладывайте остановку на якоре как обязательную.',
    'Обхід західного краю — головна погодна розвилка тижня. До виходу перевірте хвилю біля відкритого берега, умови підходу до Маріна-ді-Кампо й підтвердження місця. Якірну зупинку залиште за бажанням.',
    'Rounding western Elba is the key weather decision. Before leaving, check the exposed coast and the conditions at Marina di Campo, and confirm your berth. Treat any swim stop at anchor as optional.',
  ) },
  { to: 'porto-azzurro', nm: 14, note: t(
    'Вернитесь к восточному берегу, чтобы сократить переход в день сдачи. Если потребуется уйти на материк раньше, пересчитайте переход до базы и предупредите оператора.',
    'Поверніться до східного берега, щоб скоротити перехід у день здавання. Якщо треба вийти на материк раніше, перерахуйте перехід до бази й попередьте оператора.',
    'Return to the east coast to shorten the handback day. If you need to cross to the mainland sooner, recalculate the leg and let your operator know.',
  ) },
  { to: 'scarlino', nm: 18, note: t(
    'Оставьте время на заправку и осмотр яхты. Если оператор просит быть в марине в пятницу вечером, планируйте морской переход на первую половину дня и отдельно сверяйте время высадки.',
    'Залиште час на заправлення й огляд яхти. Якщо оператор просить бути в марині в п’ятницю ввечері, плануйте морський перехід на першу половину дня й окремо звірте час висадки.',
    'Allow time to refuel and check the yacht. If your operator requires a Friday evening return, aim to make the crossing in the first half of the day and confirm the separate disembarkation time.',
  ) },
] as const;

export const sources: [string, string][] = [
  ['InfoElba · Distanze marine fra porti e approdi', 'https://www.infoelba.it/isola-d-elba/cartine-mappe/distanze-navigazione-porti-approdi-spiagge/'],
  ['Yacht Club Isole di Toscana · Cruise Relax', 'https://www.milanoyachtingweek.com/wp-content/uploads/2022/06/PDF-itinerario-5-ENG.pdf'],
  ['Marina di Scarlino · Contatti e assistenza', 'https://www.marinadiscarlino.com/it/marina/contatti-e-orari-uffici/'],
  ['Marina di Punta Ala · Contatti e distanze', 'https://www.marinadipuntala.com/contatti/'],
  ['Consorzio LaMMA · Bollettino Mare', 'https://www.lamma.toscana.it/en/info-mare-largo'],
  ['Parco Nazionale Arcipelago Toscano · Capraia', 'https://www.islepark.it/isola-di-capraia/le-regole-a-mare/'],
];

export function elbaWeek(locale: PilotLocale) {
  const language = locales.indexOf(locale);
  const harbour = (id: string) => {
    const { name, point: [lon,lat] } = tuscanyHarbours[id];
    return { title: name[language], href: regionalPlacePath(locale, 'tuscany', id), lon, lat };
  };
  const stopIds = [...new Set(days.map(day => day.to))];
  return {
    path: elbaWeekPath(locale),
    parent: worldSailingPath(locale, 'tuscany'),
    title: title[language],
    description: description[language],
    days: days.map(({ to, nm, note }, index) => ({
      day: index+1, from: index ? harbour(days[index-1].to) : undefined, to: harbour(to), nm, note: note[language],
    })),
    points: stopIds.map(harbour),
    stopIds,
    total: days.reduce((sum, day) => sum + day.nm, 0),
    bases: ['scarlino','punta-ala','piombino'].map(harbour),
    alternatives: ['rio-marina','cavo','capraia'].map(harbour),
  };
}
