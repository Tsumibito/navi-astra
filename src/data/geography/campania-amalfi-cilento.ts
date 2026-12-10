import { amalfiPorts } from './campania-amalfi-ports';
import { cilentoPorts } from './campania-cilento-ports';
import { campaniaPorts, campanella, cilentoPark, ferries } from './campania-common';
import { buildHarbours, buildMarinaContacts, t } from './italian-port-format';
import type { WorldGuide } from './world-sailing';

const ports = { ...amalfiPorts, ...cilentoPorts };
export const amalfiCilentoHarbours = buildHarbours(ports);
export const amalfiCilentoContacts = buildMarinaContacts(ports);

const forecast = ['Aeronautica Militare · METEOMAR','https://www.meteoam.it/it/meteomar'] satisfies WorldGuide['forecast'];
const keyStops = ['positano','amalfi','salerno','marina-d-arechi','agropoli','palinuro','marina-di-camerota','sapri'] as const;
export const amalfiCilentoGuide = {
  country: t('Италия · Кампания','Італія · Кампанія','Italy · Campania'),
  title: t('Амальфи, Салерно и Чиленто на яхте','Амальфі, Салерно й Чіленто на яхті','Sailing the Amalfi Coast, Salerno and Cilento'),
  lead: t('Где ночевать у причала или на буе, как встретить экипаж в Салерно и какие гавани выбрать дальше к Палинуро, Камероте и Сапри.', 'Де ночувати біля причалу чи на буї, як зустріти екіпаж у Салерно і які гавані обрати далі до Палінуро, Камероти й Сапрі.', 'Compare berths and moorings, meet your crew in Salerno and choose stops south towards Palinuro, Camerota and Sapri.'),
  cover: 'amalfi-cilento-amalfi',
  shorePhoto: 'amalfi-cilento-agropoli',
  places: keyStops.map(id => ({ id, name: ports[id].name, note: ports[id].lead, point: ports[id].point })),
  plans: [
    [t('Амальфитанский берег','Амальфійське узбережжя','Amalfi Coast'),
      t('У Позитано бронируют буй и отдельно согласуют высадку. Праяно удобно рассматривать для короткого выхода на берег по погоде. Когда нужна подтверждённая ночёвка у причала, заранее запрашивайте место в Амальфи или Майори.', 'Біля Позітано бронюють буй і окремо погоджують висадку. Праяно можна розглянути для короткого виходу на берег за погодою. Коли потрібна підтверджена ночівля біля причалу, завчасно запитуйте місце в Амальфі чи Майорі.', 'Book a mooring and arrange a shore transfer at Positano. Consider Praiano for a short landing in settled weather. For a confirmed overnight berth, contact Amalfi or Maiori ahead.')],
    [t('Смена экипажа в Салерно','Зміна екіпажу в Салерно','Crew changes in Salerno'),
      t('Масуччо удобен, когда кто-то приезжает поездом и вам подходит городской причал. Марина-д’Арекки находится восточнее и удобна для заранее согласованного обслуживания яхты. Отправьте участникам название марины и вход к понтону.', 'Масуччо зручний, коли хтось приїжджає потягом і вам підходить міський причал. Марина-д’Ареккі розташована східніше й зручна для завчасно погодженого обслуговування яхти. Надішліть учасникам назву марини й вхід до понтона.', 'Masuccio works for crew arriving by train if the city harbour can fit the boat. Marina d’Arechi lies east of town and works for prearranged yacht services. Send arriving crew the marina name and pontoon entrance.')],
    [t('Вдоль Чиленто к Сапри','Уздовж Чіленто до Сапрі','Along Cilento to Sapri'),
      t('Агрополи подходит для короткой остановки у старого города и поездки в Пестум. Дальше сравните Акчароли, Палинуро и Камероту по прогнозу и подтверждённым местам. У Ликозы и Инфрески проверьте границы охраняемых зон.', 'Агрополі підходить для короткої зупинки біля старого міста й поїздки до Пестума. Далі порівняйте Акчаролі, Палінуро й Камероту за прогнозом і підтвердженими місцями. Біля Лікози та Інфрескі перевірте межі охоронних зон.', 'Agropoli works for an old-town stop and a trip to Paestum. Farther south, compare Acciaroli, Palinuro and Camerota by forecast and berth availability. Check protected area limits at Licosa and Infreschi.')],
  ],
  season: [
    [t('Весна и осень','Весна й осінь','Spring and autumn'), t('На открытых береговых остановок учитывайте волну после смены ветра. Заранее подтвердите работу буёв, тендеров и пассажирских рейсов.', 'На відкритих берегових зупинках враховуйте хвилі після зміни вітру. Завчасно підтвердьте роботу буїв, тендерів і пасажирських рейсів.', 'Allow for residual swell at exposed shore stops. Confirm that moorings, shore tenders and ferries are operating.')],
    [t('Лето','Літо','Summer'), t('На выходные запрашивайте места заранее. У Позитано, Амальфи и Салерно оставляйте время на пассажирское движение.', 'На вихідні запитуйте місця завчасно. Біля Позітано, Амальфі й Салерно залишайте час на пасажирський рух.', 'Request weekend berths in advance. Allow for passenger traffic off Positano, Amalfi and Salerno.')],
  ],
  charter: [[t('Приёмка яхты в заливе Салерно','Приймання яхти в затоці Салерно','Yacht handover in the Gulf of Salerno'), t('Уточняйте базу у оператора по адресу и номеру понтона. Если финиш в Салерно, оставьте резерв на обратный переход из Чиленто и отдельно согласуйте время возврата.', 'Уточнюйте базу в оператора за адресою й номером понтона. Якщо фініш у Салерно, залиште резерв на зворотний перехід із Чіленто й окремо погодьте час повернення.', 'Confirm the base address and pontoon with your operator. If finishing in Salerno, leave time for the return from Cilento and confirm your handback slot.')]],
  shore: [[t('Амальфи, Четара и Агрополи','Амальфі, Четара й Агрополі','Amalfi, Cetara and Agropoli'), t('На короткую остановку подойдут Дуомо в Амальфи, анчоусы в Четаре или подъём к замку Агрополи. Пестум и Велия требуют отдельной поездки.', 'Для короткої зупинки підійде Дуомо в Амальфі, анчоуси в Четарі або підйом до замку Агрополі. Пестум і Велія потребують окремої поїздки.', 'For a quick shore visit, pick Amalfi’s Duomo, anchovies in Cetara or the climb to Agropoli’s castle. Set aside separate trips for Paestum and Velia.')]],
  forecast,
  sources: [forecast,campaniaPorts,campanella,cilentoPark,ferries],
} satisfies WorldGuide;
