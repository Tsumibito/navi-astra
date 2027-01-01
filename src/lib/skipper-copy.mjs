import {siteLocales} from './site-locales.mjs';
const texts={
 heading:'Инструменты шкипера|Інструменти шкіпера|Skipper tools|Outils du skipper|Bordwerkzeuge',
 intro:'Перевод единиц, время перехода и расходы экипажа. Расчёты выполняются на устройстве.|Переведення одиниць, час переходу й витрати екіпажу. Обчислення виконуються на пристрої.|Convert units, estimate passage time and split costs. Calculations run on your device.|Convertissez les unités, estimez la durée de navigation et partagez les frais sur votre appareil.|Einheiten umrechnen, Fahrzeit schätzen und Kosten aufteilen. Die Berechnung erfolgt auf Ihrem Gerät.',
 speed:'Скорость и сила ветра|Швидкість і сила вітру|Speed and wind force|Vitesse et force du vent|Geschwindigkeit und Windstärke',
 distance:'Морские мили и километры|Морські милі й кілометри|Nautical miles and kilometres|Milles marins et kilomètres|Seemeilen und Kilometer',
 depth:'Глубина в метрах, футах и морских саженях|Глибина в метрах, футах і морських сажнях|Depth in metres, feet and fathoms|Profondeur en mètres, pieds et brasses|Tiefe in Metern, Fuß und Faden',
 length:'Длина яхты|Довжина яхти|Boat length|Longueur du bateau|Bootslänge',
 volume:'Литры и галлоны|Літри й галони|Litres and gallons|Litres et gallons|Liter und Gallonen',
 pressure:'Атмосферное давление|Атмосферний тиск|Atmospheric pressure|Pression atmosphérique|Luftdruck',
 temperature:'Температура|Температура|Temperature|Température|Temperatur',
 passage:'Время перехода|Час переходу|Passage time|Durée de traversée|Fahrzeit',
 fuel:'Расход и стоимость топлива|Витрата й вартість пального|Fuel and cost|Consommation et coût du carburant|Verbrauch und Kraftstoffkosten',
 budget:'Бюджет на человека|Бюджет на людину|Cost per person|Budget par personne|Kosten pro Person',
 gps:'Координаты из десятичных градусов|Координати з десяткових градусів|Convert decimal coordinates|Coordonnées en degrés décimaux à convertir|Dezimalgrad umrechnen',
 gpsFields:'Широта,Долгота|Широта,Довгота|Latitude,Longitude|Latitude,Longitude|Breite,Länge',
 fuelFields:'Моточасы,Расход,Цена|Мотогодини,Витрата,Ціна|Engine hours,Burn rate,Price|Heures moteur,Consommation,Prix|Motorstunden,Verbrauch,Preis',
 passageFields:'Путь по воде,Средняя скорость над грунтом|Шлях водою,Середня швидкість над ґрунтом|Route length,Average speed over ground|Distance par mer,Vitesse moyenne sur le fond|Seeweg,Mittlere Fahrt über Grund',
 budgetFields:'Аренда,Другие расходы,Человек|Оренда,Інші витрати,Осіб|Charter,Other costs,People|Location,Autres frais,Personnes|Charter,Weitere Kosten,Personen',
 gpsNote:'Юг и запад со знаком минус.|Південь і захід зі знаком мінус.|Use negative values for south and west.|Valeurs négatives pour le sud et l’ouest.|Süd und West mit Minuszeichen.',
 passageNote:'Без остановок, при постоянной скорости над грунтом.|Без зупинок, за сталої швидкості над ґрунтом.|Assumes constant speed over ground and no stops.|À vitesse fond constante, sans escale.|Bei konstanter Fahrt über Grund ohne Pausen.',
 depthNote:'Меняются только единицы. Проверьте ноль глубин карты и прилив отдельно.|Змінюються лише одиниці. Окремо перевірте нуль глибин карти та приплив.|Only the unit changes. Check chart datum and tide separately.|Seule l’unité change. Vérifiez séparément le zéro des cartes et la marée.|Nur Einheiten werden umgerechnet. Seekartennull und Gezeiten separat prüfen.',
 edit:'Измените любое поле|Змініть будь-яке поле|Edit any field|Modifiez une valeur|Beliebigen Wert ändern',
 copy:'Копировать|Копіювати|Copy|Copier|Kopieren',
 copied:'Скопировано|Скопійовано|Copied|Copié|Kopiert',
 error:'Проверьте значения|Перевірте значення|Check the values|Vérifiez les valeurs|Werte prüfen',
 wind:'Для ветра|Для вітру|For wind|Pour le vent|Bei Wind',
};
export function toolsCopy(locale){
 const i=siteLocales.indexOf(locale);
 return Object.fromEntries(Object.entries(texts).map(([k,v])=>[k,v.split('|')[i<0?2:i]]));
}
