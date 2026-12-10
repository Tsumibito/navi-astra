import type { GeoPhotoId } from './saronic-photos';

type Copy = [ru: string, ua: string, en: string];
type Source = [label: string, url: string];
export type LaRochelleStop = {
  title: Copy;
  lead: Copy;
  cover: GeoPhotoId;
  point: [lon: number, lat: number];
  sections: { id: string; heading: Copy; text: Copy; photo?: GeoPhotoId; details?: [label: Copy, body: Copy][] }[];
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
    cover: 'la-rochelle-minimes-basins',
    point: [-1.167, 46.145],
    sections: [
      {
        id: 'check-in', heading: ['Где принимать яхту', 'Де приймати яхту', 'Where to collect your yacht'],
        text: [
          'До поездки попросите оператора прислать точку встречи, название бассейна и номер понтона. Уточните, где оставить машину и как попасть за ворота понтона. При аренде без шкипера заранее согласуйте документы, опыт экипажа и район плавания.',
          'Перед поїздкою попросіть оператора надіслати точку зустрічі, назву басейну й номер понтона. Уточніть, де залишити авто та як пройти за ворота понтона. Для оренди без шкіпера заздалегідь погодьте документи, досвід екіпажу й район плавання.',
          'Before travelling, ask the operator for the meeting pin, basin and pontoon number. Check where to park and how to get through the pontoon gate. For bareboat hire, confirm paperwork, crew experience and cruising limits in advance.',
        ],
        details: [
          [['Cat & Go', 'Cat & Go', 'Cat & Go'], [
            'Адрес встречи — 50 avenue du Lazaret. В каталоге есть парусные яхты и катамараны. Время выдачи и фактическое место стоянки яхты уточняйте в подтверждении брони.',
            'Адреса зустрічі — 50 avenue du Lazaret. У каталозі є вітрильні яхти й катамарани. Час видачі та фактичне місце стоянки яхти уточнюйте в підтвердженні бронювання.',
            'The operator lists 50 avenue du Lazaret as its meeting address and offers sailing yachts and catamarans. Check your booking confirmation for the handover time and the boat’s berth.',
          ]],
          [['Open Sail', 'Open Sail', 'Open Sail'], [
            'Офис — 15 rue de la Brigantine. Экипаж встречают на самой яхте в Ле-Миним. Оператор присылает точное место незадолго до приезда.',
            'Офіс — 15 rue de la Brigantine. Екіпаж зустрічають на самій яхті в Ле-Мінім. Оператор надсилає точне місце незадовго до приїзду.',
            'The office is at 15 rue de la Brigantine. Handover takes place aboard in Les Minimes. The operator sends the exact meeting point shortly before arrival.',
          ]],
          [['Grassi Bateaux', 'Grassi Bateaux', 'Grassi Bateaux'], [
            'В каталоге парусные яхты от 27 до 45 футов. Офис — Plateau Nautique, rue Sénac de Meilhan, 17000 La Rochelle. Перед приездом попросите отдельную метку выдачи с номером понтона.',
            'У каталозі вітрильні яхти від 27 до 45 футів. Офіс — Plateau Nautique, rue Sénac de Meilhan, 17000 La Rochelle. Перед приїздом попросіть окрему геомітку місця видачі та номер понтона.',
            'The fleet guide lists sailing yachts from 27 to 45 feet. The office is at Plateau Nautique, rue Sénac de Meilhan, 17000 La Rochelle. Ask for a separate handover pin and pontoon number before arrival.',
          ]],
        ],
      },
      {
        id: 'arrival', heading: ['Заход и гостевая стоянка', 'Захід і гостьова стоянка', 'Arrival and visitor berths'],
        photo: 'la-rochelle-minimes-office',
        text: [
          'На подходе свяжитесь с Capitainerie des Minimes и сообщите длину, ширину и осадку яхты. Запишите назначенный бассейн, понтон и номер места. Тур Ришельё обозначает подходной канал. Перед входом сверяйте карту и свежие извещения порта о дноуглублении.',
          'На підході зв’яжіться з Capitainerie des Minimes і повідомте довжину, ширину й осадку яхти. Запишіть призначений басейн, понтон і номер місця. Вежа Рішельє позначає підхідний канал. Перед входом звірте карту й свіжі портові повідомлення про днопоглиблення.',
          'Call Capitainerie des Minimes on approach with your length, beam and draught. Note the assigned basin, pontoon and berth number. The Richelieu tower marks the approach channel. Check the chart and the harbour’s current dredging notices before entering.',
        ],
        details: [
          [['После швартовки', 'Після швартування', 'Once alongside'], [
            'Питьевая вода и электричество есть на понтонах. Души и туалеты работают круглосуточно, для входа нужен бейдж. У капитании уточните, где его получить.',
            'Питна вода й електрика є на понтонах. Душові й туалети працюють цілодобово, для входу потрібна картка. У капітанії уточніть, де її отримати.',
            'There is drinking water and shore power on the pontoons. Showers and toilets are open around the clock with a pass. Ask the harbour office where to collect one.',
          ]],
          [['Заправка перед сдачей', 'Заправлення перед здаванням', 'Fuel before handback'], [
            'Ищите Ponton Avitaillement на плане порта. На топливном причале есть дизель и SP98 с круглосуточной оплатой картой. Выделите время на заправку и подход к понтону сдачи.',
            'Шукайте Ponton Avitaillement на плані порту. На паливному причалі є дизель і SP98 із цілодобовою оплатою карткою. Залиште час на заправлення та підхід до понтона здавання.',
            'Find Ponton Avitaillement on the harbour plan. The fuel dock has diesel and SP98 petrol with 24-hour card payment. Allow time for refuelling and getting back to the handback berth.',
          ]],
        ],
      },
      {
        id: 'ashore', heading: ['На берегу после приёмки', 'На березі після приймання', 'Ashore after handover'],
        photo: 'la-rochelle-minimes-beach',
        text: [
          'Чтобы остаться рядом с лодкой, пройдите от марины к пляжу Ле-Миним и дальше к мысу Pointe des Minimes. Отсюда видно деревянный маяк Bout du Monde.',
          'Щоб залишитися поруч із човном, пройдіть від марини до пляжу Ле-Мінім і далі до мису Pointe des Minimes. Звідси видно дерев’яний маяк Bout du Monde.',
          'For a walk close to the boat, head to Les Minimes beach and continue to Pointe des Minimes. The wooden Bout du Monde lighthouse is visible from shore.',
        ],
        details: [
          [['Морской автобус до центра', 'Морський автобус до центру', 'Sea bus to the old town'], [
            'Bus de Mer идёт около 20 минут от понтона 7 до башни Tour de la Chaîne. С октября по март рейсов меньше, а при некоторых приливах их отменяют. Перед выходом проверьте расписание Yélo.',
            'Bus de Mer йде близько 20 хвилин від понтона 7 до вежі Tour de la Chaîne. З жовтня до березня рейсів менше, а за певних припливів їх скасовують. Перед виходом перевірте розклад Yélo.',
            'The Bus de Mer takes about 20 minutes from pontoon 7 to the Tour de la Chaîne. There are fewer sailings from October to March, and tides can interrupt the service. Check the Yélo timetable before setting off.',
          ]],
          [['Продукты на борт', 'Продукти на борт', 'Provisions for the boat'], [
            'За устрицами, рыбой и продуктами на первую ночь сходите утром на Marché central. Для покупок после приёмки у марины есть магазины, а Open Sail отмечает ближайшие точки снабжения в справке о базе.',
            'По устриці, рибу й продукти на першу ніч зайдіть уранці на Marché central. Для покупок після приймання біля марини є магазини, а Open Sail зазначає найближчі точки постачання в довідці про базу.',
            'Visit Marché central in the morning for oysters, fish and first-night provisions. If you are shopping after handover, there are shops near the marina. Open Sail lists nearby options in its base guide.',
          ]],
        ],
      },
    ],
    sources: [
      ['Cat & Go · La Rochelle', 'https://cat-and-go.com/'],
      ['Open Sail · Base de La Rochelle', 'https://www.open-sail.com/language/en/bases/la-rochelle-2/'],
      ['Grassi Bateaux · Location de voiliers', 'https://www.grassibateaux.com/louer-un-bateau/'],
      ['Port de La Rochelle · Les Minimes', 'https://www.portlarochelle.com/bassins-et-services/port-des-minimes-la-rochelle-3/'],
      ['Port de La Rochelle · Histoire du port', 'https://www.portlarochelle.com/qui-sommes-nous/'],
      ['Port de La Rochelle · Grand Pavois', 'https://www.portlarochelle.com/en/avis_aux_navigateurs/26-2026-subject-grand-pavois-2026-organization/'],
      ['Nous La Rochelle · Plage des Minimes', 'https://www.nous-larochelle.fr/fr/information-touristique/equipement/plage-des-minimes'],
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
        details: [
          [['Адрес', 'Адреса', 'Address'], ['Place du Marché', 'Place du Marché', 'Place du Marché']],
          [['Крытые ряды', 'Криті ряди', 'Covered hall'], ['Каждое утро', 'Щоранку', 'Every morning']],
          [['Уличные ряды', 'Вуличні ряди', 'Street stalls'], ['Среда и суббота утром', 'У середу й суботу вранці', 'Wednesday and Saturday mornings']],
        ],
        text: [
          'На крытый рынок лучше прийти до 13:00: в основном расписании мэрии указано 13:30, а в сообщении о реконструкции — 13:00. В праздники и во время работ сверяйте часы и доступ на сайте города.',
          'На критий ринок краще прийти до 13:00: в основному розкладі мерії вказано 13:30, а в повідомленні про реконструкцію — 13:00. У свята й під час робіт звіряйте години та доступ на сайті міста.',
          'Arrive at the covered market before 13:00: the city’s market timetable says 13:30, while its redevelopment notice says 13:00. Check the city website for holiday hours and access during works.',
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
        photo: 'atlantic-larochelle',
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
