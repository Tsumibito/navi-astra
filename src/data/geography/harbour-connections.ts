import type { SiteLocale } from '~/lib/site-locales.mjs';
import type { MarinaFactCopy } from './marina-verified-facts';
import { geographyHref, translatedGeographyPage } from '~/lib/localized-geography.mjs';

type Connection = { path: string; label: MarinaFactCopy };
const link = (path: string, ru: string, ua: string, en: string, fr: string, de: string): Connection =>
  ({ path, label: { ru, ua, en, fr, de } });

const connections: Record<string, readonly Connection[]> = {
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
