import { sources, type GuideId, type MapView, type PilotLocale } from './saronic-guide';
import type { Entry } from './saronic-region-copy';

type PlaceId = Exclude<GuideId, 'gulf' | 'route'>;
interface PlaceCopy {
  title: string;
  lead: string;
  sections: [heading: string, entries: Entry[]][];
}
const place = (title: string, lead: string, ...sections: PlaceCopy['sections']): PlaceCopy => ({title,lead,sections});
export const placeMaps: Partial<Record<PlaceId, MapView>> = { alimos:'alimos', athens:'athens', ath:'athens', aegina:'aegina', poros:'poros', hydra:'hydra' };
export const placeLinks: Record<PlaceId, GuideId[]> = {
  alimos:['ath','gulf','route'], athens:['ath','alimos','gulf'], ath:['alimos','athens','route'],
  aegina:['route','poros','sights','restaurants'], poros:['route','aegina','hydra','restaurants'], hydra:['route','poros','sights','restaurants'],
  sights:['aegina','poros','hydra','restaurants'], restaurants:['aegina','poros','hydra','sights'],
};
const dreamYachtBase = 'https://www.dreamyachtcharter.com/wp-content/uploads/nausys/base_documents/472231/AthensAlimos_Greece_EN-69be4accc2482-Athens.pdf';
const sailGreeceBase = 'https://www.sailgreece.gr/our-base-in-alimos-marina.html';
export const placeSources: Record<PlaceId,[name:string,href:string][]> = {
  alimos:[['Alimos Marina',sources.alimos],['Alimos Marina · Operating regulations', 'https://alimos-marina.gr/wp-content/uploads/2026/02/19.02.26-Special-Operating-FEK-ENG-.docx.pdf#page=5'],['Alimos Marina · Access',sources.alimosAccess],['Marina office',sources.contact],['Marina plan',sources.alimosPlan],['OASA',sources.bus],['Dream Yacht Worldwide · Athens Alimos base',dreamYachtBase],['Sail Greece · Alimos base',sailGreeceBase]],
  athens:[['This is Athens',sources.athens],['Acropolis Museum',sources.acropolis],['Athens Airport',sources.ath]], ath:[['AIA',sources.ath],['OASA',sources.bus],['Alimos Marina',sources.alimosAccess]],
  aegina:[['Visit Greece',sources.aegina],['Perdika and Portes',sources.perdika],['Sail Greece Guide',sources.aeginaHarbour]], poros:[['This is Athens',sources.poros],['Greek Sails',sources.porosAccess],['Imray',sources.routePoros]],
  hydra:[['Visit Greece',sources.hydra],['Municipality of Hydra',sources.hydraMuseum],['Harbourmaps',sources.hydraHarbour],['Sailing Choices',sources.hydraPilot],['Hellenic Seaways',sources.hydraFerry]],
  sights:[['Visit Greece · Aegina',sources.aegina],['This is Athens · Poros',sources.poros],['Municipality of Hydra',sources.hydraMuseum],['Argolis Culture',sources.epidavros]],
  restaurants:[['This is Athens · Aegina',sources.aeginaFood],['Nontas · Perdika',sources.perdikaFood],['This is Athens · Poros',sources.poros],['Kodylenia · Kamini',sources.hydraFood]],
};

export const placeCopy: Record<PilotLocale,Record<PlaceId,PlaceCopy>> = {
 ru:{
  alimos:place('Марина Алимос','Афинская база для старта в Саронический залив. Как доехать из аэропорта, найти своего оператора и собрать экипаж перед выходом.',
   ['Как добраться и где встретиться',[
    ['Из аэропорта ATH','Экспресс X96 в сторону Пирея проходит через остановку 1st Kalamaki у марины. Перед поездкой проверьте остановку и время на сайте OASA. Такси заказывайте к нужному входу или пирсу.','ath'],
    ['Из Афин или Пирея','У главного входа есть трамвайная остановка Pikrodafni. Уточните пересадку по текущей схеме. Марину также называют Kalamaki, но одноимённая станция метро не находится у причалов.',sources.alimosAccess],
    ['Пирс и поздний прилёт','На схеме марины найдите свой пирс, офис и остановку автобуса. Перешлите экипажу номер пирса и геометку до вылета. Для позднего прилёта оставьте контакт того, кто уже на лодке.',sources.alimosPlan]]],
   ['Где встречает оператор',[
    ['Dream Yacht Worldwide','Регистрация в офисах A04 и A05. Яхты стоят у пирса № 3. Сначала отметьтесь в офисе и дождитесь подтверждения, что яхта готова.'],
    ['Sail Greece','База и флот находятся у пирса № 6. Перед выездом сверьте точку встречи и номер места с инструкцией к брони.']]],
   ['Перед выходом',[
    ['Снабжение','Разделите закупку и приёмку яхты. Пусть у покупающего будет номер пирса, а у принимающего — список экипажа и время возвращения. Для первого вечера удобно заранее решить вопрос с едой и водой.','restaurants'],
    ['Инфраструктура и связь','В марине есть вода, береговое питание и заправка. Канал связи — УКВ 71. Душевые на пирсах 4 и 7 с контролем доступа. При приёмке уточните, где получить код и как организовать заправку к сроку возврата.',sources.alimos],
    ['Если выход переносится','Останьтесь у базы и начните с короткого перехода на следующий день. Если сдача назначена рано, обсудите заправку и возврат накануне.','route']]]),
  athens:place('Афины перед яхтенным маршрутом','Где провести первую ночь, как попасть к причалам и что посмотреть, если до приёмки яхты есть несколько часов.',
   ['Три точки на разных берегах Аттики',[
    ['Центр Афин','Удобен, если экипаж прилетает разными рейсами и хочет провести вечер в городе. На утро оставьте отдельное время на дорогу к своему пирсу.','ath'],
    ['Алимос','База на афинском побережье. Если цель — первая неделя через Эгину и Порос, начните с логистики этой марины.','alimos'],
    ['Пирей и Лаврион','Пирей удобен для паромов, а Лаврион — отдельная база на востоке Аттики. Уточняйте точное название марины у оператора.','ath']]],
   ['Что успеть до приёмки',[
    ['Акрополь и музей','Вход на холм Акрополя и вход в музей на улице Дионисиу Ареопагиту находятся в разных местах. Если до приёмки яхты всего несколько часов, выберите что-то одно и заложите время на дорогу до причала.',sources.acropolis],
    ['Афинская Ривьера','Если хочется остаться у воды, посмотрите маршрут от культурного центра Ставроса Ниархоса к набережной Флисвоса. Дальше заложите время на дорогу до Алимоса.',sources.athens]]]),
  ath:place('Из аэропорта Афин до яхтенной базы','Как из ATH доехать до Алимоса, Афин, Пирея или Лавриона. Выберите точный причал до того, как делить экипаж по машинам.',
   ['Выбрать транспорт',[
    ['Алимос · X96','В аэропорту садитесь на X96 в сторону Пирея и выходите на 1st Kalamaki. На обратном пути садитесь в сторону аэропорта. Для такси возьмите геометку входа или пирса от оператора.','alimos'],
    ['Центр Афин · метро 3 или X95','Метро линии 3 и X95 подходят для поездки в город. Посмотрите, какая станция или остановка ближе к месту ночёвки.','athens'],
    ['Пирей · X96 или метро 3','Уточните ворота парома или конечную точку на набережной. До разных причалов от остановки может быть разный путь.',sources.ath],
    ['Лаврион · пересадка в Маркопуло','Ищите региональный автобус KTEL на внешней полосе у выхода 5 зоны прилёта. В Маркопуло нужна пересадка в сторону Лавриона. Если берёте такси, укажите, куда именно ехать — в марину или к паромным воротам.',sources.ath]]],
   ['Если рейсы прилетают в разное время',[
    ['Одна точка встречи','Отправьте экипажу название марины и координаты офиса или пирса. Выберите человека, который останется на связи, пока остальные забирают багаж.'],
    ['Поздний рейс и обратный вылет','Проверьте ночной вариант и пометьте багаж, который должен попасть на лодку первым. При раннем обратном вылете оставьте время на дорогу и сдачу яхты.']]]),
  aegina:place('Эгина: порты и поездки по острову','Городской порт для первого вечера, Пердика для ужина у воды и поездка к храму Афайи на восток острова.',
   ['Где остановиться',[
    ['Город Эгина','Порт и рынок рядом. Это удобная точка для снабжения и прогулки по городу. Уточняйте, где принимают гостевые яхты, особенно в выходные.','route'],
    ['Пердика','Рыбацкая гавань на юго-западе с тавернами у воды. Планируйте как отдельную остановку и заранее обсуждайте с экипажем запасной вариант.',sources.perdika],
    ['Агия-Марина и Сувала','Две разные части острова: восточный берег рядом с Афайей и северная Сувала. Уточняйте возможности стоянки под прогноз и осадку.',sources.aegina]]],
   ['На берегу',[
    ['Колона от городского порта','Если есть только час на берегу, идите к археологической зоне Колона к северу от гавани. Там сохранилась колонна храма Аполлона. Рядом археологический музей.',sources.aeginaFood],
    ['Храм Афайи','На несколько часов сойдите с яхты и отправьтесь на восток острова. Храм стоит на холме над Агия-Мариной. Если хотите совместить его с пляжем, заложите отдельное время на оба места.','sights'],
    ['Рынок, фисташки и ужин','В городе удобно пополнить запасы и купить фисташки. Для ужина у воды рассмотрите Пердику, если она подходит по маршруту.','restaurants']]]),
  poros:place('Порос: гавань, город и Галатас','Как провести день у пролива: набережная, часовая башня, короткая поездка на Пелопоннес и время в запасе для продолжения маршрута.',
   ['Где зайти и сколько оставить времени',[
    ['Городская набережная','Удобна для береговой прогулки и снабжения. Уточняйте места у причала и учитывайте соседство паромного движения.',sources.porosAccess],
    ['Западный вход и Неорио','На обзорном маршруте используем западный вход. Если рассматриваете другой проход, заранее сверьте осадку, актуальную карту и лоцию. Неорио подходит для отдельной береговой остановки.','route']]],
   ['Что посмотреть и где поесть',[
    ['Часовая башня','Начните подъём от библиотеки Хадзопулиоса у набережной. Наверху видны пролив и Галатас. Спуститесь через площадь Агиос-Георгиос, чтобы вернуться к воде другой дорогой.','sights'],
    ['Галатас и набережная','Галатас на берегу Пелопоннеса находится напротив. Если остаётесь на Поросе, ужин можно совместить с прогулкой по набережной.','restaurants']]]),
  hydra:place('Идра: порт и прогулка к Каминии','Каменные дома вокруг гавани, морской музей и береговая тропа. Как включить остров в неделю и сохранить время на длинный переход обратно.',
   ['Гавань и запасной план',[
    ['Порт Идры','В небольшой гавани одновременно работают паромы, водные такси и местные суда. Места у набережной быстро заполняются. Проверьте обстановку до выхода с Пороса и заранее выберите план на случай полной гавани.',sources.hydraPilot],
    ['На Идру с Пороса без яхты','Если яхта остаётся у причала на Поросе, Идру можно посмотреть с пассажирского парома. Сверьте рейсы туда и обратно на один день, особенно последний обратный рейс.',sources.hydraFerry],
    ['Возвращение в Алимос','Проверяйте погоду и время на самый длинный участок до того, как добавить Идру в недельный маршрут. Можно оставить остров на другую поездку.','route']]],
   ['От музея к Каминии',[
    ['Исторический архив и музей','Музей находится у порта. Начните с него или просто пройдитесь вокруг гавани и посмотрите на каменные капитанские дома.',sources.hydraMuseum],
    ['Каминия и Влихос','От порта двигайтесь вдоль берега в сторону Спилии и дальше к рыбацкой гавани Каминии. Там удобно развернуться для короткой прогулки. Для выхода до Влихоса оставьте ещё время на обратную дорогу.','restaurants']]]),
  sights:place('Что посмотреть в Сароническом заливе','Остановки на Эгине, Поросе и Идре, которые можно вписать между переходами. Сначала выберите, сколько времени проведёте на берегу.',
   ['Прогулка от причала',[
    ['Порос · часовая башня','Поднимитесь от библиотеки Хадзопулиоса у набережной. С башни видно, как город и Галатас стоят друг напротив друга по сторонам узкого пролива.','poros',['poros-clock']],['Идра · гавань и Морской музей','Начните с Исторического архива у порта. В музее есть морская коллекция. После него пройдитесь вокруг гавани мимо каменных особняков или продолжите по берегу до Каминии.','hydra',['hydra-harbour']],
    ['Палеа-Эпидаврос · Малый театр','От парковки у гавани до Малого театра около десяти минут пешком. Удобно совместить с остановкой в порту. Расписание спектаклей и условия входа проверьте перед визитом.',sources.epidavrosLittle,['epidavros-little']]]],
   ['Отдельная поездка',[
    ['Эгина · храм Афайи','Дорический храм стоит на холме над восточным берегом Эгины. Если идёте с городских причалов, проверьте дорогу туда и обратно. При хорошей погоде можно добавить Агия-Марину.','aegina',['aphaia']],['Афины · Акрополь','Если до приёмки яхты есть полдня, выберите подъём к Парфенону или музей у южного склона. Время на переезд к пирсу считайте отдельно.','athens',['acropolis']],
    ['Эпидавр · Большой театр и святилище','Большой театр входит в археологический комплекс святилища Асклепия в глубине полуострова. Из Палеа-Эпидавроса нужен отдельный выезд. Выделите время на театр и руины святилища.',sources.epidavros,['epidavros-theatre']]]]),
  restaurants:place('Где поесть у портов Саронического залива','Рынок, таверны и точки для ужина в шаговой доступности от яхтенного маршрута. Режим работы конкретного места проверьте на день визита.',
   ['Выбрать по остановке',[
    ['Город Эгина · рынок и мезе','Крытый рыбный рынок рядом с набережной. У него городской гид отмечает Geladakis и Skotadis, куда можно зайти после закупки. Там же ищите местные фисташки.',sources.aeginaFood],
    ['Пердика · рыба у гавани','Если стоите в Пердике, Nontas находится у порта. Из города Эгина это отдельная поездка.',sources.perdikaFood],
    ['Порос · ужин у набережной','Официальный гид Афин упоминает Poseidon Taverna в городе и Taverna Petros в бухте. Сверьте адрес, время и наличие места перед прогулкой.',sources.poros],
    ['Идра · порт или Каминия','У главного порта можно поужинать рядом с яхтой. Для вечера с прогулкой по берегу есть Kodylenia’s над гаванью Каминии. Оставьте время вернуться пешком.',sources.hydraFood],
    ['Алимос · еда в день приёмки','Выберите, кто закупает продукты, пока остальные принимают лодку. Для позднего прилёта удобнее заранее договориться о встрече и первой еде у марины.','alimos']]]),
 },
 ua:{
  alimos:place('Марина Алімос','Афінська база для виходу в Саронічну затоку. Як дістатися з аеропорту, знайти свого оператора й зібрати екіпаж.',
   ['Як дістатися і де зустрітися',[
    ['З аеропорту ATH','Експрес X96 у напрямку Пірея проходить через зупинку 1st Kalamaki біля марини. Перевірте зупинку й час на сайті OASA. Таксі замовляйте до потрібного входу або пірса.','ath'],
    ['З Афін або Пірея','Біля головного входу є трамвайна зупинка Pikrodafni. Звірте пересадку за чинною схемою. Марину також називають Kalamaki, але однойменна станція метро розташована окремо від причалів.',sources.alimosAccess],
    ['Пірс і пізній приліт','На схемі марини знайдіть свій пірс, офіс і зупинку автобуса. Надішліть екіпажу номер пірса й геомітку до вильоту. Для пізнього рейсу залиште контакт того, хто вже на яхті.',sources.alimosPlan]]],
   ['Де зустрічає оператор',[
    ['Dream Yacht Worldwide','Реєстрація в офісах A04 і A05. Яхти стоять біля пірса № 3. Спершу відмітьтеся в офісі й дочекайтеся підтвердження, що яхта готова.'],
    ['Sail Greece','База й флот розташовані біля пірса № 6. Перед виїздом звірте місце зустрічі й номер місця стоянки з інструкцією до бронювання.']]],
   ['Перед виходом',[
    ['Провізія','Розподіліть закупівлю й приймання яхти. Перешліть команді номер пірса, час повернення та контакт відповідального. Домовтеся про воду й їжу на перший вечір.','restaurants'],
    ['Інфраструктура і зв’язок','У марині є вода, берегове живлення й заправка. Канал зв’язку — УКХ 71. Душові на пірсах 4 і 7 мають контроль доступу. Під час приймання уточніть, де отримати код і як організувати заправку до часу повернення.',sources.alimos],
    ['Якщо вихід переноситься','Залишіться біля бази й зробіть короткий перехід наступного дня. За ранньої здачі обговоріть заправку й повернення напередодні.','route']]]),
  athens:place('Афіни перед яхтовою подорожжю','Де провести першу ніч, як потрапити до причалів і що побачити, якщо до приймання яхти є кілька годин.',
   ['Три точки на різних берегах Аттики',[
    ['Центр Афін','Зручно, коли екіпаж прилітає різними рейсами й хоче провести вечір у місті. Уранці залиште окремий час на дорогу до пірса.','ath'],
    ['Алімос','База на афінському узбережжі. Для першого тижня через Егіну і Порос почніть із логістики цієї марини.','alimos'],
    ['Пірей і Лавріон','Пірей зручний для поромів. Лавріон — окрема база на сході Аттики. Уточніть точну назву марини в оператора.','ath']]],
   ['Що встигнути до приймання',[
    ['Акрополь і музей','Вхід на пагорб Акрополя й вхід до музею на вулиці Діонісіу Ареопагіту розташовані в різних місцях. Якщо до приймання яхти лише кілька годин, виберіть щось одне й залиште час на дорогу до причалу.',sources.acropolis],
    ['Афінська Рив’єра','Для прогулянки біля води підійде маршрут від культурного центру Ставроса Ніархоса до набережної Флісвоса. Додайте час на дорогу до Алімоса.',sources.athens]]]),
  ath:place('З аеропорту Афін до яхтової бази','Як із ATH дістатися Алімоса, Афін, Пірея чи Лавріона. Визначте точний причал, перш ніж розділити екіпаж між машинами.',
   ['Вибрати транспорт',[
    ['Алімос · X96','В аеропорту сідайте на X96 у напрямку Пірея й виходьте на 1st Kalamaki. Назад сідайте в напрямку аеропорту. Для таксі знадобиться геомітка входу або пірса від оператора.','alimos'],
    ['Центр Афін · метро 3 або X95','Лінія 3 метро й X95 ведуть до міста. Перевірте, яка станція або зупинка ближча до місця ночівлі.','athens'],
    ['Пірей · X96 або метро 3','Уточніть ворота порома або потрібне місце на набережній. Відстань від зупинки до причалів різниться.',sources.ath],
    ['Лавріон · пересадка в Маркопуло','Шукайте регіональний автобус KTEL на зовнішній смузі біля виходу 5 зони прильоту. У Маркопуло потрібна пересадка в бік Лавріона. Для таксі вкажіть точку марини або поромних воріт за призначенням.',sources.ath]]],
   ['Якщо рейси прибувають у різний час',[
    ['Одна точка зустрічі','Надішліть екіпажу назву марини й координати офісу або пірса. Виберіть людину, яка залишиться на зв’язку, поки інші забирають багаж.'],
    ['Пізній рейс і зворотний виліт','Перевірте нічний транспорт. Для раннього зворотного рейсу залиште час на дорогу й здачу яхти.']]]),
  aegina:place('Егіна: порти й поїздки островом','Міський порт для першого вечора, Пердіка для вечері біля води й поїздка до храму Афаї на схід острова.',
   ['Де зупинитися',[
    ['Місто Егіна','Порт і ринок поруч. Це зручно для постачання й прогулянки містом. Уточніть гостьові місця для яхт, особливо у вихідні.','route'],
    ['Пердіка','Рибальська гавань на південному заході з тавернами біля води. Плануйте як окрему зупинку й обговоріть запасний варіант.',sources.perdika],
    ['Агія-Маріна й Сувала','Східне узбережжя біля Афаї та північна Сувала. Звіряйте можливості стоянки з прогнозом і осадкою.',sources.aegina]]],
   ['На березі',[
    ['Колона від міського порту','Якщо на березі лише година, ідіть до археологічної зони Колона на північ від гавані. Там збереглася колона храму Аполлона. Поруч археологічний музей.',sources.aeginaFood],
    ['Храм Афаї','На кілька годин зійдіть з яхти й вирушіть на схід острова. Храм стоїть на пагорбі над Агія-Маріною. Якщо хочете поєднати його з пляжем, виділіть час на обидва місця.','sights'],
    ['Ринок, фісташки й вечеря','У місті можна поповнити запаси й купити фісташки. Для вечері біля води розгляньте Пердіку, якщо вона підходить до маршруту.','restaurants']]]),
  poros:place('Порос: гавань, місто й Галатас','Як провести день біля протоки: набережна, годинникова вежа, коротка поїздка на Пелопоннес і запас часу на продовження маршруту.',
   ['Де зайти і скільки залишити часу',[
    ['Міська набережна','Зручна для прогулянки й постачання. Уточнюйте місця біля причалу й враховуйте поромний рух.',sources.porosAccess],
    ['Західний вхід і Неоріо','В оглядовому маршруті використовуємо західний вхід. Для іншого проходу заздалегідь звірте осадку, карту й лоцію. Неоріо підходить для окремої берегової зупинки.','route']]],
   ['Що побачити і де поїсти',[
    ['Годинникова вежа','Почніть підйом від бібліотеки Хадзопуліоса біля набережної. Зверху видно протоку й Галатас. Спустіться через площу Агіос-Георгіос, щоб повернутися до води іншою дорогою.','sights'],
    ['Галатас і набережна','Навпроти лежить Галатас на Пелопоннесі. Якщо залишаєтесь на Поросі, поєднайте вечерю з прогулянкою набережною.','restaurants']]]),
  hydra:place('Ідра: порт і прогулянка до Камінії','Кам’яні будинки навколо гавані, морський музей і стежка вздовж берега. Як додати острів до тижня й залишити час на повернення.',
   ['Гавань і запасний план',[
    ['Порт Ідри','У невеликій гавані одночасно працюють пороми, водні таксі й місцеві судна. Місця біля набережної швидко заповнюються. З’ясуйте ситуацію перед виходом з Пороса й виберіть план на випадок заповненої гавані.',sources.hydraPilot],
    ['На Ідру з Пороса без яхти','Якщо яхта лишається біля причалу на Поросі, Ідру можна відвідати пасажирським поромом. Звірте рейси туди й назад в один день, особливо останній зворотний рейс.',sources.hydraFerry],
    ['Повернення в Алімос','Перевірте погоду й час на найдовший відрізок, перш ніж додати Ідру до маршруту. Острів можна залишити на іншу подорож.','route']]],
   ['Від музею до Камінії',[
    ['Історичний архів і музей','Музей біля порту. Почніть із нього або пройдіться навколо гавані й подивіться на кам’яні капітанські будинки.',sources.hydraMuseum],
    ['Камінія та Вліхос','Від порту йдіть узбережжям у бік Спілії, а далі до рибальської гавані Камінії. Для короткої прогулянки тут зручно повернути назад. Для виходу до Вліхоса виділіть більше часу на зворотну дорогу.','restaurants']]]),
  sights:place('Що побачити в Саронічній затоці','Зупинки на Егіні, Поросі й Ідрі, які можна поєднати з переходами. Спершу вирішіть, скільки часу проведете на березі.',
   ['Прогулянка від причалу',[
    ['Порос · годинникова вежа','Підніміться від бібліотеки Хадзопуліоса біля набережної. Від вежі видно, як місто й Галатас стоять одне навпроти одного по різні боки вузької протоки.','poros',['poros-clock']],['Ідра · гавань і морський музей','Почніть з Історичного архіву біля порту. У музеї є морська колекція. Після нього пройдіться навколо гавані повз кам’яні особняки або продовжте узбережжям до Камінії.','hydra',['hydra-harbour']],
    ['Палеа-Епідаврос · Малий театр','Від стоянки біля гавані до Малого театру близько десяти хвилин пішки. Його зручно поєднати із зупинкою в порту. Перед візитом звірте розклад вистав і умови входу.',sources.epidavrosLittle,['epidavros-little']]]],
   ['Окрема поїздка',[
    ['Егіна · храм Афаї','Доричний храм стоїть на пагорбі над східним берегом Егіни. Від міських причалів сплануйте дорогу туди й назад. За гарної погоди можна додати Агія-Маріну.','aegina',['aphaia']],['Афіни · Акрополь','Якщо до приймання яхти є пів дня, виберіть підйом до Парфенона або музей біля південного схилу. Час на поїздку до пірса рахуйте окремо.','athens',['acropolis']],
    ['Епідавр · Великий театр і святилище','Великий театр входить до археологічного комплексу святилища Асклепія в глибині півострова. З Палеа-Епідавроса потрібна окрема поїздка. Залиште час на театр і руїни святилища.',sources.epidavros,['epidavros-theatre']]]]),
  restaurants:place('Де поїсти біля портів Саронічної затоки','Ринок, таверни й варіанти вечері поблизу яхтового маршруту. Перевірте графік закладу на день відвідування.',
   ['Вибрати за зупинкою',[
    ['Місто Егіна · ринок і мезе','Критий рибний ринок біля набережної. Міський путівник згадує Geladakis і Skotadis поруч із ринком. Тут також шукайте місцеві фісташки.',sources.aeginaFood],
    ['Пердіка · риба біля гавані','Якщо стоїте в Пердіці, Nontas розташований біля порту. З міста Егіна потрібна окрема поїздка.',sources.perdikaFood],
    ['Порос · вечеря біля набережної','Офіційний путівник Афін згадує Poseidon Taverna в місті й Taverna Petros у бухті. Звірте адресу, час і наявність місць.',sources.poros],
    ['Ідра · порт або Камінія','Біля головного порту можна повечеряти поруч із яхтою. Для вечора з прогулянкою узбережжям є Kodylenia’s над гаванню Камінії. Залиште час на повернення пішки.',sources.hydraFood],
    ['Алімос · їжа в день приймання','Визначте, хто закуповує продукти, поки інші приймають яхту. Для пізнього прильоту домовтеся про зустріч і першу вечерю біля марини.','alimos']]]),
 },
 en:{
  alimos:place('Alimos Marina','The Athens base for a Saronic sailing week. Find the airport bus, agree a meeting point and get the crew ready before departure.',
   ['Getting there and meeting the crew',[
    ['From Athens airport (ATH)','Take the X96 express towards Piraeus and check the 1st Kalamaki stop near the marina on OASA. If taking a taxi, give the driver the entrance or pier supplied by your operator.','ath'],
    ['From Athens or Piraeus','Pikrodafni tram stop is by the main entrance. Check current transfers. The marina is also called Kalamaki, and the metro station with that name is away from the quays.',sources.alimosAccess],
    ['Pier number and late arrival','Use the marina plan to find your pier, the port office and the bus stop. Share the pier number and a map pin before anyone flies. Give late arrivals the number of someone already aboard.',sources.alimosPlan]]],
   ['Where your operator meets you',[
    ['Dream Yacht Worldwide','Check in at offices A04 and A05. The yachts are at Pier 3. Start at the office and wait until the team confirms that your yacht is ready.'],
    ['Sail Greece','The base and fleet are at Pier 6. Check your booking instructions for the meeting point and berth before travelling.']]],
   ['Before getting under way',[
    ['Provisioning','Split provisioning and handover. Share the pier number, a contact and return time. Arrange food and drinking water for the first evening.','restaurants'],
    ['Facilities and contact','The marina has water, shore power and refuelling. Its working channel is VHF 71. Showers on piers 4 and 7 have controlled access. At handover, ask how to get an access code and arrange refuelling before your return deadline.',sources.alimos],
    ['If departure slips','Stay at the base and make a short passage the next day. For early checkout, discuss refuelling and returning the evening before.','route']]]),
  athens:place('Athens before your sailing week','Where to spend the first night, how to get to your quay and what to see with a few hours before handover.',
   ['Three useful starting points',[
    ['Central Athens','Good for crews arriving on different flights who want an evening in town. Leave time the next morning for the transfer to your pier.','ath'],
    ['Alimos','A departure base on the Athens waterfront. Start with its logistics if your first week goes via Aegina and Poros.','alimos'],
    ['Piraeus and Lavrio','Piraeus is convenient for island ferries. Lavrio is a separate base in eastern Attica. Confirm the exact marina with your operator.','ath']]],
   ['Time ashore before handover',[
    ['Acropolis and museum','The hill and the museum on Dionysiou Areopagitou have separate entrances. If handover is only a few hours away, pick one and leave time to get from town to the pier.',sources.acropolis],
    ['Athenian Riviera','For a waterfront walk, try the stretch from the Stavros Niarchos Foundation Cultural Center towards Flisvos. Leave time to get to Alimos afterwards.',sources.athens]]]),
  ath:place('Athens Airport to your yacht base','How to reach Alimos, central Athens, Piraeus or Lavrio from ATH. Confirm the exact pier before splitting the crew between cars.',
   ['Transport by destination',[
    ['Alimos · X96','Take the X96 towards Piraeus and get off at 1st Kalamaki. On the way back, board in the airport direction. For a taxi, use the entrance or pier pin sent by your charter operator.','alimos'],
    ['Central Athens · Metro 3 or X95','Metro Line 3 and the X95 serve the city. Choose the station or stop nearest your accommodation.','athens'],
    ['Piraeus · X96 or Metro 3','Confirm your ferry gate or waterfront destination. Foot distances from a station or stop vary by quay.',sources.ath],
    ['Lavrio · change at Markopoulo','Find the regional KTEL bus in the outer lane by Arrivals exit 5. Change at Markopoulo for Lavrio. For a taxi, give the driver the marina or ferry gate you need.',sources.ath]]],
   ['If the crew arrives on different flights',[
    ['One meeting point','Share the marina name and exact office or pier pin. Keep one person available by phone while the others collect bags.'],
    ['Late arrival and early return flight','Check late-night transport in advance. For an early flight home, allow time for both handback and the journey to the airport.']]]),
  aegina:place('Aegina: harbours and things to do','The town quay for a first evening, Perdika for a waterside meal and a trip east to the Temple of Aphaia.',
   ['Where to stop',[
    ['Aegina town','The port and market are close together for provisioning and a walk. Check visitor berthing arrangements, especially at weekends.','route'],
    ['Perdika','A fishing harbour on the southwest coast with waterside tavernas. Treat it as a separate stop and agree an alternative with the crew.',sources.perdika],
    ['Agia Marina and Souvala','Agia Marina is on the east coast near Aphaia; Souvala is on the north coast. Check each option against the forecast and your draught.',sources.aegina]]],
   ['Ashore',[
    ['Kolona from the town port','If you have just an hour ashore, walk north of the harbour to the Kolona archaeological site. A column of the Temple of Apollo still stands there, beside the archaeological museum.',sources.aeginaFood],
    ['Temple of Aphaia','Allow several hours for the east of the island. The temple is on a hill above Agia Marina. If you want to add the beach, allow time for both stops.','sights'],
    ['Market, pistachios and dinner','Buy supplies and pistachios in town. Consider Perdika for dinner by the water if it works with your route.','restaurants']]]),
  poros:place('Poros: harbour, town and Galatas','A waterfront day with the clock tower, a short visit to the Peloponnese and time left for the next passage.',
   ['Where to arrive and how long to stay',[
    ['Town quay','Useful for a walk and provisioning. Check berthing arrangements and allow for ferry traffic near the quay.',sources.porosAccess],
    ['Western entrance and Neorio','The example itinerary uses the western entrance. For another passage, check draught, current charts and pilotage. Neorio makes a separate shore stop.','route']]],
   ['What to see and where to eat',[
    ['Clock Tower','Start at the Hatzopouleios Library near the quay. At the top, look out over the strait and Galatas. For a different way back, descend through Agios Georgios Square.','sights'],
    ['Galatas and the waterfront','Galatas is across the strait on the Peloponnese. If you stay in Poros, combine dinner and a waterfront walk.','restaurants']]]),
  hydra:place('Hydra: harbour and the walk to Kaminia','Stone houses around the harbour, a maritime museum and a coastal walk. Plan enough time for the long return passage before you include Hydra in your week.',
   ['Harbour and fallback',[
    ['Hydra harbour','Ferries, water taxis and local boats share the small harbour. Quay space can fill quickly. Check the situation before leaving Poros and agree what to do if the harbour is full.',sources.hydraPilot],
    ['Hydra from Poros by ferry','If the yacht stays at the Poros quay, visit Hydra by passenger ferry. Check sailings in both directions for the same day, especially the last return.',sources.hydraFerry],
    ['Return to Alimos','Check the weather and allow time for the longest leg before committing to Hydra. The island can be saved for another trip.','route']]],
   ['From the museum to Kaminia',[
    ['Historical Archives Museum','The museum is by the harbour. Start there or stroll around the port and look up at the stone captains’ houses.',sources.hydraMuseum],
    ['Kaminia and Vlychos','Follow the coast from the harbour past Spilia to the fishing harbour of Kaminia. Turn back there for a shorter walk. If you continue on to Vlychos, allow time to retrace the route.','restaurants']]]),
  sights:place('What to see in the Saronic Gulf','Stops on Aegina, Poros and Hydra that fit around a sailing itinerary. Decide how much time you can spend ashore first.',
   ['A walk from the quay',[
    ['Poros · Clock Tower','Climb from the Hatzopouleios Library by the quay. From the tower you can see Poros town and Galatas facing one another across the narrow strait.','poros',['poros-clock']],['Hydra · harbour and maritime museum','Start at the Historical Archives by the port for its maritime collection. Then walk around the harbour past the stone mansions, or continue along the coast to Kaminia.','hydra',['hydra-harbour']],
    ['Palaia Epidavros · Little Theatre','The Little Theatre is around ten minutes on foot from the harbour car park. It fits into a stop in port. Check performance dates and access before visiting.',sources.epidavrosLittle,['epidavros-little']]]],
   ['A separate trip',[
    ['Aegina · Temple of Aphaia','The Doric temple stands on a hill above Aegina’s east coast. From the town quays, check both the outward and return journey. Add Agia Marina if the weather and timing suit.','aegina',['aphaia']],['Athens · Acropolis','If you have half a day before handover, choose the climb to the Parthenon or the museum by the southern slope. Allow separate time for the journey to your pier.','athens',['acropolis']],
    ['Epidavros · Great Theatre and sanctuary','The Great Theatre is part of the inland Sanctuary of Asklepios archaeological site. Make a separate trip from Palaia Epidavros and allow time for both the theatre and the sanctuary ruins.',sources.epidavros,['epidavros-theatre']]]]),
  restaurants:place('Where to eat near Saronic harbours','Markets, tavernas and dinner stops within reach of your sailing route. Check opening hours on the day.',
   ['Choose by harbour',[
    ['Aegina Town · market and meze','The covered fish market is near the waterfront. The official Athens guide lists Geladakis and Skotadis nearby. Look for local pistachios while you shop.',sources.aeginaFood],
    ['Perdika · fish by the harbour','If you stop in Perdika, Nontas is by the harbour. Allow for a separate trip from Aegina Town.',sources.perdikaFood],
    ['Poros · waterfront dining','The official Athens guide mentions Poseidon Taverna in town and Taverna Petros by the bay. Check the location, opening hours and availability.',sources.poros],
    ['Hydra · harbour or Kaminia','Eat close to the boat around the main harbour, or walk the coast to Kodylenia’s above Kamini harbour. Leave time for the walk back.',sources.hydraFood],
    ['Alimos · handover day','Agree who shops while the others take over the yacht. If you fly in late, arrange where to meet and eat near the marina in advance.','alimos']]]),
 },
};
