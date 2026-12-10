import type { LocalHarbour } from './local-harbours';
import type { LocalizedText } from './marina-planning';
import { mallorcaPlaces } from './mallorca';
import { naplesPorts } from './naples-ports';
import { amalfiCilentoHarbours } from './campania-amalfi-cilento';
import { straitPorts } from './gibraltar';
import { iberianHarbour, iberianPorts } from './iberian-ports';
import { lazioHarbours } from './lazio';
import { liguriaHarbours } from './liguria';
import { belgianPorts, ijsselmeerPorts } from './low-countries';
import { tuscanyHarbours } from './tuscany';
import { rivieraHarbours } from './riviera-harbours';

const localGuides: Record<string, LocalHarbour> = {
  ...Object.fromEntries(Object.entries(iberianPorts).map(([id, port]) => [id, iberianHarbour(port)])),
  ...amalfiCilentoHarbours,
  ...belgianPorts,
  ...ijsselmeerPorts,
  ...lazioHarbours,
  ...liguriaHarbours,
  ...straitPorts,
  ...tuscanyHarbours,
  ...mallorcaPlaces,
  ...naplesPorts,
  ...rivieraHarbours,
};

const access = (source: string, ...text: LocalizedText) => ({ source, text });

const individualArrivals: Record<string, ReturnType<typeof access>> = {
  'saint-raphael-santa-lucia': access('https://portsdesaintraphael.com/port-santa-lucia/',
    'В Санта-Лючии два бассейна. При заходе назовите марину на VHF 9 и уточните бассейн и номер понтона.',
    'У Санта-Лючії два басейни. Під час заходу назвіть марину на УКХ 9 і уточніть басейн та номер понтона.',
    'Santa Lucia has two basins. Call the marina by name on VHF 9 and confirm your basin and pontoon.'),
  'theoule-figueirette': access('https://theoule-sur-mer.fr/maritime/ports-de-plaisance-et-plages/',
    'Ла-Фигеретт находится юго-западнее городского порта Теуля и имеет свою капитанию. При запросе места укажите именно La Figueirette.',
    'Ла-Фігеретт розташована на південний захід від міського порту Теуля й має власну капітанію. У запиті на стоянку вкажіть саме La Figueirette.',
    'La Figueirette lies southwest of Théoule’s town harbour and has its own harbour office. Name La Figueirette when requesting a berth.'),
  'villefranche-sante': access('https://ports-villefranche.departement06.fr/port-de-la-sante',
    'Небольшой порт у старого города принимает ограниченное число прогулочных судов с апреля по октябрь. Часть набережной обслуживает рыбацкие лодки и круизные тендеры. За гостевым местом для яхты обращайтесь в Ла-Дарс.',
    'Невеликий порт біля старого міста приймає обмежену кількість прогулянкових суден з квітня до жовтня. Частина набережної обслуговує рибальські човни та круїзні тендери. По гостьове місце для яхти звертайтеся до Ла-Дарс.',
    'The small old-town harbour takes a limited number of leisure vessels from April to October. Fishing boats and cruise tenders also use the quay. For a visiting yacht berth, contact La Darse.'),
  'beaulieu-fourmis': access('https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-beaulieu-fourmis/',
    'Малый порт у пляжа Фурми. Даже если яхта укладывается в габариты, заранее спросите о гостевом месте. Для более крупной яхты сначала обращайтесь в Больё-Плезанс.',
    'Малий порт біля пляжу Фурмі. Навіть якщо яхта відповідає габаритам, заздалегідь запитайте про гостьове місце. Для більшої яхти спочатку звертайтеся до Больє-Плезанс.',
    'This is the small harbour by Fourmis beach. Ask about visitor availability even if your boat fits the limits. For a larger yacht, try Beaulieu Plaisance first.'),
  'menton-garavan': access('https://www.ports-menton.fr/',
    'Гараван расположен к востоку от старого порта Ментона. Назовите Garavan при бронировании и при вызове на VHF 9, чтобы капитания направила в нужный бассейн.',
    'Гараван розташований на схід від старого порту Ментона. Назвіть Garavan у бронюванні й під час виклику на УКХ 9, щоб капітанія спрямувала до потрібного басейну.',
    'Garavan lies east of Menton’s old harbour. Name Garavan in the booking and on VHF 9 so the harbour office can direct you to the right basin.'),
  'port-canto': access('https://www.cannes.com/en/boating-beaches/ports-of-cannes/port-canto.html/',
    'Порт Канто находится у восточного конца Круазетт. Запрашивайте место у его капитании и сообщите экипажу название Port Canto, если встречаетесь у яхты.',
    'Порт Канто розташований біля східного кінця Круазетт. Запитуйте місце у його капітанії та повідомте екіпажу назву Port Canto, якщо зустрічаєтесь біля яхти.',
    'Port Canto is at the eastern end of La Croisette. Request a berth from its harbour office and give joining crew the Port Canto name.'),
  'westhoek-marina': access('https://www.jacht-huren.be/locatie/',
    'На Brugsevaart 48 принимают арендованные моторные лодки для каналов. Уточните у оператора место встречи и разрешённую акваторию по договору аренды.',
    'На Brugsevaart 48 приймають орендовані моторні човни для каналів. Уточніть в оператора місце зустрічі й дозволену акваторію за договором оренди.',
    'Hire boats for the canals are collected at Brugsevaart 48. Confirm the meeting point and the area permitted by your hire agreement.'),
  tijdok: access('https://www.bzyc.be/basis-zeebrugge/',
    'Tijdok — отдельный бассейн BZYC. Для приёмки яхты уточните понтон у оператора. Если приходите с моря, проверьте порядок входа в торговый порт и связывайтесь с BZYC на VHF 12 по вопросу места.',
    'Tijdok — окремий басейн BZYC. Для приймання яхти уточніть понтон в оператора. Якщо заходите з моря, перевірте правила входу до торговельного порту й зв’яжіться з BZYC на УКХ 12 щодо місця.',
    'Tijdok is a separate BZYC basin. Confirm the charter pontoon with your operator. For arrival by sea, check the commercial port’s entry procedure and call BZYC on VHF 12 about a berth.'),
  'chiaiolella-ippocampo': access('https://www.ippocampoprocida.com/ormeggio/',
    'Иппокампо принимает заявки на стоянку в Кьяйолелле, на юго-западе Прочиды. При бронировании уточните номер причала и допустимые габариты.',
    'Іппокампо приймає заявки на стоянку в Кьяйолеллі, на південному заході Прочиди. Під час бронювання уточніть номер причалу та граничні розміри.',
    'Ippocampo handles berth requests in Chiaiolella, on the southwest side of Procida. Confirm the assigned berth and dimensions when booking.'),
  boyardville: access('https://la.charente-maritime.fr/ports-plaisance/port-boyardville',
    'Боярдвиль расположен в приливном канале. Перед выходом сверьте окно доступа для своей осадки у капитании.',
    'Боярдвіль розташований у припливному каналі. Перед виходом уточніть у капітанії вікно доступу для своєї осадки.',
    'Boyardville sits on a tidal channel. Check the harbour office’s access window for your draught before setting off.'),
  poros: access('https://visitporos.com/yachting.html',
    'Гостевые яхты принимают у городской набережной. Сборы оформляет портовая служба над муниципальным рынком. Возьмите судовые документы.',
    'Гостьові яхти приймають біля міської набережної. Збори оформлює портова служба над муніципальним ринком. Візьміть суднові документи.',
    'Visiting yachts use the town quay. Port fees are handled by the port authority above the municipal market. Bring the boat’s papers.'),
  aegina: access('https://sailgreeceguide.com/argosaronic/aegina/',
    'При запросе места уточняйте, что вам нужен городской порт Эгины. Пердика на юго-западе острова — отдельная гавань. Проверьте размещение причалов и движение паромов перед входом.',
    'У запиті місця уточніть, що вам потрібен міський порт Егіни. Пердіка на південному заході острова — окрема гавань. Перевірте розташування причалів і поромний рух перед входом.',
    'When asking for a berth, specify Aegina Town. Perdika on the southwest side is a separate harbour. Check the quay layout and ferry movements before entering.'),
  hydra: access('https://www.sailingchoices.com/sailing-areas/sailing-greece/sailing-saronic-argolic-peloponnese/saronic-ports/saronic-ports-full-text/',
    'В гавани Идры тесно у городской набережной. Подтвердите возможность стоянки на дату захода и оставьте запасной вариант на случай, если у причала нет места.',
    'У гавані Ідри тісно біля міської набережної. Підтвердьте можливість стоянки на дату заходу й залиште запасний варіант, якщо біля причалу немає місця.',
    'Space is tight along Hydra’s town quay. Check berthing for your arrival date and keep an alternative in case the quay is full.'),
  eden: access('https://edenislandmarina.com/seychelles-entrance-exit-requirements-for-visiting-yachts/',
    'При международном заходе сообщите о прибытии Port Victoria на VHF 16 и выполните формальности по инструкции марины. Место на понтоне согласуйте отдельно.',
    'Під час міжнародного заходу повідомте про прибуття Port Victoria на УКХ 16 і пройдіть формальності за інструкцією марини. Місце на понтоні погодьте окремо.',
    'For an international arrival, report to Port Victoria on VHF 16 and follow the marina’s clearance instructions. Arrange your pontoon berth separately.'),
};

export function marinaArrival(id: string) {
  const individual = individualArrivals[id];
  if (individual) return { text: individual.text, sources: [individual.source] };
  const guide = localGuides[id];
  if (guide) return { text: guide.notes[0][1], sources: guide.sources.map(([, url]) => url) };
}
