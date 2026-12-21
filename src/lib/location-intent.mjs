import { searchIntent } from './search-intent.mjs';

// Each promise must correspond to a section rendered on this guide.
const tasks = {
  buoy: ['швартовные буи и карта бухты','швартовні буї та карта бухти','mooring buoys and bay map','bouées et carte de la baie','Festmacherbojen und Karte der Bucht'],
  berth: ['контакты, карта и погода','контакти, карта й погода','marina contacts, map and weather','contact, carte et météo','Kontakt, Karte und Wetter'],
  harbour: ['гавань, карта и погода','гавань, карта й погода','harbour map and weather','plan du port et météo','Hafenkarte und Wetter'],
  marina: ['морская карта и погода','морська карта й погода','nautical chart and weather','carte marine et météo','Seekarte und Wetter'],
  anchorage: ['бухта на карте и условия стоянки','бухта на карті й умови стоянки','bay map and anchoring checks','carte et conditions de mouillage','Bucht und Ankerplanung'],
  sight: ['как добраться и где оставить яхту','як дістатися й де залишити яхту','access and nearby harbours','accès et ports à proximité','Anreise und Häfen in der Nähe'],
  jetty: ['причал и высадка на берег','причал і висадка на берег','pier and shore access','ponton et accès à terre','Anleger und Landgang'],
  rail: ['от станции до марины','від станції до марини','station and nearby marinas','de la gare au port','vom Bahnhof zum Hafen'],
  airport: ['из аэропорта к яхте','з аеропорту до яхти','airport transfers to marinas','de l’aéroport au port','vom Flughafen zur Marina'],
};
export function locationIntent(route, place, area, hasContact) {
  const language = ['ru','ua','en','fr','de'].indexOf(route.split('/')[1]);
  const task = hasContact && place.kind === 'marina' ? 'berth' : place.kind;
  const subject = tasks[task][language];
  const override = searchIntent(route);
  const qualifier = ['Akvaryum Koyu','Tuzla Koyu'].includes(place.name) ? ', ' + area.split(' · ')[0] : '';
  const title = place.name + qualifier + ' — ' + subject;
  const lead = place.copy[language].trim();
  const extras = {
    marina: ['Координаты и морская карта','Координати й морська карта','Coordinates and nautical chart','Coordonnées et carte marine','Koordinaten und Seekarte'],
    berth: ['Карта и контакты марины','Карта й контакти марини','Marina map and contacts','Plan et contact du port','Hafenplan und Kontakt'],
  }[task]?.[language];
  const named = lead.startsWith(place.name + ' ');
  const prefix = named ? [extras, area] : [place.name, extras ?? area];
  const description = named && !extras
    ? lead + ' · ' + area
    : prefix.join(' · ') + '. ' + lead;
  const trimmed = description.length > 170 ? description.slice(0,164).replace(/\s+\S*$/, '').replace(/[.,]+$/,'')+'…' : description;
  return { task, title:override?.title ?? title, description:override?.description ?? trimmed, lead };
}
