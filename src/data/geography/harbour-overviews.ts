import { marinaBerthingLabels, marinaServiceLabels, type LocalizedText, type MarinaPlanning } from './marina-planning';
import { locales, type PilotLocale } from './saronic-guide';

const marinaDetails = {
  ru: { berthing: 'Виды стоянки', services: 'На месте есть', booking: 'Заявку на место принимает марина.' },
  ua: { berthing: 'Види стоянки', services: 'На місці є', booking: 'Заявку на місце приймає марина.' },
  en: { berthing: 'Berthing options include', services: 'Facilities include', booking: 'The marina accepts berth requests.' },
};

export function describeHarbour(planning: MarinaPlanning | undefined, locale: PilotLocale) {
  if (!planning) return '';
  const i = locales.indexOf(locale);
  const language = locale === 'ua' ? 'uk' : locale;
  const list = new Intl.ListFormat(language);
  const labels = marinaDetails[locale];
  const services = planning.services?.map(service => marinaServiceLabels[typeof service === 'string' ? service : service.id].label[i]);
  const berths = planning.berthing?.map(berth => marinaBerthingLabels[berth][i]);
  const phrase = (title: string, items: readonly string[]) =>
    `${title}${locale === 'en' || title === labels.services ? ' ' : ' — '}${list.format(items.map(item => item.toLocaleLowerCase(language)))}.`;
  return [
    berths?.length && phrase(labels.berthing, berths),
    services?.length && phrase(labels.services, services.slice(0, 3)),
    planning.links?.some(link => link.kind === 'booking') && labels.booking,
  ].filter(Boolean).join(' ');
}

export const harbourOverviews: Record<string, readonly LocalizedText[]> = {
  'les-minimes': [
    [
      'Ле-Миним — главная яхтенная гавань Ла-Рошели. Первые яхты пришли сюда в 1972 году. Сегодня порт указывает 5 157 мест на воде, из них 400 гостевых. Марина состоит из четырёх бассейнов — Bout Blanc, Marillac, Lazaret и Tamaris.',
      'Ле-Мінім — головна яхтова гавань Ла-Рошелі. Перші яхти зайшли сюди 1972 року. Нині порт указує 5 157 місць на воді, з яких 400 гостьових. Марина складається з чотирьох басейнів — Bout Blanc, Marillac, Lazaret і Tamaris.',
      'Les Minimes is La Rochelle’s main yacht harbour. The first boats arrived in 1972. The harbour now lists 5,157 afloat berths, including 400 for visitors. Its four basins are Bout Blanc, Marillac, Lazaret and Tamaris.',
    ],
    [
      'Марина находится в приливной зоне. На подходе глубина в канале меняется с уровнем воды, поэтому время захода выбирают с учётом осадки и свежих извещений порта. Наличие места стоит подтвердить у капитании перед переходом. Во время выставки Grand Pavois часть гостевых понтонов отводят под суда участников.',
      'Марина розташована в припливній зоні. На підході глибина в каналі змінюється з рівнем води, тому час заходу вибирають з огляду на осадку й свіжі портові повідомлення. Наявність місця варто підтвердити в капітанії перед переходом. Під час виставки Grand Pavois частину гостьових понтонів відводять суднам учасників.',
      'Les Minimes is a tidal marina. Water depth in the approach channel changes with the tide, so plan your arrival around your draught and current harbour notices. Confirm a visitor berth with the harbour office before setting out. During Grand Pavois, some visitor pontoons are allocated to the show.',
    ],
  ],
  blanes: [[
    'Club de Vela Blanes занимает яхтенную часть гавани у городской набережной. Оператор указывает 309 мест для лодок длиной от 7,5 до 24 м. Есть круглосуточная служба на причалах и топливный причал. Возможность гостевой стоянки подтверждает клуб.',
    'Club de Vela Blanes займає яхтову частину гавані біля міської набережної. Оператор указує 309 місць для човнів завдовжки від 7,5 до 24 м. Є цілодобова служба на причалах і паливний причал. Можливість гостьової стоянки підтверджує клуб.',
    'Club de Vela Blanes occupies the leisure basin by the town waterfront. The operator lists 309 berths for boats from 7.5 to 24 m. There is a fuel dock and the marina team is on duty around the clock. Check visitor berth availability with the club.',
  ]],
  'aci-rovinj': [[
    'Марина ACI находится на юго-восточной стороне городской гавани Ровиня. С причалов видны старый город и остров Света-Катарина. После реконструкции, завершённой в 2019 году, оператор указывает 195 мест. Марина работает круглый год, гостевую стоянку можно запросить через систему ACI.',
    'Марина ACI розташована на південно-східному боці міської гавані Ровіня. З причалів видно старе місто й острів Света-Катарина. Після реконструкції, завершеної 2019 року, оператор указує 195 місць. Марина працює цілий рік, гостьову стоянку можна запитати через систему ACI.',
    'ACI Marina lies on the southeastern side of Rovinj’s town harbour, with views of the old town and the island of St Catherine. The marina was rebuilt in 2019 and the operator lists 195 berths. It is open year-round and visitors can request a berth through ACI.',
  ]],
  lemmer: [[
    'Леммер находится на восточном берегу Эйсселмера, у входа в каналы Фрисландии. Это удобная точка для смены экипажа перед переходом по озеру или перед поездкой по внутренним водам. Выдача лодок в Iselmar и гостевая стоянка во Friese Hoek находятся в разных частях гавани. Для ночёвки со стороны озера можно спросить место во Friese Hoek ещё до входа в городской канал.',
    'Леммер розташований на східному березі Ейсселмера, біля входу до каналів Фрисландії. Тут зручно змінити екіпаж перед переходом озером або мандрівкою внутрішніми водами. Човни видають в Iselmar, а гостьова стоянка у Friese Hoek розташована в іншій частині гавані. Для ночівлі з боку озера можна запитати місце у Friese Hoek ще до входу в міський канал.',
    'Lemmer sits on the eastern shore of the IJsselmeer at the entrance to Friesland’s canals. It is convenient for a crew change before crossing the lake or heading inland. Iselmar hands over boats away from the visitor berths at Friese Hoek. For a night on the lake side, ask Friese Hoek about space before entering the town canal.',
  ]],
  alimos: [[
    'Алимос, также известный как Каламаки, лежит на афинском берегу Саронического залива, к югу от Пирея. Это крупная база чартерных флотов на пути к Эгине и Поросу. Действующий регламент предусматривает не менее 979 мест для судов разных категорий. У операторов разные пирсы, и точку встречи нужно уточнять у своей базы.',
    'Алімос, також відомий як Каламакі, лежить на афінському березі Саронічної затоки, на південь від Пірея. Це велика база чартерних флотів на шляху до Егіни й Пороса. Чинний регламент передбачає щонайменше 979 місць для суден різних категорій. Оператори працюють на різних пірсах, тож уточнюйте точку зустрічі у своєї бази.',
    'Alimos, also known as Kalamaki, is on the Athens shore of the Saronic Gulf, south of Piraeus. It is a major charter base for Aegina and Poros. The marina regulations provide for at least 979 berths across vessel categories. Charter operators use different piers, so confirm the meeting point with your own base.',
  ]],
  'marche-central': [
    [
      'Крытый рынок Ла-Рошели появился в 1830-х годах на месте старых мясных рядов. Его легко узнать по широким застеклённым фасадам, цинковой крыше и часам. Рынок находится в старом городе, в пешей доступности от Старого порта.',
      'Критий ринок Ла-Рошелі з’явився в 1830-х роках на місці старих м’ясних рядів. Його легко впізнати за широкими заскленими фасадами, цинковим дахом і годинником. Ринок розташований у старому місті, у пішій доступності від Старого порту.',
      'La Rochelle’s covered market was built in the 1830s on the site of the old meat hall. Look for its broad glass fronts, zinc roof and clock. It sits in the old town, within walking distance of the Old Port.',
    ],
    [
      'Это удобная утренняя остановка за продуктами на лодку. В среду и субботу торговля выходит из павильона на соседние улицы, поэтому на прогулку и покупки стоит оставить больше времени.',
      'Це зручна ранкова зупинка по продукти на човен. У середу й суботу торгівля виходить із павільйону на сусідні вулиці, тож на прогулянку й покупки варто залишити більше часу.',
      'It is a handy morning stop for provisioning. On Wednesdays and Saturdays, the market spills into the surrounding streets, so allow longer if you want to browse and shop.',
    ],
  ],
};
