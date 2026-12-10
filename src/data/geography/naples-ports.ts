import { campaniaNaplesHarbours } from './campania-naples';
import { naplesCoastPorts } from './naples-coast-ports';
import type { LocalHarbour } from './local-harbours';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];

export const blueDream = 'https://www.bluedreamcharter.com/info-contacts-blue-dream/';
export const dreamYachtPozzuoli = 'https://www.dreamyachtcharter.com/wp-content/uploads/nausys/base_documents/842444/BaseGuide_Bareboat_EN-69b11d9ab85d8-Naples.pdf';
export const sudcantieri = 'https://www.sudcantieri.it/newsite/sudcantieri-marina/';
export const marinaProcida = 'https://marinedi.com/en/marina-di-procida/';
const nettuno = 'https://nettunoamp.it/area-protetta.php';
const caremar = 'https://mobile.caremar.it/it/';
const casamicciola = 'https://www.marinadicasamicciola.it/en/marina.html';

export const naplesPorts: Record<string, LocalHarbour> = {
  ...naplesCoastPorts,
  ...campaniaNaplesHarbours,
  procida: {
    name: t('Прочида', 'Прочида', 'Procida'),
    title: t('Прочида на яхте: приёмка, марины и Корричелла', 'Прочида на яхті: приймання, марини й Корричелла', 'Procida by yacht: handover, marinas and Corricella'),
    lead: t('Как добраться до базы в Марина-Гранде, где искать гостевой причал и как пройти от порта к Корричелле и Терра-Мурате.', 'Як дістатися бази в Марина-Гранде, де шукати гостьовий причал і як пройти від порту до Корричелли й Терра-Мурати.', 'How to reach the charter base in Marina Grande, book a visitor berth and walk to Corricella and Terra Murata.'),
    point: [14.027, 40.768],
    cover: 'procida-corricella',
    shorePhoto: 'procida-chiaiolella',
    marinas: ['procida', 'chiaiolella-ippocampo'],
    landmarks: [
      { name: 'Marina Corricella', point: [14.032, 40.761] },
      { name: 'Terra Murata', point: [14.0343, 40.7610] },
      { name: 'Chiaiolella · Ippocampo', point: [14.0028, 40.7485], marinaId: 'chiaiolella-ippocampo' },
    ],
    notes: [
      [t('Выдача яхты и гостевая стоянка', 'Видача яхти й гостьова стоянка', 'Yacht handover and visitor berths'),
        t('Офисы Blue Dream Charter и Sailitalia / The Moorings находятся на Via Roma, 2 и Via Roma, 10. Уточните точку встречи и номер понтона у оператора. Из Неаполя или Поццуоли берите рейс до Прочиды. Сверьте терминал в билете. Для гостевой стоянки обращайтесь в Marina di Procida, а для остановки ближе к Виваре заранее запросите место в Кьяйолелле. Корричеллу удобно посетить пешком, оставив яхту на подтверждённом месте.',
          'Офіси Blue Dream Charter та Sailitalia / The Moorings розташовані на Via Roma, 2 і Via Roma, 10. Уточніть місце зустрічі й номер понтона в оператора. З Неаполя або Поццуолі обирайте рейс до Прочиди. Звірте термінал у квитку. По гостьове місце звертайтесь до Marina di Procida, а для зупинки ближче до Вівари завчасно запитайте місце в К’яйолеллі. До Корричелли зручно піти пішки, залишивши яхту на підтвердженому місці.',
          'Blue Dream Charter and Sailitalia / The Moorings have offices at Via Roma 2 and Via Roma 10. Confirm the meeting point and pontoon with your operator. Take a Procida sailing from Naples or Pozzuoli and check the terminal on your ticket. Book a visitor berth with Marina di Procida, or contact Chiaiolella ahead if you want to stop nearer Vivara. Visit Corricella on foot from a confirmed berth.')],
      [t('Через Терра-Мурату к рыбацкой гавани', 'Через Терра-Мурату до рибальської гавані', 'Via Terra Murata to the fishing harbour'),
        t('От паромного порта поднимитесь через Piazza dei Martiri к Терра-Мурате. Затем спуститесь по лестницам к разноцветным домам Корричеллы. Для короткой прогулки оставьте только Корричеллу. Утром возьмите к кофе местную слойку lingua di bue, а на обед ищите блюда из рыбы или салат из лимонов Прочиды.',
          'Від поромного порту підніміться через Piazza dei Martiri до Терра-Мурати. Далі спустіться сходами до різнокольорових будинків Корричелли. Для короткої прогулянки залиште тільки Корричеллу. Вранці візьміть до кави місцеву слойку lingua di bue, а на обід пошукайте страви з риби або салат із лимонів Прочиди.',
          'Climb from the ferry port via Piazza dei Martiri to Terra Murata, then take the stairs down to Corricella’s colourful houses. For a shorter stop, just visit Corricella. Try a lingua di bue pastry with coffee, then look for fish dishes or a Procida lemon salad at lunch.')],
    ],
    passages: [
      [t('Дальше на Искью', 'Далі на Іскію', 'Continue to Ischia'), t('Для прогулки к Арагонскому замку смотрите места в Искья-Порто и берите наземный транспорт до Искья-Понте. Для остановки на северном берегу сравните гостевые места в Казамиччоле. Перед постановкой на якорь у Прочиды, Вивары или Искьи сверьте зону и правила Regno di Nettuno.',
        'Для прогулянки до Арагонського замку шукайте місце в Іскія-Порто й їдьте наземним транспортом до Іскія-Понте. Для зупинки на північному березі порівняйте гостьові місця в Казаміччолі. Перед якірною стоянкою біля Прочиди, Вівари чи Іскії звірте зону та правила Regno di Nettuno.',
        'For the Aragonese Castle, look for a berth in Ischia Porto and travel overland to Ischia Ponte. For a stop on the north coast, compare visitor berths at Casamicciola. Check the Regno di Nettuno zone and its rules before anchoring off Procida, Vivara or Ischia.')],
    ],
    sources: [['Marinedi · Marina di Procida', marinaProcida], ['Blue Dream Charter', blueDream], ['The Moorings · Procida', 'https://www.moorings.com/destinations/mediterranean/italy/procida-yacht-charters/useful-information'], ['Ippocampo · Chiaiolella', 'https://www.ippocampoprocida.com/ormeggio/'], ['Caremar', caremar], ['Italia.it · Terra Murata', 'https://www.italia.it/it/campania/napoli/procida/terra-murata'], ['Regno di Nettuno · Zoning', nettuno], ['Marina di Casamicciola', casamicciola]],
  },
  pozzuoli: {
    name: t('Поццуоли', 'Поццуолі', 'Pozzuoli'),
    title: t('Поццуоли на яхте: база Sudcantieri и старый порт', 'Поццуолі на яхті: база Sudcantieri і старий порт', 'Pozzuoli by yacht: Sudcantieri charter base and the old port'),
    lead: t('Материковая база для выхода на Прочиду и Искью. Где принять яхту, как добраться от Неаполя и что посмотреть до выхода.', 'Материкова база для виходу до Прочиди та Іскії. Де прийняти яхту, як дістатися з Неаполя і що подивитися до виходу.', 'A mainland base for Procida and Ischia, with yacht pickup, transfers from Naples and places to see before sailing.'),
    point: [14.1142, 40.8267],
    cover: 'pozzuoli-rione-terra',
    shorePhoto: 'pozzuoli-macellum',
    landmarks: [
      { name: 'Porto di Pozzuoli · Caremar', point: [14.1174, 40.8240] },
      { name: 'Macellum', point: [14.1212, 40.8259] },
      { name: 'Rione Terra', point: [14.1203, 40.8215] },
      { name: 'Anfiteatro Flavio', point: [14.1248, 40.8269] },
    ],
    notes: [
      [t('Приёмка на Via Fasano', 'Приймання на Via Fasano', 'Handover on Via Fasano'),
        t('Dream Yacht Worldwide указывает базу Marina Sud Cantieri, Via Fasano 23–31. Если летите в NAP, укажите этот адрес водителю. Чартерная марина и пассажирский причал находятся в разных частях порта. При заезде на яхте согласуйте место и допустимую осадку с Sudcantieri. У оператора уточните точку встречи, документы экипажа и время возврата.',
          'Dream Yacht Worldwide вказує базу Marina Sud Cantieri, Via Fasano 23–31. Якщо прилітаєте в NAP, назвіть цю адресу водієві. Чартерна марина й пасажирський причал розташовані в різних частинах порту. Якщо заходите яхтою, погодьте місце й допустиму осадку із Sudcantieri. В оператора уточніть місце зустрічі, документи екіпажу й час повернення.',
          'Dream Yacht Worldwide lists its base at Marina Sud Cantieri, Via Fasano 23–31. If flying into NAP, give that address to the driver. The charter marina and passenger quay are in different parts of the port. If arriving by yacht, confirm a berth and acceptable draught with Sudcantieri. Ask your charter operator about the meeting point, crew documents and return time.')],
      [t('Римский рынок и старый город', 'Римський ринок і старе місто', 'Roman market and old town'),
        t('От марины пройдите в сторону пассажирского порта к колоннам Мацеллума, древнеримского рынка. Дальше поднимитесь к Рионе-Терра или запланируйте отдельный визит в амфитеатр Флавиев. Доступ внутрь сверяйте перед поездкой. На набережной попробуйте местных мидий, если они есть в меню.',
          'Від марини пройдіть у бік пасажирського порту до колон Мацеллума, давньоримського ринку. Далі підніміться до Ріоне-Терра або заплануйте окремі відвідини амфітеатру Флавіїв. Доступ усередину перевіряйте перед поїздкою. На набережній скуштуйте місцевих мідій, якщо вони є в меню.',
          'Walk towards the passenger port and the columns of the Macellum, the ancient Roman market. Continue uphill towards Rione Terra or plan a separate visit to the Flavian Amphitheatre. Verify interior access before travelling. Try local mussels on the waterfront if they are on the menu.')],
    ],
    nearby: [{
      place: 'procida',
      reason: t('Короткий первый переход к гостевым причалам на острове. Оставьте время на паромное движение у входа.', 'Короткий перший перехід до гостьових причалів на острові. Залиште час на поромний рух біля входу.', 'A short first leg to the island’s visitor berths. Allow time for ferry traffic at the entrance.'),
      passage: { nm: 7, endpoints: t('Поццуоли → Прочида', 'Поццуолі → Прочида', 'Pozzuoli → Procida'), source: blueDream },
    }],
    passages: [
      [t('Прочида на первый переход', 'Прочида на перший перехід', 'Procida for the first leg'), t('Blue Dream оценивает путь между Поццуоли и Прочидой примерно в 7 морских миль. Фактическая длина зависит от точки выхода и подхода. Сверьте линию с морской картой и оставьте время на движение паромов. На Искью планируйте отдельный день. Если погода задержала выход, рейсы Caremar дают вариант поездки на остров без яхты.',
        'Blue Dream оцінює шлях між Поццуолі та Прочидою приблизно у 7 морських миль. Фактична довжина залежить від точки виходу й підходу. Звірте лінію з морською картою й залиште час на поромний рух. На Іскію заплануйте окремий день. Якщо погода затримала вихід, рейси Caremar дають змогу поїхати на острів без яхти.',
        'Blue Dream gives about 7 nautical miles between Pozzuoli and Procida. The actual distance depends on where you depart and approach. Plot the leg on a nautical chart and allow for ferry traffic. Give Ischia a separate day. If weather delays departure, Caremar ferries offer a way to visit the islands ashore.')],
    ],
    sources: [['Sudcantieri · Marina', sudcantieri], ['Sudcantieri · Contacts', 'https://www.sudcantieri.it/nuovosito/contatti/'], ['Dream Yacht Worldwide · Base guide', dreamYachtPozzuoli], ['Blue Dream Charter · Distances', blueDream], ['Caremar · Timetables', caremar], ['Comune di Pozzuoli · Rione Terra', 'https://turismo.comune.pozzuoli.na.it/rioneterra/'], ['Ministero della Cultura · Anfiteatro Flavio', 'https://cultura.gov.it/luogo/parco-archeologico-dei-campi-flegrei-anfiteatro-flavio-puteoli']],
  },
} satisfies Record<string, LocalHarbour>;
