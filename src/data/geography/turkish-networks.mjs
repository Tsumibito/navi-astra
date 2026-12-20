export const turkishNetworks = {
  setur: {
    name: 'Setur Marinas', website: 'https://www.seturmarinas.com/', domain: 'seturmarinas.com', cover: 'coast-poi-1221',
    description: [
      'От Стамбула до Антальи у Setur есть городские марины и базы рядом с бухтами. В Гёджеке у сети два разных причала. Прежде чем заказывать трансфер, проверьте, где вас ждут — в Village Port или в Göcek Exclusive.',
      'Від Стамбула до Анталії Setur має міські марини й бази біля заток. У Геджеку мережа має дві марини. Перед замовленням трансферу з’ясуйте, де на вас чекають — у Village Port чи в Göcek Exclusive.',
      'Setur runs city marinas and cruising bases from Istanbul to Antalya. In Göcek, Village Port and Göcek Exclusive are separate marinas. Confirm which one is on your booking before arranging a transfer.',
      'D’Istanbul à Antalya, Setur exploite des ports urbains et des bases de croisière. À Göcek, Village Port et Göcek Exclusive sont deux ports distincts. Vérifiez le nom sur la réservation avant de commander le transfert.',
      'Setur betreibt Stadthäfen und Ausgangshäfen für Segeltörns von Istanbul bis Antalya. Village Port und Göcek Exclusive sind zwei verschiedene Marinas in Göcek. Prüfen Sie vor der Transferbuchung den Namen der Marina.',
    ],
  },
  istmarin: {
    name: 'İSTMARİN', website: 'https://ispark.istanbul/projeler/istanbul-tekne-parklar/', domain: 'ispark.istanbul', cover: 'coast-poi-1239',
    description: [
      'İSPARK управляет стоянками İSTMARİN в бухтах Тарабья и Истинье на европейском берегу Босфора. Тарабья расположена севернее. Перед переходом уточните у оператора возможность краткой стоянки и согласуйте с экипажем набережную для встречи.',
      'İSPARK керує стоянками İSTMARİN у бухтах Тараб’я та Істіньє на європейському березі Босфору. Тараб’я лежить північніше. Уточніть можливість короткої стоянки в оператора й погодьте з екіпажем набережну для зустрічі.',
      'İSPARK operates the İSTMARİN boat parks in Tarabya and İstinye on the European shore of the Bosphorus. Tarabya is farther north. Ask about short stays in advance and agree on the waterfront meeting point with your crew.',
      'İSPARK gère les deux sites İSTMARİN de Tarabya et d’İstinye sur la rive européenne du Bosphore. Tarabya est plus au nord. Vérifiez si une courte escale est possible et précisez le quai de rendez-vous à l’équipage.',
      'İSPARK betreibt die İSTMARİN-Liegeplätze in Tarabya und İstinye am europäischen Bosporusufer. Tarabya liegt weiter nördlich. Fragen Sie vorab nach einem Gastplatz und vereinbaren Sie mit der Crew einen Treffpunkt am richtigen Kai.',
    ],
  },
};
export const dMarinTurkey = [
  'У D-Marin три базы в Турции. Дидим удобен для маршрута вдоль Эгейского побережья, Тургутрейс находится на западе полуострова Бодрум, а Гёджек подходит для выходов по заливу Фетхие. При переходе между базами согласуйте место и услуги в каждой марине отдельно.',
  'D-Marin має три бази в Туреччині. Дідім зручний для переходів уздовж Егейського узбережжя, Тургутрейс лежить на заході півострова Бодрум, а Геджек підходить для плавання затокою Фетхіє. Узгодьте місце й послуги з кожною мариною окремо.',
  'D-Marin has three bases in Türkiye. Didim serves the Aegean coast, Turgutreis lies on the western side of the Bodrum peninsula and Göcek opens onto the Gulf of Fethiye. Confirm berths and services with each marina separately.',
  'D-Marin dispose de trois bases en Turquie. Didim dessert la côte égéenne, Turgutreis se situe à l’ouest de la péninsule de Bodrum et Göcek ouvre sur le golfe de Fethiye. Confirmez la place et les services auprès de chaque port.',
  'D-Marin hat drei Standorte in der Türkei. Didim liegt an der Ägäisküste, Turgutreis im Westen der Halbinsel Bodrum und Göcek am Golf von Fethiye. Fragen Sie Liegeplatz und Leistungen für jede Marina einzeln an.',
];
export const networkByCoastId = Object.fromEntries(Object.entries({
  'd-marin':[1210,5364,5368],
  setur:[1237,1238,1253,1263,1262,1217,1222,5501,1221,5600,1220,1219],
  istmarin:[1239,1244],
}).flatMap(([network,ids])=>ids.map(id=>['poi-'+id,network])));
