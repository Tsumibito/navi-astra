import { atlasBatchPlanning } from './atlas-harbour-content';
import type { LocalizedText, MarinaPlanning } from './marina-planning';
import { marinaArrival } from './marina-arrival-records';
import { marinaContacts } from './marina-contacts';
import { sicilyMarinaProfiles } from './sicily';
import { additionalMarinaProfiles } from './marina-facility-records';

const checkedAt = '2026-12-10';
const t = (...text: LocalizedText) => text;

// Verified operator data used by the static atlas. Bibliographic provenance stays server-side.
const evidence = (sources: string | readonly string[], reading?: MarinaPlanning['evidence']['reading']): MarinaPlanning['evidence'] =>
  ({ checkedAt, sources: typeof sources === 'string' ? [sources] : sources, reading });

const roche = { edition: 'North Biscay: Ouessant to La Gironde, fifth edition (1994)', page: '184–186' };
const reeds = 'Reeds Nautical Almanac 2025';
const sardinia = { edition: 'Corsica and North Sardinia, second edition (2007)', page: '188' };
const vieuxTides = 'https://www.portlarochelle.com/hauteur-deau/';
const saintMartin = 'https://la.charente-maritime.fr/ports-plaisance/saint-martin-de-re';
const oléron = 'https://www.port-oleron.com/';
const portiscoPlan = 'https://www.igymarinas.com/wp-content/uploads/2023/07/Marina-Di-Portisco-map.pdf';
const cowesVisiting = 'https://www.cowesyachthaven.com/visiting-by-sea/';
const cowesNotices = 'https://www.cowes.co.uk/lntms/';
const hamblePoint = 'https://www.mdlmarinas.co.uk/marinas/mdl-hamble-point-marina/';
const portHamble = 'https://www.mdlmarinas.co.uk/marinas/mdl-port-hamble-marina/';
const gunwharf = 'https://www.gunwharf-quays.com/en/plan-my-visit/gunwharf-quays-marina';
const portsmouthApproach = 'https://www.royalnavy.mod.uk/khm/portsmouth/safety-and-regulations/regulations/entering-the-harbour';
const alimos = 'https://alimos-marina.gr/en/marina/';
const arechiArrival = 'https://www.marinadarechi.com/en/informazioni-di-arrivo/';
const positano = 'https://www.marinadipositano.com/it/servizi';
const ventotene = 'https://www.riservaventotene.it/permessiAP.php';

const verifiedProfiles: Partial<Record<string, MarinaPlanning>> = {
  'les-minimes': {
    berthing: ['pontoon'],
    services: ['water', 'power', 'fuel', 'lift', 'showers'],
    evidence: evidence('https://www.portlarochelle.com/bassins-et-services/port-des-minimes-la-rochelle-3/', roche),
  },
  'vieux-port': {
    berthing: ['pontoon', 'quay'],
    access: t('Сначала выберите бассейн. У яхтенного бассейна и бывшего траулерного бассейна разные мосты и расписания.', 'Спочатку оберіть басейн. У яхтового й колишнього траулерного басейнів різні мости та розклади.', 'Choose the basin first. The yacht basin and former trawler basin have different bridges and operating times.'),
    links: [{ kind: 'schedule', href: vieuxTides }],
    evidence: evidence([vieuxTides,'https://www.portlarochelle.com/bassins-et-services/vieux-port-2/'], roche),
  },
  'saint-martin': {
    berthing: ['pontoon'],
    access: t('У гостевого понтона и бассейна за шлюзом разные условия доступа. Окно шлюза сверяйте на дату захода.', 'У гостьового понтона й басейну за шлюзом різні умови доступу. Вікно шлюзу звіряйте на дату заходу.', 'The visitor pontoon and the basin behind the lock have different access conditions. Check the lock timetable for your arrival date.'),
    services: ['water','power','fuel','pumpOut','showers','laundry'],
    links: [{ kind: 'schedule', href: saintMartin }],
    evidence: evidence(saintMartin),
  },
  'saint-denis': {
    berthing: ['pontoon'],
    services: ['water','power','fuel','pumpOut','showers'],
    links: [{ kind: 'arrival', href: 'https://www.port-oleron.com/contact-acces/' }],
    evidence: evidence(oléron, { edition: roche.edition, page: '192' }),
  },
  'la-flotte': {
    berthing: ['pontoon'],
    services: ['water','power'],
    evidence: evidence('https://la.charente-maritime.fr/ports-plaisance/la-flotte'),
  },
  'aix-port': {
    berthing: ['buoy','landing'],
    services: [{ id: 'launch', note: t('Сезонный', 'Сезонний', 'Seasonal') }],
    evidence: evidence('https://la.charente-maritime.fr/ports-plaisance/port-lile-daix'),
  },
  cowes: {
    berthing: ['pontoon'],
    services: ['water','power','lift','repair','showers','laundry'],
    links: [{ kind: 'booking', href: cowesVisiting },{ kind: 'arrival', href: cowesNotices }],
    evidence: evidence(['https://www.cowesyachthaven.com/marina-boatyard/facilities/',cowesVisiting,cowesNotices], { edition: reeds, page: '222' }),
  },
  hamble: {
    berthing: ['pontoon'],
    access: t('За топливом MDL направляет в соседнюю Port Hamble. Место на причале и подъём яхты согласуйте отдельно.', 'По пальне MDL направляє до сусідньої Port Hamble. Місце біля причалу й підйом яхти погодьте окремо.', 'MDL directs visiting boats to nearby Port Hamble for fuel. Arrange the berth and any lift-out separately.'),
    services: ['lift','repair','showers'],
    evidence: evidence(hamblePoint, { edition: reeds, page: '231–232' }),
  },
  'port-hamble': {
    berthing: ['pontoon'],
    services: ['fuel'],
    evidence: evidence(portHamble),
  },
  portsmouth: {
    berthing: ['pontoon'],
    limits: { length: 80 },
    services: ['water','power','laundry'],
    links: [{ kind: 'arrival', href: portsmouthApproach }],
    evidence: evidence([gunwharf,portsmouthApproach], { edition: reeds, page: '239–240' }),
  },
  portisco: {
    berthing: ['pontoon','quay'],
    limits: { length: 90 },
    services: ['water','power','fuel','pumpOut'],
    evidence: evidence([portiscoPlan,'https://www.igymarinas.com/it/marinas/igy-portisco-marina/marina-services/'], sardinia),
  },
  bonifacio: {
    berthing: ['pontoon','quay'],
    services: ['water','power','fuel',{ id: 'pumpOut', note: t('У топливного причала, по запросу', 'Біля паливного причалу, за запитом', 'At the fuel berth, on request') }],
    links: [{ kind: 'arrival', href: 'https://www.bonifacio-marina.corsica/fr/informations-navigateurs/' }],
    evidence: evidence('https://www.bonifacio-marina.corsica/fr/services-portuaires/', { edition: sardinia.edition, page: '47–50' }),
  },
  porquerolles: {
    services: [{ id: 'water', note: t('Летом возможны ограничения', 'Улітку можливі обмеження', 'Summer restrictions may apply') },'power','fuel','showers','laundry'],
    evidence: evidence('https://destination.portcros-parcnational.fr/fr/outdoor-site/39-Port-de-Porquerolles'),
  },
  antibes: {
    services: ['power','pumpOut','showers','laundry'],
    evidence: evidence('https://leportvauban.com/en/your-stay-at-port-vauban/'),
  },
  loano: {
    limits: { length: 70 },
    services: ['water','power','fuel','repair','pumpOut'],
    evidence: evidence(['https://www.amicoloano.com/services/port/','https://www.marinadiloano.it/it/Documents/Regolamento_della_Marina_di_Loano.pdf','https://www.visitloano.it/en/territory/marina-of-loano/']),
  },
  'riva-di-traiano': {
    services: ['water','power','fuel','lift','repair','showers'],
    evidence: evidence('https://www.rivaditraiano.com/servizi/?lang=en'),
  },
  fiumicino: {
    services: ['water','power','fuel','laundry'],
    evidence: evidence('https://www.portoromano.com/it/servizi-per-barche-fiumicino/ormeggi'),
  },
  capri: {
    berthing: ['quay','pontoon'],
    services: ['water','power','repair','showers'],
    evidence: evidence(['https://www.comune.capri.na.it/it/unita_organizzative/porto-turistico-di-capri','https://www.portoturisticodicapri.com/images/regolamento-porto-turistico-capri-it.pdf']),
  },
  'castellammare-di-stabia': {
    services: ['water','power','fuel','repair','showers','laundry'],
    evidence: evidence(['https://www.marinadistabia.it/srv-mobile/','https://www.marinadistabia.it/Regolamento_Marina_di_Stabia.pdf']),
  },
  'marina-d-arechi': {
    services: ['water','power','fuel','pumpOut','laundry'],
    links: [{ kind: 'arrival', href: arechiArrival }],
    evidence: evidence([arechiArrival,'https://www.marinadarechi.com/servizi-per-diportisti-ed-equipaggi/']),
  },
  positano: {
    berthing: ['buoy'],
    services: ['launch'],
    evidence: evidence(positano),
  },
  praiano: {
    berthing: ['landing'],
    evidence: evidence('https://comune.praiano.sa.it/mappa-del-sito'),
  },
  ventotene: {
    berthing: ['pontoon'],
    links: [{ kind: 'rules', href: ventotene }],
    evidence: evidence(['https://www.ormeggimarinadiventotene.com/',ventotene]),
  },
  alimos: {
    berthing: ['pontoon'],
    services: ['water','power','fuel','pumpOut','lift','showers'],
    evidence: evidence(alimos),
  },
  gouvia: {
    services: ['water','power','fuel','lift','repair'],
    evidence: evidence('https://www.d-marin.com/en/marinas/gouvia/'),
  },
  lefkas: {
    services: ['water','power','fuel','lift','showers'],
    evidence: evidence('https://www.d-marin.com/en/marinas/lefkas/'),
  },
  'port-d-alcudia': {
    services: ['water','power','pumpOut','lift','repair'],
    evidence: evidence('https://www.alcudiamar.es/en/docking'),
  },
  'vlaamse-yachthaven': {
    services: ['fuel','pumpOut','lift','showers','laundry'],
    evidence: evidence('https://vynieuwpoort.be/en/port/'),
  },
  'marina-rubicon': {
    berthing: ['pontoon'],
    services: ['water', 'power'],
    links: [{ kind: 'booking', href: 'https://www.marinarubicon.com/en/rates/' }],
    evidence: evidence('https://www.marinarubicon.com/en/rates/'),
  },
  'ocean-village': {
    services: ['water', 'power', 'showers', 'laundry'],
    links: [{ kind: 'arrival', href: 'https://marinabay.gi/berthing-pilotage/' }],
    evidence: evidence('https://marinabay.gi/facilities-services/'),
  },
  lemmer: {
    access: t('Для яхт длиннее 25 м заранее уточните возможность стоянки у оператора.', 'Для яхт завдовжки понад 25 м заздалегідь уточніть можливість стоянки в оператора.', 'For yachts over 25 m, ask the operator in advance whether a berth is available.'),
    links: [{ kind: 'booking', href: 'https://www.iselmar.nl/passanten' }],
    evidence: evidence('https://www.iselmar.nl/passanten'),
  },
  'friese-hoek': {
    services: ['water', 'power'],
    evidence: evidence('https://www.friesehoek.nl/jachthaven/ligplaatsen/'),
  },
  enkhuizen: {
    services: ['water', 'power', 'showers', 'pumpOut'],
    evidence: evidence('https://www.buyshaven.nl/faciliteiten'),
  },
  forio: {
    services: ['water', 'power', 'showers'],
    evidence: evidence('https://www.marinadiforio.it/servizi'),
  },
  'yacht-haven': {
    berthing: ['pontoon'],
    services: ['water', 'power', 'fuel'],
    evidence: evidence('https://www.tyha.co.uk/marina-details/pyhmarinacom'),
  },
  'ao-po': {
    services: ['water', 'power', 'fuel', 'lift'],
    evidence: evidence('https://aopograndmarina.com/project/facilities/'),
  },
  airlie: {
    services: ['water', 'fuel', 'pumpOut'],
    evidence: evidence('https://www.coralseamarina.com/facilities/'),
  },
  funchal: {
    services: ['water', 'power', 'fuel', 'showers', 'laundry'],
    evidence: evidence('https://www.marinadofunchal.pt/islandmadeira/servicos/'),
  },
  'quinta-do-lorde': {
    berthing: ['pontoon'],
    services: ['water', 'power', 'fuel', 'repair', 'showers', 'laundry'],
    access: t('До захода свяжитесь с мариной по VHF 09. Команда марины укажет гостевое место.', 'До заходу зв’яжіться з мариною по VHF 09. Команда марини вкаже гостьове місце.', 'Call the marina on VHF 09 before entering for instructions on where to berth.'),
    links: [{ kind: 'arrival', href: 'https://quintadolorde.pt/en/services/' }],
    evidence: evidence(['https://quintadolorde.pt/en/services/', 'https://visitmadeira.com/en/what-to-do/sea-lovers/marinas-and-ports/quinta-do-lorde-marina/']),
  },
};


export const marinaPlanningById: Record<string, MarinaPlanning | undefined> = Object.fromEntries(
  Object.entries(marinaContacts).map(([id, contact]) => {
    const previous = verifiedProfiles[id];
    const added = additionalMarinaProfiles[id] ?? sicilyMarinaProfiles[id] ?? atlasBatchPlanning[id];
    const arrival = marinaArrival(id);
    const access = previous?.access ?? added?.access ?? arrival?.text ?? contact.note;
    if (!previous && !added && !access) return [id, undefined];

    return [id, {
      ...added,
      ...previous,
      access,
      evidence: {
        ...previous?.evidence,
        checkedAt: added?.evidence.checkedAt ?? previous?.evidence.checkedAt,
        sources: [...new Set([...(previous?.evidence.sources ?? []), ...(added?.evidence.sources ?? []), contact.website])],
        arrivalSources: arrival?.sources ?? (contact.note ? [contact.website] : undefined),
      },
    }];
  }),
);
