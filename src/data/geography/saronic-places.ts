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
export const placeSources: Record<PlaceId,[name:string,href:string][]> = {
  alimos:[['Alimos Marina',sources.alimos],['Alimos Marina · Access',sources.alimosAccess],['Marina office',sources.contact],['OASA',sources.bus]],
  athens:[['This is Athens',sources.athens],['Acropolis Museum',sources.acropolis],['Athens Airport',sources.ath]], ath:[['AIA',sources.ath],['OASA',sources.bus],['Alimos Marina',sources.alimosAccess]],
  aegina:[['Visit Greece',sources.aegina],['Perdika and Portes',sources.perdika],['Sail Greece Guide',sources.aeginaHarbour]], poros:[['This is Athens',sources.poros],['Greek Sails',sources.porosAccess],['Imray',sources.routePoros]],
  hydra:[['Visit Greece',sources.hydra],['Municipality of Hydra',sources.hydraMuseum],['Harbourmaps',sources.hydraHarbour]],
  sights:[['Visit Greece · Aegina',sources.aegina],['This is Athens · Poros',sources.poros],['Municipality of Hydra',sources.hydraMuseum],['Argolis Culture',sources.epidavros]],
  restaurants:[['This is Athens · Aegina',sources.aeginaFood],['Nontas · Perdika',sources.perdikaFood],['This is Athens · Poros',sources.poros],['Kodylenia · Kamini',sources.hydraFood]],
};

export const placeCopy: Record<PilotLocale,Record<PlaceId,PlaceCopy>> = {
 ru:{
  alimos:place('Марина Алимос','Афинская база для старта в Саронический залив. Как доехать из аэропорта, найти своего оператора и собрать экипаж перед выходом.',
   ['Как добраться и где встретиться',[
    ['Из аэропорта ATH','Экспресс X96 в сторону Пирея проходит через остановку 1st Kalamaki у марины. Перед поездкой проверьте остановку и время на сайте OASA. Такси заказывайте к нужному входу или пирсу.','ath'],
    ['Из Афин или Пирея','У главного входа есть трамвайная остановка Pikrodafni. Уточните пересадку по текущей схеме. Марину также называют Kalamaki, но одноимённая станция метро не находится у причалов.',sources.alimosAccess],
    ['Пирс и поздний прилёт','Заранее спросите у оператора номер пирса, точку встречи и телефон дежурного. Если часть экипажа прилетает вечером, решите, кто принимает яхту и где встречает остальных.']]],
   ['Перед выходом',[
    ['Снабжение','Разделите закупку и приёмку яхты. Пусть у покупающего будет номер пирса, а у принимающего — список экипажа и время возвращения. Для первого вечера удобно заранее решить вопрос с едой и водой.','restaurants'],
    ['Инфраструктура и связь','Оператор марины указывает 1 100 постоянных мест, УКВ-канал 71, душевые и туалеты на пирсах 4 и 7 для владельцев и клиентов чартера. Как получить доступ и где заправиться в день возврата, уточните у марины.',sources.alimos],
    ['Если выход переносится','Останьтесь у базы и начните с короткого перехода на следующий день. Если сдача назначена рано, обсудите заправку и возврат накануне.','route']]]),
  athens:place('Афины перед яхтенным маршрутом','Где провести первую ночь, как попасть к причалам и что посмотреть, если до приёмки яхты есть несколько часов.',
   ['Три точки на разных берегах Аттики',[
    ['Центр Афин','Удобен, если экипаж прилетает разными рейсами и хочет провести вечер в городе. На утро оставьте отдельное время на дорогу к своему пирсу.','ath'],
    ['Алимос','База на афинском побережье. Если цель — первая неделя через Эгину и Порос, начните с логистики этой марины.','alimos'],
    ['Пирей и Лаврион','Пирей удобен для паромов, а Лаврион — отдельная база на востоке Аттики. Уточняйте точное название марины у оператора.','ath']]],
   ['Что успеть до приёмки',[
    ['Акрополь и музей','Если есть полдня, выделите его под один район вместо нескольких дальних точек. Часы музея и правила посещения проверяйте перед выездом.',sources.acropolis],
    ['Афинская Ривьера','Если хочется остаться у воды, посмотрите маршрут от культурного центра Ставроса Ниархоса к набережной Флисвоса. Дальше заложите время на дорогу до Алимоса.',sources.athens]]]),
  ath:place('Из аэропорта Афин до яхтенной базы','Как из ATH доехать до Алимоса, Афин, Пирея или Лавриона. Выберите точный причал до того, как делить экипаж по машинам.',
   ['Выбрать транспорт',[
    ['Алимос · X96','В аэропорту садитесь на X96 в сторону Пирея. Марина указывает остановку 1st Kalamaki. Для такси возьмите геометку входа или пирса, которую прислал оператор.','alimos'],
    ['Центр Афин · метро 3 или X95','Метро линии 3 и X95 подходят для поездки в город. Посмотрите, какая станция или остановка ближе к месту ночёвки.','athens'],
    ['Пирей · X96 или метро 3','Уточните ворота парома или конечную точку на набережной. До разных причалов от остановки может быть разный путь.',sources.ath],
    ['Лаврион · пересадка в Маркопуло','Аэропорт указывает автобус KTEL до Маркопуло с пересадкой в сторону Лавриона. Сверьте пересадку на свой день. Для марины и паромного порта попросите разные геометки.',sources.ath]]],
   ['Если рейсы прилетают в разное время',[
    ['Одна точка встречи','Отправьте экипажу название марины и координаты офиса или пирса. Выберите человека, который останется на связи, пока остальные забирают багаж.'],
    ['Поздний рейс и обратный вылет','Проверьте ночной вариант и пометьте багаж, который должен попасть на лодку первым. При раннем обратном вылете оставьте время на дорогу и сдачу яхты.']]]),
  aegina:place('Эгина: порты и поездки по острову','Городской порт для первого вечера, Пердика для ужина у воды и поездка к храму Афайи на восток острова.',
   ['Где остановиться',[
    ['Город Эгина','Порт и рынок рядом. Это удобная точка для снабжения и прогулки по городу. Уточняйте, где принимают гостевые яхты, особенно в выходные.','route'],
    ['Пердика','Рыбацкая гавань на юго-западе с тавернами у воды. Планируйте как отдельную остановку и заранее обсуждайте с экипажем запасной вариант.',sources.perdika],
    ['Агия-Марина и Сувала','Две разные части острова: восточный берег рядом с Афайей и северная Сувала. Уточняйте возможности стоянки под прогноз и осадку.',sources.aegina]]],
   ['На берегу',[
    ['Храм Афайи','Выделите несколько часов на дорогу в восточную часть острова. Если экипаж хочет ещё искупаться, совместите храм с Агия-Мариной.','sights'],
    ['Рынок, фисташки и ужин','В городе удобно пополнить запасы и купить фисташки. Для ужина у воды рассмотрите Пердику, если она подходит по маршруту.','restaurants']]]),
  poros:place('Порос: гавань, город и Галатас','Как провести день у пролива: набережная, часовая башня, короткая поездка на Пелопоннес и время в запасе для продолжения маршрута.',
   ['Где зайти и сколько оставить времени',[
    ['Городская набережная','Удобна для береговой прогулки и снабжения. Уточняйте места у причала и учитывайте соседство паромного движения.',sources.porosAccess],
    ['Западный вход и Неорио','На обзорном маршруте используем западный вход. Если рассматриваете другой проход, заранее сверьте осадку, актуальную карту и лоцию. Неорио подходит для отдельной береговой остановки.','route']]],
   ['Что посмотреть и где поесть',[
    ['Часовая башня','Поднимитесь от набережной по лестницам старого города. Это короткая прогулка, которую легко оставить на вечер.','sights'],
    ['Галатас и набережная','Галатас на берегу Пелопоннеса находится напротив. Если остаётесь на Поросе, ужин можно совместить с прогулкой по набережной.','restaurants']]]),
  hydra:place('Идра: порт и прогулка к Каминии','Каменные дома вокруг гавани, морской музей и береговая тропа. Как включить остров в неделю и сохранить время на длинный переход обратно.',
   ['Гавань и запасной план',[
    ['Порт Идры','Прежде чем выходить с Пороса, проверьте условия и места в порту. Согласуйте с командой, что делать, если подойти к набережной не получится.','route'],
    ['Возвращение в Алимос','Проверяйте погоду и время на самый длинный участок до того, как добавить Идру в недельный маршрут. Можно оставить остров на другую поездку.','route']]],
   ['От музея к Каминии',[
    ['Исторический архив и музей','Музей находится у порта. Начните с него или просто пройдитесь вокруг гавани и посмотрите на каменные капитанские дома.',sources.hydraMuseum],
    ['Каминия и Влихос','Пройдите вдоль берега к Каминии. Если позволяет время, продолжите до Влихоса. Для ужина учитывайте расстояние, которое предстоит пройти обратно.','restaurants']]]),
  sights:place('Что посмотреть в Сароническом заливе','Остановки на Эгине, Поросе и Идре, которые можно вписать между переходами. Сначала выберите, сколько времени проведёте на берегу.',
   ['Прогулка от причала',[
    ['Порос · часовая башня','Подъём начинается от городской набережной. Оставьте время на вид на пролив и Галатас.','poros',['poros-clock']],['Идра · гавань и Морской музей','Музей рядом с причалами. Каменные особняки и прогулка к Каминии займут больше времени.','hydra',['hydra-harbour']]]],
   ['Отдельная поездка',[
    ['Эгина · храм Афайи','Храм находится в восточной части острова. Из городского порта планируйте отдельную дорогу и сверяйте часы посещения.','aegina',['aphaia']],['Афины · Акрополь','Если до приёмки яхты есть полдня, выделите время на район Акрополя и дорогу от него до марины.','athens',['acropolis']],
    ['Палеа-Эпидаврос · два театра','Малый театр находится возле порта. Большой театр и святилище Асклепия находятся в глубине полуострова. На них планируйте отдельную поездку.',sources.epidavros,['epidavros-little','epidavros-theatre']]]]),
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
    ['Пірс і пізній приліт','Заздалегідь запитайте в оператора номер пірса, місце зустрічі й телефон чергового. Якщо частина екіпажу прилітає ввечері, вирішіть, хто приймає яхту й зустрічає решту.']]],
   ['Перед виходом',[
    ['Провізія','Розподіліть закупівлю й приймання яхти. Перешліть команді номер пірса, час повернення та контакт відповідального. Домовтеся про воду й їжу на перший вечір.','restaurants'],
    ['Інфраструктура і зв’язок','Оператор марини вказує 1 100 постійних місць, УКХ-канал 71, душові та вбиральні на пірсах 4 і 7 для власників і клієнтів чартеру. Доступ і заправку уточніть у марини.',sources.alimos],
    ['Якщо вихід переноситься','Залишіться біля бази й зробіть короткий перехід наступного дня. За ранньої здачі обговоріть заправку й повернення напередодні.','route']]]),
  athens:place('Афіни перед яхтовою подорожжю','Де провести першу ніч, як потрапити до причалів і що побачити, якщо до приймання яхти є кілька годин.',
   ['Три точки на різних берегах Аттики',[
    ['Центр Афін','Зручно, коли екіпаж прилітає різними рейсами й хоче провести вечір у місті. Уранці залиште окремий час на дорогу до пірса.','ath'],
    ['Алімос','База на афінському узбережжі. Для першого тижня через Егіну і Порос почніть із логістики цієї марини.','alimos'],
    ['Пірей і Лавріон','Пірей зручний для поромів. Лавріон — окрема база на сході Аттики. Уточніть точну назву марини в оператора.','ath']]],
   ['Що встигнути до приймання',[
    ['Акрополь і музей','Якщо є пів дня, виділіть його на один район. Години музею й правила відвідування звірте перед поїздкою.',sources.acropolis],
    ['Афінська Рив’єра','Для прогулянки біля води підійде маршрут від культурного центру Ставроса Ніархоса до набережної Флісвоса. Додайте час на дорогу до Алімоса.',sources.athens]]]),
  ath:place('З аеропорту Афін до яхтової бази','Як із ATH дістатися Алімоса, Афін, Пірея чи Лавріона. Визначте точний причал, перш ніж розділити екіпаж між машинами.',
   ['Вибрати транспорт',[
    ['Алімос · X96','В аеропорту сідайте на X96 у бік Пірея. Марина вказує зупинку 1st Kalamaki. Для таксі знадобиться точка входу або пірса від оператора.','alimos'],
    ['Центр Афін · метро 3 або X95','Лінія 3 метро й X95 ведуть до міста. Перевірте, яка станція або зупинка ближча до місця ночівлі.','athens'],
    ['Пірей · X96 або метро 3','Уточніть ворота порома або потрібне місце на набережній. Відстань від зупинки до причалів різниться.',sources.ath],
    ['Лавріон · пересадка в Маркопуло','Аеропорт вказує автобус KTEL до Маркопуло з пересадкою в бік Лавріона. Звірте пересадку на свій день. Для марини й поромного порту потрібні різні точки.',sources.ath]]],
   ['Якщо рейси прибувають у різний час',[
    ['Одна точка зустрічі','Надішліть екіпажу назву марини й координати офісу або пірса. Виберіть людину, яка залишиться на зв’язку, поки інші забирають багаж.'],
    ['Пізній рейс і зворотний виліт','Перевірте нічний транспорт. Для раннього зворотного рейсу залиште час на дорогу й здачу яхти.']]]),
  aegina:place('Егіна: порти й поїздки островом','Міський порт для першого вечора, Пердіка для вечері біля води й поїздка до храму Афаї на схід острова.',
   ['Де зупинитися',[
    ['Місто Егіна','Порт і ринок поруч. Це зручно для постачання й прогулянки містом. Уточніть гостьові місця для яхт, особливо у вихідні.','route'],
    ['Пердіка','Рибальська гавань на південному заході з тавернами біля води. Плануйте як окрему зупинку й обговоріть запасний варіант.',sources.perdika],
    ['Агія-Маріна й Сувала','Східне узбережжя біля Афаї та північна Сувала. Звіряйте можливості стоянки з прогнозом і осадкою.',sources.aegina]]],
   ['На березі',[
    ['Храм Афаї','Залиште кілька годин на дорогу на схід острова. За бажання поєднайте храм із купанням в Агія-Маріні.','sights'],
    ['Ринок, фісташки й вечеря','У місті можна поповнити запаси й купити фісташки. Для вечері біля води розгляньте Пердіку, якщо вона підходить до маршруту.','restaurants']]]),
  poros:place('Порос: гавань, місто й Галатас','Як провести день біля протоки: набережна, годинникова вежа, коротка поїздка на Пелопоннес і запас часу на продовження маршруту.',
   ['Де зайти і скільки залишити часу',[
    ['Міська набережна','Зручна для прогулянки й постачання. Уточнюйте місця біля причалу й враховуйте поромний рух.',sources.porosAccess],
    ['Західний вхід і Неоріо','В оглядовому маршруті використовуємо західний вхід. Для іншого проходу заздалегідь звірте осадку, карту й лоцію. Неоріо підходить для окремої берегової зупинки.','route']]],
   ['Що побачити і де поїсти',[
    ['Годинникова вежа','Підніміться від набережної сходами старого міста. Цю коротку прогулянку можна залишити на вечір.','sights'],
    ['Галатас і набережна','Навпроти лежить Галатас на Пелопоннесі. Якщо залишаєтесь на Поросі, поєднайте вечерю з прогулянкою набережною.','restaurants']]]),
  hydra:place('Ідра: порт і прогулянка до Камінії','Кам’яні будинки навколо гавані, морський музей і стежка вздовж берега. Як додати острів до тижня й залишити час на повернення.',
   ['Гавань і запасний план',[
    ['Порт Ідри','Перед виходом з Пороса перевірте умови й місця в порту. Узгодьте, що робити, якщо не вдасться підійти до набережної.','route'],
    ['Повернення в Алімос','Перевірте погоду й час на найдовший відрізок, перш ніж додати Ідру до маршруту. Острів можна залишити на іншу подорож.','route']]],
   ['Від музею до Камінії',[
    ['Історичний архів і музей','Музей біля порту. Почніть із нього або пройдіться навколо гавані й подивіться на кам’яні капітанські будинки.',sources.hydraMuseum],
    ['Камінія та Вліхос','Пройдіться узбережжям до Камінії. Якщо є час, ідіть далі до Вліхоса. Для вечері врахуйте час зворотної прогулянки.','restaurants']]]),
  sights:place('Що побачити в Саронічній затоці','Зупинки на Егіні, Поросі й Ідрі, які можна поєднати з переходами. Спершу вирішіть, скільки часу проведете на березі.',
   ['Прогулянка від причалу',[
    ['Порос · годинникова вежа','Підйом починається від набережної. Залиште час на краєвид протоки й Галатаса.','poros',['poros-clock']],['Ідра · гавань і морський музей','Музей поруч із причалами. На кам’яні особняки й прогулянку до Камінії потрібно більше часу.','hydra',['hydra-harbour']]]],
   ['Окрема поїздка',[
    ['Егіна · храм Афаї','Храм на сході острова. З міського порту заплануйте окрему дорогу й перевірте години відвідування.','aegina',['aphaia']],['Афіни · Акрополь','Якщо до приймання яхти є пів дня, виділіть час на район Акрополя й дорогу звідти до марини.','athens',['acropolis']],
    ['Палеа-Епідаврос · два театри','Малий театр біля порту. Великий театр і святилище Асклепія розташовані в глибині півострова. На них заплануйте окрему поїздку.',sources.epidavros,['epidavros-little','epidavros-theatre']]]]),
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
    ['Pier number and late arrival','Ask your operator for the pier, meeting point and duty phone. If some crew arrive late, agree who will handle the yacht handover and who will meet them.']]],
   ['Before getting under way',[
    ['Provisioning','Split provisioning and handover. Share the pier number, a contact and return time. Arrange food and drinking water for the first evening.','restaurants'],
    ['Facilities and contact','The marina lists 1,100 permanent berths, VHF channel 71 and toilets and showers on piers 4 and 7 for yacht owners and charter clients. Confirm access and your return-day fuel plan with the marina.',sources.alimos],
    ['If departure slips','Stay at the base and make a short passage the next day. For early checkout, discuss refuelling and returning the evening before.','route']]]),
  athens:place('Athens before your sailing week','Where to spend the first night, how to get to your quay and what to see with a few hours before handover.',
   ['Three useful starting points',[
    ['Central Athens','Good for crews arriving on different flights who want an evening in town. Leave time the next morning for the transfer to your pier.','ath'],
    ['Alimos','A departure base on the Athens waterfront. Start with its logistics if your first week goes via Aegina and Poros.','alimos'],
    ['Piraeus and Lavrio','Piraeus is convenient for island ferries. Lavrio is a separate base in eastern Attica. Confirm the exact marina with your operator.','ath']]],
   ['Time ashore before handover',[
    ['Acropolis and museum','If you have half a day, spend it in one neighbourhood. Check the museum’s hours and visiting arrangements before setting out.',sources.acropolis],
    ['Athenian Riviera','For a waterfront walk, try the stretch from the Stavros Niarchos Foundation Cultural Center towards Flisvos. Leave time to get to Alimos afterwards.',sources.athens]]]),
  ath:place('Athens Airport to your yacht base','How to reach Alimos, central Athens, Piraeus or Lavrio from ATH. Confirm the exact pier before splitting the crew between cars.',
   ['Transport by destination',[
    ['Alimos · X96','Take the X96 towards Piraeus. The marina lists 1st Kalamaki as its stop. For a taxi, use the entrance or pier pin sent by your charter operator.','alimos'],
    ['Central Athens · Metro 3 or X95','Metro Line 3 and the X95 serve the city. Choose the station or stop nearest your accommodation.','athens'],
    ['Piraeus · X96 or Metro 3','Confirm your ferry gate or waterfront destination. Foot distances from a station or stop vary by quay.',sources.ath],
    ['Lavrio · change at Markopoulo','The airport lists a regional KTEL bus to Markopoulo, with a connection towards Lavrio. Check the connection on your travel day and get a pin for the marina or ferry port as appropriate.',sources.ath]]],
   ['If the crew arrives on different flights',[
    ['One meeting point','Share the marina name and exact office or pier pin. Keep one person available by phone while the others collect bags.'],
    ['Late arrival and early return flight','Check late-night transport in advance. For an early flight home, allow time for both handback and the journey to the airport.']]]),
  aegina:place('Aegina: harbours and things to do','The town quay for a first evening, Perdika for a waterside meal and a trip east to the Temple of Aphaia.',
   ['Where to stop',[
    ['Aegina town','The port and market are close together for provisioning and a walk. Check visitor berthing arrangements, especially at weekends.','route'],
    ['Perdika','A fishing harbour on the southwest coast with waterside tavernas. Treat it as a separate stop and agree an alternative with the crew.',sources.perdika],
    ['Agia Marina and Souvala','Agia Marina is on the east coast near Aphaia; Souvala is on the north coast. Check each option against the forecast and your draught.',sources.aegina]]],
   ['Ashore',[
    ['Temple of Aphaia','Allow a few hours for a trip to the east of the island. Combine it with a swim at Agia Marina if the crew has time.','sights'],
    ['Market, pistachios and dinner','Buy supplies and pistachios in town. Consider Perdika for dinner by the water if it works with your route.','restaurants']]]),
  poros:place('Poros: harbour, town and Galatas','A waterfront day with the clock tower, a short visit to the Peloponnese and time left for the next passage.',
   ['Where to arrive and how long to stay',[
    ['Town quay','Useful for a walk and provisioning. Check berthing arrangements and allow for ferry traffic near the quay.',sources.porosAccess],
    ['Western entrance and Neorio','The example itinerary uses the western entrance. For another passage, check draught, current charts and pilotage. Neorio makes a separate shore stop.','route']]],
   ['What to see and where to eat',[
    ['Clock Tower','Take the stairs from the quay through the old town. This short walk fits easily into an evening.','sights'],
    ['Galatas and the waterfront','Galatas is across the strait on the Peloponnese. If you stay in Poros, combine dinner and a waterfront walk.','restaurants']]]),
  hydra:place('Hydra: harbour and the walk to Kaminia','Stone houses around the harbour, a maritime museum and a coastal walk. Plan enough time for the long return passage before you include Hydra in your week.',
   ['Harbour and fallback',[
    ['Hydra harbour','Before leaving Poros, check conditions and the berthing situation. Agree an alternative if the crew cannot get a berth at the quay.','route'],
    ['Return to Alimos','Check the weather and allow time for the longest leg before committing to Hydra. The island can be saved for another trip.','route']]],
   ['From the museum to Kaminia',[
    ['Historical Archives Museum','The museum is by the harbour. Start there or stroll around the port and look up at the stone captains’ houses.',sources.hydraMuseum],
    ['Kaminia and Vlychos','Follow the coast to Kaminia and continue to Vlychos if time allows. Budget time to walk back if you stop for dinner.','restaurants']]]),
  sights:place('What to see in the Saronic Gulf','Stops on Aegina, Poros and Hydra that fit around a sailing itinerary. Decide how much time you can spend ashore first.',
   ['A walk from the quay',[
    ['Poros · Clock Tower','Start from the waterfront and leave time for the view across the strait to Galatas.','poros',['poros-clock']],['Hydra · harbour and maritime museum','The museum is by the quay. Allow more time for the stone mansions and the coastal walk to Kaminia.','hydra',['hydra-harbour']]]],
   ['A separate trip',[
    ['Aegina · Temple of Aphaia','The temple is on the east of the island. From the town port, plan a separate journey and check visiting hours.','aegina',['aphaia']],['Athens · Acropolis','If you have half a day before handover, allow time for the Acropolis area and your onward journey to the marina.','athens',['acropolis']],
    ['Palaia Epidavros · two theatres','The Little Theatre is near the port. The large theatre and Sanctuary of Asklepios are inland and need a separate trip.',sources.epidavros,['epidavros-little','epidavros-theatre']]]]),
  restaurants:place('Where to eat near Saronic harbours','Markets, tavernas and dinner stops within reach of your sailing route. Check opening hours on the day.',
   ['Choose by harbour',[
    ['Aegina Town · market and meze','The covered fish market is near the waterfront. The official Athens guide lists Geladakis and Skotadis nearby. Look for local pistachios while you shop.',sources.aeginaFood],
    ['Perdika · fish by the harbour','If you stop in Perdika, Nontas is by the harbour. Allow for a separate trip from Aegina Town.',sources.perdikaFood],
    ['Poros · waterfront dining','The official Athens guide mentions Poseidon Taverna in town and Taverna Petros by the bay. Check the location, opening hours and availability.',sources.poros],
    ['Hydra · harbour or Kaminia','Eat close to the boat around the main harbour, or walk the coast to Kodylenia’s above Kamini harbour. Leave time for the walk back.',sources.hydraFood],
    ['Alimos · handover day','Agree who shops while the others take over the yacht. If you fly in late, arrange where to meet and eat near the marina in advance.','alimos']]]),
 },
};
