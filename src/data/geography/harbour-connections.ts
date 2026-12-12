import type { SiteLocale } from '~/lib/site-locales.mjs';
import type { MarinaFactCopy } from './marina-verified-facts';
import { geographyHref, translatedGeographyPage } from '~/lib/localized-geography.mjs';

type Connection = { path: string; label: MarinaFactCopy };
const link = (path: string, ru: string, ua: string, en: string, fr: string, de: string): Connection =>
  ({ path, label: { ru, ua, en, fr, de } });

const connections: Record<string, readonly Connection[]> = {
  'bergen-arrival': [link('bergen-coast/bergen-vaagen-leisure-harbour',
    'Гостевые причалы Вогена в центре Бергена', 'Гостьові причали Вогена в центрі Бергена',
    'Visitor berths in Vågen, central Bergen', 'Les quais visiteurs du Vågen, au centre de Bergen', 'Gastliegeplätze im Vågen, mitten in Bergen')],
  'colonia-sant-jordi-ashore': [link('mallorca/cabrera',
    'Кабрера на своей яхте: разрешение и гостевые буи', 'Кабрера на власній яхті: дозвіл і гостьові буї',
    'Visit Cabrera by yacht: permits and visitor buoys', 'Cabrera en voilier : autorisation et bouées visiteurs', 'Mit der Yacht nach Cabrera: Genehmigung und Gästebojen')],
  'country-italy': [link('calabria-coast/tropea',
    'Тирренское побережье Калабрии: стоянка в Тропее', 'Тірренське узбережжя Калабрії: стоянка в Тропеї',
    'Calabria’s Tyrrhenian coast: berthing at Tropea', 'Côte tyrrhénienne de Calabre : escale à Tropea', 'Kalabriens Tyrrhenische Küste: Liegeplätze in Tropea')],
  'country-denmark': [
    link('denmark/ronne', 'Борнхольм: гостевая гавань Рённе', 'Борнгольм: гостьова гавань Ренне',
      'Bornholm: Rønne’s visitors’ harbour', 'Bornholm : port de plaisance de Rønne', 'Bornholm: der Gästehafen von Rønne'),
    link('denmark/skagen', 'Северная Ютландия: порт Скаген', 'Північна Ютландія: порт Скаген',
      'Northern Jutland: Skagen Harbour', 'Jutland du Nord : port de Skagen', 'Nordjütland: Hafen Skagen'),
  ],
  'country-france': [link('finistere-north-coast/locquirec',
    'Северный Финистер: приливная стоянка в Локиреке', 'Північний Фіністер: припливна стоянка в Локіреку',
    'North Finistère: tidal harbour at Locquirec', 'Finistère nord : escale à marée à Locquirec', 'Nord-Finistère: der Tidehafen von Locquirec')],
  'country-germany': [link('flensburg-fjord/sonwik-yachthafen-flensburg',
    'Фленсбург: смена экипажа через марину Sonwik', 'Фленсбург: зміна екіпажу через марину Sonwik',
    'Crew change in Flensburg: Sonwik Yacht Harbour', 'Relève d’équipage à Flensbourg : marina de Sonwik', 'Crewwechsel in Flensburg: Yachthafen Sonwik')],
  'country-norway': [
    link('stavanger-coast/boreviga-guest-harbour', 'Ставангер: гостевая гавань Børevigå', 'Ставангер: гостьова гавань Børevigå',
      'Stavanger: Børevigå Guest Harbour', 'Stavanger : port d’escale de Børevigå', 'Stavanger: Gästehafen Børevigå'),
    link('sunnmore-coast/alesund-brosundet-guest-marina', 'Олесунн: гостевые причалы в Бросуннете', 'Олесунн: гостьові причали в Бросуннеті',
      'Ålesund: visitor berths in Brosundet', 'Ålesund : quais visiteurs dans le Brosundet', 'Ålesund: Gastliegeplätze im Brosundet'),
    link('troms-coast/tromso-guest-marina', 'Север Норвегии: гостевая марина Тромсё', 'Північ Норвегії: гостьова марина Тромсе',
      'Northern Norway: Tromsø Guest Marina', 'Nord de la Norvège : port de plaisance de Tromsø', 'Nordnorwegen: Gästehafen Tromsø'),
  ],
  'coast-aegean-sea-greece': [
    link('dodecanese-yacht-marinas/kos-marina', 'Додеканес: Кос-Марина и её отличие от старого порта', 'Додеканес: Кос-Марина та її відмінність від старого порту',
      'Dodecanese: Kos Marina and the Old Harbour', 'Dodécanèse : la marina de Kos et le vieux port', 'Dodekanes: Kos Marina und der alte Hafen'),
    link('sporades-marinas/skiathos-port', 'Спорады: смена экипажа в городском порту Скиатоса', 'Споради: зміна екіпажу в міському порту Скіатоса',
      'Sporades: crew transfers at Skiathos town port', 'Sporades : relève d’équipage au port de Skiathos', 'Sporaden: Crewwechsel im Stadthafen von Skiathos'),
  ],
  'coast-adriatic-sea-albania': [link('countries/albania',
    'Все яхтенные районы Албании: Адриатика и Ионическое море', 'Усі яхтові райони Албанії: Адріатика та Іонічне море',
    'Sailing in Albania: compare the Adriatic and Ionian coasts', 'Naviguer en Albanie : comparer les côtes adriatique et ionienne', 'Segeln in Albanien: Adria- und Ionische Küste im Vergleich')],
  'coast-caribbean-cuba': [link('countries/cuba',
    'Яхтенные районы Кубы: в том числе Сьенфуэгос и Кайо-Ларго', 'Яхтові райони Куби: зокрема Сьєнфуегос і Кайо-Ларго',
    'Cuba sailing areas, including Cienfuegos and Cayo Largo', 'Zones de navigation à Cuba, dont Cienfuegos et Cayo Largo', 'Segelreviere auf Kuba, darunter Cienfuegos und Cayo Largo')],
  'coast-red-sea-egypt': [link('countries/egypt',
    'Яхтенные районы Египта: Красное и Средиземное моря', 'Яхтові райони Єгипту: Червоне та Середземне моря',
    'Sailing in Egypt: Red Sea and Mediterranean coasts', 'Naviguer en Égypte : mer Rouge et côte méditerranéenne', 'Segeln in Ägypten: Rotes Meer und Mittelmeerküste')],
  'coast-andaman-malaysia': [link('countries/malaysia',
    'Яхтенные районы Малайзии: Лангкави и другие акватории', 'Яхтові райони Малайзії: Лангкаві та інші акваторії',
    'Malaysia’s cruising areas around Langkawi and beyond', 'Bassins de navigation en Malaisie, de Langkawi aux autres côtes', 'Malaysias Segelreviere rund um Langkawi und darüber hinaus')],
  'coast-european-atlantic-morocco': [link('countries/morocco',
    'Все яхтенные районы Марокко: Атлантика и Средиземное море', 'Усі яхтові райони Марокко: Атлантика й Середземне море',
    'Sailing in Morocco: compare the Atlantic and Mediterranean coasts', 'Naviguer au Maroc : comparer les côtes atlantique et méditerranéenne', 'Segeln in Marokko: Atlantik- und Mittelmeerküste im Vergleich')],
  'coast-western-caribbean-panama': [link('countries/panama',
    'Яхтенные районы Панамы по обе стороны канала', 'Яхтові райони Панами по обидва боки каналу',
    'Panama’s cruising areas on both sides of the canal', 'Zones de navigation au Panama, des deux côtés du canal', 'Panamas Segelreviere auf beiden Seiten des Kanals')],
  'coast-south-atlantic-south-africa': [link('countries/south-africa',
    'Яхтенные районы ЮАР: Атлантика и Индийский океан', 'Яхтові райони ПАР: Атлантика й Індійський океан',
    'Sailing in South Africa: Atlantic and Indian Ocean coasts', 'Naviguer en Afrique du Sud : côtes atlantique et de l’océan Indien', 'Segeln in Südafrika: Küsten am Atlantik und am Indischen Ozean')],
  'wailoa-small-boat-harbor': [link('transport/hilo-airport',
    'Смена экипажа на восточном берегу · аэропорт Хило', 'Зміна екіпажу на східному березі · аеропорт Гіло',
    'East-coast crew change · Hilo Airport', 'Relève d’équipage sur la côte est · aéroport de Hilo', 'Crewwechsel an der Ostküste · Flughafen Hilo')],
  'nice-cote-d-azur': [link('transport/nice-saint-augustin',
    'Пересадка на поезд вдоль побережья · Nice Saint-Augustin', 'Пересадка на потяг уздовж узбережжя · Nice Saint-Augustin',
    'Coastal train transfer · Nice Saint-Augustin', 'Correspondance vers le train côtier · Nice Saint-Augustin', 'Umstieg zum Küstenzug · Nice Saint-Augustin')],
  'marseille-provence': [
    link('transport/marseille-gare-routiere', 'Шаттл из аэропорта · автовокзал Сен-Шарль', 'Шатл з аеропорту · автовокзал Сен-Шарль',
      'Airport shuttle stop · Saint-Charles bus station', 'Arrêt de la navette aéroport · gare routière Saint-Charles', 'Flughafenbus · Busbahnhof Saint-Charles'),
    link('transport/marseille-saint-charles', 'Дальше по железной дороге · вокзал Сен-Шарль', 'Далі залізницею · вокзал Сен-Шарль',
      'Onward trains · Marseille Saint-Charles', 'Correspondances ferroviaires · Marseille Saint-Charles', 'Weiterfahrt per Zug · Marseille Saint-Charles'),
  ],
  'le-tinduff': [link('brest-crozon-iroise/le-faou-port',
    'Дальше вглубь Брестского рейда · приливный порт Ле-Фау', 'Далі вглиб Брестського рейду · припливний порт Ле-Фау',
    'Further into the Brest roadstead · tidal port of Le Faou', 'Au fond de la rade de Brest · port à marée du Faou', 'Weiter in die Reede von Brest · Tidehafen Le Faou')],
  'port-la-foret': [link('south-finistere-cornouaille/saint-nicolas-glenan',
    'Выход к островам Гленан · Сен-Никола и условия высадки', 'Вихід до островів Гленан · Сен-Нікола й умови висадки',
    'Day trip to the Glénan islands · Saint-Nicolas landing', 'Sortie aux Glénan · débarquer à Saint-Nicolas', 'Ausflug zu den Glénan-Inseln · Anlanden auf Saint-Nicolas')],
  'portimao': [link('atlantic-portugal/sines',
    'Переход на западное побережье · стоянка в Синише', 'Перехід на західне узбережжя · стоянка в Сінеші',
    'Onward to Portugal’s west coast · berthing at Sines', 'Vers la côte ouest du Portugal · escale à Sines', 'Weiter an Portugals Westküste · Liegeplatz in Sines')],
  'greystones-harbour-marina': [link('ireland-east-coast/arklow-marina',
    'Следующая остановка к югу · условия захода в Арклоу', 'Наступна зупинка на південь · умови заходу в Арклоу',
    'Next stop south · access and berths at Arklow', 'Escale plus au sud · accès au port d’Arklow', 'Nächster Stopp Richtung Süden · Zufahrt nach Arklow')],
  'malahide-marina': [link('ireland-east-coast/carlingford-marina',
    'Переход к северу · стоянка в Карлингфорд-Лох', 'Перехід на північ · стоянка в Карлінгфорд-Лох',
    'Continue north · berthing in Carlingford Lough', 'En remontant vers le nord · escale à Carlingford Lough', 'Weiter nach Norden · Liegeplätze im Carlingford Lough')],
  'squalicum-harbor': [link('san-juan-islands-sailing/blaine-harbor-marina',
    'К границе с Канадой · марина Блейн', 'До кордону з Канадою · марина Блейн',
    'Towards the Canadian border · Blaine Harbor Marina', 'Vers la frontière canadienne · marina de Blaine', 'Richtung kanadische Grenze · Blaine Harbor Marina')],
  'port-of-bandon-marina': [link('oregon-coast-sailing/brookings-harbor-port',
    'Южнее по берегу Орегона · Брукингс и условия входа', 'Далі на південь берегом Орегону · Брукінгс і умови входу',
    'Further down the Oregon coast · Brookings and its entrance', 'Plus au sud sur la côte de l’Oregon · accès à Brookings', 'Weiter südlich an Oregons Küste · Einfahrt nach Brookings')],
  'alimos': [link('transport/alimos-1st-kalamaki',
    'Из аэропорта к марине · остановка 1st Kalamaki', 'З аеропорту до марини · зупинка 1st Kalamaki',
    'From the airport to Alimos Marina · 1st Kalamaki stop', 'De l’aéroport à la marina d’Alimos · arrêt 1st Kalamaki', 'Vom Flughafen zur Marina Alimos · Haltestelle 1st Kalamaki')],
};

export function harbourConnections(id: string, path: string, locale: SiteLocale) {
  const language = translatedGeographyPage(path)?.locale as 'fr' | 'de' | undefined;
  return (connections[id] ?? []).flatMap(({ path: target, label }) => {
    const source = `/${locale}/sailing-regions/${target}/`;
    const href = language ? geographyHref(source, language) : source;
    return language && !href.startsWith(`/${language}/`) ? [] : [{ href, label: label[language ?? locale] }];
  });
}
