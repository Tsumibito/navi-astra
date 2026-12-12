type Localized = readonly [ru: string, ua: string, en: string, fr: string, de: string];
type CountryCruising = {
  lead: Localized;
  point: { title: string; lat: number; lon: number };
  map?: readonly { name: Localized; lat: number; lon: number; kind?: "harbour" | "anchorage" }[];
  forecast: readonly [name: string, href: string];
  sources: readonly (readonly [name: string, href: string])[];
  notes: readonly (readonly [title: Localized, description: Localized])[];
};

export const countryCruising: Partial<Record<string, CountryCruising>> = {
  curacao: {
    lead: [
      'На Кюрасао Виллемстад удобен для оформления прихода и выхода в город, а Испанская бухта — для стоянки в укрытой акватории. Для перехода к Клейн-Кюрасао выбирайте отдельное окно по ветру и волне.',
      'На Кюрасао Віллемстад зручний для оформлення приходу й виходу в місто, а Іспанська бухта — для стоянки в захищеній акваторії. Для переходу до Клейн-Кюрасао обирайте окреме вікно за вітром і хвилею.',
      'On Curaçao, Willemstad is the stop for arrival formalities and time ashore. Sheltered Spanish Water is the usual yacht anchorage. Choose a separate wind and swell window for the passage to Klein Curaçao.',
      'À Curaçao, Willemstad est l’escale pour les formalités d’arrivée et la visite de la ville. La baie abritée de Spanish Water est le mouillage habituel des plaisanciers. Choisissez un créneau de vent et de houle adapté pour rejoindre Klein Curaçao.',
      'Auf Curaçao eignet sich Willemstad für die Einreiseformalitäten und einen Landgang. Die geschützte Bucht Spanish Water ist der übliche Ankerplatz für Yachten. Für die Fahrt nach Klein Curaçao lohnt sich ein eigenes Wetterfenster mit passendem Wind und Seegang.',
    ],
    point: { title: 'Willemstad', lat: 12.105, lon: -68.938 },
    map: [
      { name: ['Виллемстад', 'Віллемстад', 'Willemstad', 'Willemstad', 'Willemstad'], lat: 12.105, lon: -68.938, kind: 'harbour' },
      { name: ['Испанская бухта', 'Іспанська бухта', 'Spanish Water', 'Spanish Water', 'Spanish Water'], lat: 12.081, lon: -68.862, kind: 'anchorage' },
      { name: ['Клейн-Кюрасао', 'Клейн-Кюрасао', 'Klein Curaçao', 'Klein Curaçao', 'Klein Curaçao'], lat: 11.99, lon: -68.643 },
    ],
    forecast: ['Meteorological Department Curaçao', 'https://www.meteo.cw/forecast_marine.php?Lang=Eng'],
    sources: [
      ['Curaçao Ports Authority · Yacht clearance', 'https://curports.com/shipping/yachting/customs-immigration/'],
      ['Curaçao Ports Authority · Anchor permit', 'https://curports.com/shipping/yachting/anchor-permit/'],
      ['Curaçao Ports Authority · Harbour conditions', 'https://curports.com/our-ports/curacao/'],
      ['UNESCO · Historic Willemstad', 'https://whc.unesco.org/en/list/819/'],
    ],
    notes: [
      [[ 'Виллемстад и залив Святой Анны', 'Віллемстад і затока Святої Анни', 'Willemstad and Sint Anna Bay', 'Willemstad et la baie de Sint Anna', 'Willemstad und die Sint Anna Bay' ], [
        'Вход через Sint Anna Bay ведёт в действующий коммерческий порт. Заранее уточните порядок захода и место оформления у портовой службы. У входа есть указатель течения. На берегу выделите время на исторические кварталы Пунда и Отробанда по обе стороны залива.',
        'Вхід через Sint Anna Bay веде до діючого комерційного порту. Заздалегідь уточніть порядок заходу й місце оформлення в портової служби. Біля входу є покажчик течії. На березі виділіть час на історичні квартали Пунда й Отробанда обабіч затоки.',
        'Sint Anna Bay leads into an active commercial port. Ask port control for arrival instructions and the clearance location. There is a current indicator at the entrance. Ashore, explore the historic quarters of Punda and Otrobanda on opposite sides of the bay.',
        'La baie de Sint Anna mène à un port de commerce en activité. Demandez au contrôle portuaire les consignes d’entrée et le lieu des formalités. Un indicateur de courant se trouve à l’entrée. À terre, visitez les quartiers historiques de Punda et d’Otrobanda, de part et d’autre de la baie.',
        'Die Sint Anna Bay führt in einen aktiven Handelshafen. Erfragen Sie bei der Hafenverkehrszentrale die Einlaufanweisungen und den Ort der Abfertigung. Am Eingang gibt es einen Strömungsanzeiger. An Land lohnen sich die historischen Viertel Punda und Otrobanda auf beiden Seiten der Bucht.',
      ]],
      [[ 'Испанская бухта', 'Іспанська бухта', 'Spanish Water', 'Baie de Spanish Water', 'Spanish Water' ], [
        'Spanish Water — закрытая бухта на юго-востоке, где останавливается много приходящих яхт. Разрешение на якорную стоянку выдаёт капитан порта для отведённой зоны. Если нужен причал, отдельно уточните наличие места в Seru Boca Marina.',
        'Spanish Water — захищена бухта на південному сході, де зупиняється багато яхт. Дозвіл на якірну стоянку видає капітан порту для відведеної зони. Якщо потрібен причал, окремо уточніть наявність місця в Seru Boca Marina.',
        'Spanish Water is a sheltered bay in the southeast where many visiting yachts stop. The Harbour Master issues anchoring permits for designated zones. If you need a berth, contact Seru Boca Marina separately about availability.',
        'Spanish Water est une baie abritée du sud-est où font escale de nombreux voiliers. La capitainerie délivre les permis de mouillage pour des zones désignées. Pour une place à quai, vérifiez directement les disponibilités auprès de Seru Boca Marina.',
        'Spanish Water ist eine geschützte Bucht im Südosten, in der viele Gastlieger ankern. Der Hafenmeister erteilt Ankergenehmigungen für ausgewiesene Bereiche. Fragen Sie einen Liegeplatz bei der Seru Boca Marina separat an.',
      ]],
      [[ 'Открытый переход к Клейн-Кюрасао', 'Відкритий перехід до Клейн-Кюрасао', 'The open passage to Klein Curaçao', 'Traversée exposée vers Klein Curaçao', 'Offene Überfahrt nach Klein Curaçao' ], [
        'Условия внутри Spanish Water мало говорят о волне за пределами бухты. Для выхода к островку на юго-востоке сверяйте морской бюллетень, направление зыби и условия обратного перехода. Если планируете якорную остановку, заранее уточните разрешённую зону.',
        'Умови всередині Spanish Water мало говорять про хвилю за межами бухти. Перед виходом до острова на південному сході звірте морський бюлетень, напрямок брижів і умови повернення. Якщо плануєте якірну зупинку, заздалегідь уточніть дозволену зону.',
        'Conditions inside Spanish Water say little about the sea state offshore. Before heading southeast to the islet, check the marine bulletin, swell direction and return passage. Confirm the permitted anchoring area if you intend to stop.',
        'Les conditions dans Spanish Water renseignent peu sur l’état de la mer au large. Avant de mettre le cap au sud-est vers l’îlot, vérifiez le bulletin marin, la direction de la houle et les conditions du retour. Si vous prévoyez de mouiller, confirmez la zone autorisée.',
        'Die Bedingungen in Spanish Water sagen wenig über den Seegang vor der Küste aus. Prüfen Sie vor der Fahrt zur Insel im Südosten den Seewetterbericht, die Dünungsrichtung und das Wetter für den Rückweg. Klären Sie bei einem geplanten Ankerstopp vorab den zulässigen Bereich.',
      ]],
    ],
  },
  aruba: {
    lead: [
      'Гостевой заход на Арубу начинается с оформления в Ораньестаде. Для короткого плавания сравните укрытые участки юго-западного берега с открытыми выходами, где пассат и северо-восточная зыбь заметно меняют условия.',
      'Гостьовий захід на Арубу починається з оформлення в Ораньєстаді. Для короткого плавання порівняйте захищені ділянки південно-західного берега з відкритими переходами, де пасат і північно-східні брижі помітно змінюють умови.',
      'Start a visiting yacht itinerary in Aruba with clearance at Oranjestad. The southwest shore offers pockets of shelter. Compare these with the open legs, where trade winds and northeasterly swell can change conditions considerably.',
      'Pour une escale à Aruba, commencez par les formalités à Oranjestad. La côte sud-ouest offre quelques secteurs abrités. Sur les étapes exposées, les alizés et la houle de nord-est peuvent changer sensiblement les conditions.',
      'Ein Aufenthalt mit der Yacht auf Aruba beginnt mit der Abfertigung in Oranjestad. An der Südwestküste gibt es geschützte Abschnitte. Auf offenen Etappen verändern Passat und nordöstliche Dünung die Bedingungen dagegen spürbar.',
    ],
    point: { title: 'Oranjestad', lat: 12.505, lon: -70.038 },
    forecast: ['Departamento Meteorologico Aruba', 'https://www.meteo.aw/marine.php?lang=en'],
    sources: [['Aruba Ports Authority · Yachting', 'https://www.arubaports.com/main/yachting/']],
    notes: [
      [['Ораньестад: первый заход', 'Ораньєстад: перший захід', 'Oranjestad: first port of call', 'Oranjestad : première escale', 'Oranjestad: erster Anlaufhafen'], [
        'Портовая администрация называет Ораньестад основным пунктом входа. Уточните у неё действующий порядок связи и место для оформления. Место ожидания для таможенного оформления и гостевое место в марине согласовывают отдельно.',
        'Портова адміністрація називає Ораньєстад основним пунктом входу. Уточніть чинний порядок зв’язку й місце оформлення. Місце очікування для митного оформлення та гостьовий причал у марині погоджують окремо.',
        'The port authority lists Oranjestad as the main port of entry. Check the current reporting procedure and clearance berth. Arrange any overnight marina berth separately from the customs stop.',
        'L’autorité portuaire indique Oranjestad comme principal port d’entrée. Vérifiez la procédure de contact et le quai affecté aux formalités. Réservez séparément votre poste de nuit en marina.',
        'Die Hafenbehörde nennt Oranjestad als wichtigsten Einreisehafen. Erfragen Sie das aktuelle Meldeverfahren und den Abfertigungsplatz. Einen Liegeplatz für die Nacht vereinbaren Sie separat vom Zollstopp.',
      ]],
      [['Укрытие зависит от участка берега', 'Укриття залежить від ділянки узбережжя', 'Shelter varies along the coast', 'L’abri varie le long du littoral', 'Der Schutz variiert entlang der Küste'], [
        'Местная метеослужба разделяет прогноз волны для укрытых южных участков, открытой части южного берега и северных подходов. При выборе остановки сверяйте именно свой участок и прогноз на обратный переход.',
        'Місцева метеослужба розділяє прогноз хвиль для захищених південних ділянок, відкритої частини південного берега та північних підходів. Для зупинки звірте умови саме на своїй ділянці й прогноз на повернення.',
        'The local marine bulletin separates sheltered southern waters, exposed parts of the south shore and northern approaches. Use the forecast for the stretch you plan to sail and check the conditions for the return as well.',
        'Le bulletin marin distingue les secteurs abrités du sud, les parties exposées de la côte sud et les approches du nord. Consultez la prévision pour votre secteur et vérifiez aussi les conditions du retour.',
        'Der lokale Seewetterbericht unterscheidet geschützte Gewässer im Süden, offene Abschnitte der Südküste und die nördlichen Ansteuerungen. Prüfen Sie die Vorhersage für Ihre Strecke und für den Rückweg.',
      ]],
    ],
  },
  barbados: {
    lead: [
      'На Барбадосе сравните Бриджтаун и Порт-Сент-Чарльз для оформления прихода, а затем выберите стоянку на западном берегу по прогнозу зыби. Карлайл-Бей — отдельный вариант якорной остановки рядом со столицей.',
      'На Барбадосі порівняйте Бриджтаун і Порт-Сент-Чарльз для оформлення приходу, а потім оберіть стоянку на західному березі за прогнозом брижів. Карлайл-Бей — окремий варіант якірної зупинки біля столиці.',
      'In Barbados, compare Bridgetown and Port St Charles for arrival clearance, then choose a west-coast stop with the swell forecast in mind. Carlisle Bay is an anchorage option near the capital.',
      'À la Barbade, comparez Bridgetown et Port St Charles pour les formalités d’arrivée, puis choisissez votre escale sur la côte ouest selon la houle. Carlisle Bay offre une possibilité de mouillage près de la capitale.',
      'Auf Barbados kommen Bridgetown und Port St Charles für die Einreiseformalitäten infrage. Wählen Sie anschließend den Stopp an der Westküste anhand der Dünungsvorhersage. Carlisle Bay ist eine Ankermöglichkeit nahe der Hauptstadt.',
    ],
    point: { title: 'Bridgetown', lat: 13.106, lon: -59.632 },
    map: [
      { name: ['Бриджтаун', 'Бриджтаун', 'Bridgetown', 'Bridgetown', 'Bridgetown'], lat: 13.106, lon: -59.632, kind: 'harbour' },
      { name: ['Карлайл-Бей', 'Карлайл-Бей', 'Carlisle Bay', 'Carlisle Bay', 'Carlisle Bay'], lat: 13.085, lon: -59.615, kind: 'anchorage' },
      { name: ['Порт-Сент-Чарльз', 'Порт-Сент-Чарльз', 'Port St Charles', 'Port St Charles', 'Port St Charles'], lat: 13.263, lon: -59.642, kind: 'harbour' },
    ],
    forecast: ['Barbados Meteorological Services', 'https://barbadosweather.org/'],
    sources: [['Barbados Port Inc. · Yacht Master’s Guide', 'https://barbadosport.com/barbados-yacht-masters-guide/']],
    notes: [
      [['Бриджтаун и Порт-Сент-Чарльз', 'Бриджтаун і Порт-Сент-Чарльз', 'Bridgetown and Port St Charles', 'Bridgetown et Port St Charles', 'Bridgetown und Port St Charles'], [
        'Портовый справочник указывает Deep Water Harbour в Бриджтауне и Port St Charles как пункты оформления. Первый подходит для остановки у столицы, второй находится севернее, у Спейтстауна. До подхода проверьте часы оформления и наличие места для вашей яхты.',
        'Портовий довідник указує Deep Water Harbour у Бриджтауні й Port St Charles як пункти оформлення. Перший зручний для зупинки біля столиці, другий розташований північніше, біля Спейтстауна. До підходу перевірте години оформлення й наявність місця для яхти.',
        'The port guide lists Bridgetown Deep Water Harbour and Port St Charles for clearance. Choose the former for the capital or the latter for Speightstown farther north. Check clearance hours and berth availability for your yacht before approaching.',
        'Le guide portuaire indique Deep Water Harbour, à Bridgetown, et Port St Charles pour les formalités. Le premier dessert la capitale, le second se trouve plus au nord, près de Speightstown. Vérifiez avant l’approche les horaires et les places disponibles pour votre bateau.',
        'Der Hafenführer nennt Deep Water Harbour in Bridgetown sowie Port St Charles für die Abfertigung. Ersterer liegt an der Hauptstadt, letzterer weiter nördlich bei Speightstown. Prüfen Sie vor der Ansteuerung die Abfertigungszeiten und die Liegeplatzverfügbarkeit.',
      ]],
      [['Карлайл-Бей и зыбь на западном берегу', 'Карлайл-Бей і брижі на західному узбережжі', 'Carlisle Bay and west-coast swell', 'Carlisle Bay et la houle sur la côte ouest', 'Carlisle Bay und Dünung an der Westküste'], [
        'Место для якорной стоянки в Карлайл-Бей уточните по портовому справочнику. Для остановок на западном берегу смотрите предупреждения о северной зыби. Условия у берега и удобство высадки на тузике могут меняться даже при умеренном ветре.',
        'Місце для якірної стоянки в Карлайл-Бей уточніть за портовим довідником. Для зупинок на західному березі перевірте попередження про північні брижі. Умови біля берега й можливість висадки з тузика можуть змінюватися навіть за помірного вітру.',
        'Use the port guide to confirm the assigned anchoring area in Carlisle Bay. For stops on the west coast, check northerly swell advisories. Conditions near shore and the ease of landing by dinghy can change even in moderate winds.',
        'Consultez le guide portuaire pour confirmer la zone de mouillage à Carlisle Bay. Sur la côte ouest, surveillez les avis de houle du nord. Même par vent modéré, les conditions près du rivage et le débarquement en annexe peuvent changer.',
        'Entnehmen Sie den ausgewiesenen Ankerbereich in Carlisle Bay dem Hafenführer. Beachten Sie an der Westküste die Warnungen vor nördlicher Dünung. Selbst bei mäßigem Wind können sich die Bedingungen am Ufer und für das Anlanden mit dem Beiboot ändern.',
      ]],
    ],
  },
};
