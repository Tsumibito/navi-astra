import type { GeoPhotoId } from './saronic-photos';

type Copy = [ru: string, ua: string, en: string];
type Source = [label: string, url: string];
export type LaRochelleStop = {
  title: Copy;
  lead: Copy;
  cover: GeoPhotoId;
  point: [lon: number, lat: number];
  sections: { id: string; heading: Copy; text: Copy; photo?: GeoPhotoId }[];
  sources: Source[];
};

const yelo: Source = ['Yélo · Bus de mer', 'https://www.yelo-larochelle.fr/services/passeur-bus-de-mer/'];

export const laRochelleStops = {
  'les-minimes': {
    title: ['Марина Ле-Миним', 'Марина Ле-Мінім', 'Les Minimes Marina'],
    lead: [
      'Где встретиться с чартерной компанией, куда обращаться за гостевым местом и как добраться от понтона до Старого порта и рынка.',
      'Де зустрітися з чартерною компанією, куди звертатися по гостьове місце та як дістатися від понтона до Старого порту й ринку.',
      'Where to meet your charter operator, who to call for a visitor berth and how to get from the marina to the Old Port and market.',
    ],
    cover: 'la-rochelle-minimes',
    point: [-1.167, 46.145],
    sections: [
      {
        id: 'check-in', heading: ['Где принимать яхту', 'Де приймати яхту', 'Where to collect your yacht'],
        text: [
          'Cat & Go публикует адрес встречи 50 avenue du Lazaret и предлагает парусные яхты и катамараны. У Open Sail офис на 15 rue de la Brigantine, а встреча проходит на самой яхте: оператор присылает точку перед приездом. Перед поездкой запросите бассейн, номер понтона, время и способ доступа к воротам. Для аренды без шкипера отдельно согласуйте опыт экипажа и район плавания.',
          'Cat & Go публікує адресу зустрічі 50 avenue du Lazaret і пропонує вітрильні яхти та катамарани. Офіс Open Sail розташований на 15 rue de la Brigantine, а зустріч відбувається на самій яхті: оператор надсилає точку перед приїздом. Заздалегідь запитайте басейн, номер понтона, час і спосіб доступу до воріт. Для оренди без шкіпера окремо погодьте досвід екіпажу й район плавання.',
          'Cat & Go lists 50 avenue du Lazaret as its meeting address and offers sailing yachts and catamarans. Open Sail’s office is at 15 rue de la Brigantine. The operator meets you aboard and sends the exact location before arrival. Ask for the basin, pontoon, time and gate access before you travel. For bareboat hire, confirm the required crew experience and cruising area separately.',
        ],
      },
      {
        id: 'arrival', heading: ['Если приходите на своей яхте', 'Якщо приходите своєю яхтою', 'Arriving on your own yacht'],
        text: [
          'Свяжитесь с капитанией и сообщите длину, ширину и осадку, чтобы вам назначили гостевой понтон. В Ле-Миним четыре бассейна. Сверьте назначенное место с планом порта и проверьте свежие извещения о работах. У марины есть заправочный причал, вода и электричество на понтонах.',
          'Зв’яжіться з капітанією та повідомте довжину, ширину й осадку, щоб вам призначили гостьовий понтон. У Ле-Мінім чотири басейни. Звірте призначене місце з планом порту та перевірте свіжі повідомлення про роботи. У марині є паливний причал, вода й електрика на понтонах.',
          'Give the harbour office your length, beam and draught so they can assign a visitor berth. Les Minimes has four basins. Locate your berth on the harbour plan and check the latest works notices. The marina has a fuel dock, plus water and electricity on the pontoons.',
        ],
      },
      {
        id: 'ashore', heading: ['До Старого порта и рынка', 'До Старого порту й ринку', 'Getting to the Old Port and market'],
        text: [
          'От Ле-Миним морской автобус Yélo идёт до Старого порта около 20 минут. Сверьте отправление с расписанием и оставьте время на дорогу от своего понтона до остановки. Если приёмка после обеда, загляните на рынок утром и возьмите сумку-холодильник для морепродуктов. После приёмки можно прогуляться к пляжу Ле-Миним и набережной у мыса Pointe des Minimes.',
          'Від Ле-Мінім морський автобус Yélo йде до Старого порту близько 20 хвилин. Звірте відправлення з розкладом і залиште час на дорогу від свого понтона до зупинки. Якщо приймання після обіду, зайдіть на ринок уранці й візьміть сумку-холодильник для морепродуктів. Після приймання можна прогулятися до пляжу Ле-Мінім і набережної біля мису Pointe des Minimes.',
          'The Yélo sea bus takes about 20 minutes from Les Minimes to the Old Port. Check the timetable and allow time to walk from your pontoon to the stop. If handover is after lunch, visit the market in the morning and bring a cool bag for seafood. After handover, walk to Les Minimes beach and the waterfront at Pointe des Minimes.',
        ],
      },
    ],
    sources: [
      ['Cat & Go · La Rochelle', 'https://cat-and-go.com/'],
      ['Open Sail · Base de La Rochelle', 'https://www.open-sail.com/language/en/bases/la-rochelle-2/'],
      ['Port de La Rochelle · Avis de dragage', 'https://www.portlarochelle.com/infos_dragage/'],
      yelo,
    ],
  },
  'marche-central': {
    title: ['Центральный рынок Ла-Рошели', 'Центральний ринок Ла-Рошелі', 'Marché central, La Rochelle'],
    lead: [
      'Главная утренняя остановка в старом городе. Зайдите за шарантскими устрицами, местными сырами и продуктами на борт.',
      'Головна ранкова зупинка в старому місті. Завітайте по шарантські устриці, місцеві сири й продукти на борт.',
      'A morning stop in the old town for Charente oysters, local cheese and provisions for the boat.',
    ],
    cover: 'la-rochelle-marche-central',
    point: [-1.14959, 46.16183],
    sections: [
      {
        id: 'opening', heading: ['Когда приходить', 'Коли приходити', 'When to go'],
        text: [
          'Крытые ряды Les Halles находятся на Place du Marché, 17000 La Rochelle. Рынок работает каждое утро. По средам и субботам торговля выходит на соседние улицы. Приходите до 13:00: в основном расписании мэрии указано 13:30, а в сообщении о реконструкции — 13:00. В праздники и во время работ сверяйте часы и доступ на сайте города.',
          'Криті ряди Les Halles розташовані на Place du Marché, 17000 La Rochelle. Ринок працює щоранку. У середу й суботу торгівля виходить на сусідні вулиці. Приходьте до 13:00: в основному розкладі мерії вказано 13:30, а в повідомленні про реконструкцію — 13:00. У свята й під час робіт звіряйте години та доступ на сайті міста.',
          'The covered Les Halles market is on Place du Marché, 17000 La Rochelle, and opens every morning. On Wednesdays and Saturdays stalls spill into neighbouring streets. Arrive before 13:00: the city’s market timetable says 13:30, while its redevelopment notice says 13:00. Check the city website for holiday hours and access during works.',
        ],
      },
      {
        id: 'provisions', heading: ['Что попробовать и взять на борт', 'Що скуштувати й узяти на борт', 'What to try and take aboard'],
        text: [
          'Спросите у продавца, откуда устрицы и чем отличаются партии. Для первого обеда на борту удобно собрать хлеб, сыр и сезонные овощи. Рыбу и моллюсков покупайте в конце прогулки, если сможете сразу убрать их в холод.',
          'Запитайте в продавця, звідки устриці й чим відрізняються партії. Для першого обіду на борту зручно взяти хліб, сир і сезонні овочі. Рибу й молюсків купуйте наприкінці прогулянки, якщо зможете відразу покласти їх у холод.',
          'Ask the fishmonger where the oysters came from and how the batches differ. Pick up bread, cheese and seasonal vegetables for your first lunch afloat. Buy fish and shellfish at the end of the walk if you can keep them chilled straight away.',
        ],
        photo: 'charente-rochelle-market-oysters',
      },
      {
        id: 'getting-there', heading: ['От причала к Les Halles', 'Від причалу до Les Halles', 'From the waterfront to Les Halles'],
        text: [
          'От Старого порта идите к старому городу через ворота Grosse Horloge. Дальше пройдите через аркады по rue du Palais и сверните к Place du Marché. Если яхта в Ле-Миним, начните с морского автобуса Yélo до Старого порта. Обратный рейс проверьте до выхода на прогулку.',
          'Від Старого порту йдіть до старого міста через браму Grosse Horloge. Далі пройдіть під аркадами rue du Palais та зверніть до Place du Marché. Якщо яхта в Ле-Мінім, почніть із морського автобуса Yélo до Старого порту. Зворотний рейс перевірте до прогулянки.',
          'From the Old Port, enter the old town through the Grosse Horloge gateway. Follow the arcades on rue du Palais and turn towards Place du Marché. From Les Minimes, start with the Yélo sea bus to the Old Port. Check the return sailing before setting off.',
        ],
      },
    ],
    sources: [
      ['Ville de La Rochelle · Marché couvert', 'https://www.larochelle.fr/annuaires/lieux/annuaire/marche-central'],
      ['Ville de La Rochelle · Les marchés', 'https://www.larochelle.fr/vie-quotidienne/touristes/a-voir-/-a-faire/les-marches'],
      ['Ville de La Rochelle · Requalification', 'https://www.larochelle.fr/a-la-une/une/requalification-du-marche-central'],
      yelo,
    ],
  },
} satisfies Record<string, LaRochelleStop>;
