import { atlasBatchContacts } from './atlas-harbour-content';
import { campaniaNaplesContacts } from './campania-naples';
import { amalfiCilentoContacts } from './campania-amalfi-cilento';
import { naplesCoastMarinaContacts } from './naples-coast-ports';
import { iberianMarinaContacts } from './iberian-ports';
import { lazioMarinaContacts } from './lazio';
import { tuscanyMarinaContacts } from './tuscany';
import { liguriaMarinaContacts } from './liguria';
import { sicilyMarinaContacts } from './sicily';
import { provenceMarinaContacts } from './provence-harbours';

type Localized = readonly [ru: string, ua: string, en: string];
type Radio = { channel: string; name?: string; purpose?: Localized };
type Phone = { number: string; menu?: number; purpose?: Localized };

export interface MarinaContact {
  name: string;
  displayName?: Localized;
  address: string;
  phones: Phone[];
  radio: Radio[];
  website: string;
  plan?: string;
  note?: Localized;
  details?: readonly { name: string; note: Localized }[];
}

const portRochelle = '+33 5 46 44 41 20';
const boarding: Localized = ['Гостевые буи и сезонный катер', 'Гостьові буї й сезонний катер', 'Visitor moorings and seasonal launch'];
const fuel: Localized = ['Топливный причал', 'Паливний причал', 'Fuel dock'];

export const marinaContacts: Record<string, MarinaContact> = {
  ...atlasBatchContacts,
  ...iberianMarinaContacts,
  ...provenceMarinaContacts,
  ...liguriaMarinaContacts,
  ...tuscanyMarinaContacts,
  ...lazioMarinaContacts,
  ...naplesCoastMarinaContacts,
  ...campaniaNaplesContacts,
  ...amalfiCilentoContacts,
  ...sicilyMarinaContacts,
  nice: {
    name: 'Port de Nice · Service Plaisance', address: 'Quai d’Entrecasteaux, 06300 Nice',
    phones: [{ number: '+33 4 92 00 42 14' }], radio: [{ channel: '09', name: 'Service Plaisance' }],
    website: 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-nice/',
  },
  villefranche: {
    name: 'Port de la Darse', address: 'Port de la Darse, 06230 Villefranche-sur-Mer',
    phones: [{ number: '+33 4 89 04 53 70' }], radio: [{ channel: '09' }],
    website: 'https://ports-villefranche.departement06.fr/capitainerie-du-port-de-la-darse',
  },
  'villefranche-sante': {
    name: 'Port de la Santé', address: 'Port de la Santé, 06230 Villefranche-sur-Mer',
    phones: [{ number: '+33 4 93 01 88 43' }], radio: [{ channel: '09' }],
    website: 'https://ports-villefranche.departement06.fr/',
  },
  'saint-jean-cap-ferrat': {
    name: 'Port de Saint-Jean-Cap-Ferrat', address: 'Terre-plein du port, 06230 Saint-Jean-Cap-Ferrat',
    phones: [{ number: '+33 4 93 76 45 45' }], radio: [{ channel: '09' }],
    website: 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-saint-jean-cap-ferrat/',
  },
  'beaulieu-sur-mer': {
    name: 'Beaulieu Plaisance', address: 'Boulevard Maréchal Leclerc, 06310 Beaulieu-sur-Mer',
    phones: [{ number: '+33 4 93 01 10 49' }], radio: [{ channel: '09' }],
    website: 'https://beaulieu.portsdazur.org/marina/',
  },
  'beaulieu-fourmis': {
    name: 'Port des Fourmis', address: 'Avenue Fernand Dunan, 06310 Beaulieu-sur-Mer',
    phones: [{ number: '+33 4 93 01 11 09' }], radio: [{ channel: '09' }],
    website: 'https://www.nicecotedazur.org/metropole/territoire/les-ports-dazur/port-de-beaulieu-fourmis/',
  },
  'cap-dail': {
    name: 'Port de Cap d’Ail', address: 'Capitainerie, Port de Cap d’Ail, 06320 Cap d’Ail',
    phones: [{ number: '+33 4 93 78 28 46' }], radio: [{ channel: '09' }],
    website: 'https://www.portdecapdail.fr/nous-contacter/',
  },
  menton: {
    name: 'Vieux Port de Menton', address: 'Quai Napoléon III, 06500 Menton',
    phones: [{ number: '+33 4 92 01 07 30' }], radio: [{ channel: '09', name: 'Vieux Port' }],
    website: 'https://www.ports-menton.fr/',
    plan: 'https://reservations.ports-menton.fr/fr/plan-acces',
  },
  'menton-garavan': {
    name: 'Port de Garavan', address: 'Terre-Plein du Nouveau Port, 06500 Menton',
    phones: [{ number: '+33 4 92 01 07 30' }], radio: [{ channel: '09', name: 'Garavan' }],
    website: 'https://www.ports-menton.fr/',
    plan: 'https://reservations.ports-menton.fr/fr/plan-acces',
  },
  cannes: {
    name: 'IGY Vieux-Port de Cannes', address: 'Promenade de la Pantiero, 06400 Cannes',
    phones: [{ number: '+33 4 92 98 70 21' }], radio: [{ channel: '12', name: 'Cannes Port' }],
    website: 'https://www.igymarinas.com/marinas/igy-vieux-port-de-cannes/',
    plan: 'https://www.igymarinas.com/wp-content/uploads/2022/11/Vieux-Port-De-Cannes-map.pdf',
  },
  'port-canto': {
    name: 'Port Pierre Canto', address: 'Boulevard de la Croisette, 06400 Cannes',
    phones: [{ number: '+33 4 92 18 84 84' }], radio: [{ channel: '09', name: 'Port Canto' }],
    website: 'https://www.cannes.com/en/boating-beaches/ports-of-cannes/port-canto.html/',
  },
  antibes: {
    name: 'Port Vauban', address: 'Avenue de Verdun, 06600 Antibes',
    phones: [{ number: '+33 4 92 91 60 00' }], radio: [{ channel: '09', name: 'Port Vauban' }],
    website: 'https://portvauban.yachts/access-navigation/',
  },
  'ocean-village': {
    name: 'Ocean Village & Marina Bay', address: 'Marina Bay, GX11 1AA Gibraltar',
    phones: [{ number: '+350 200 73300' }], radio: [{ channel: '71', name: 'Ocean Village & Marina Bay' }],
    website: 'https://marinabay.gi/', plan: 'https://marinabay.gi/berthing-pilotage/',
  },
  'queensway-quay': {
    name: 'Queensway Quay Marina', address: 'Ragged Staff Wharf, Queensway, Gibraltar',
    phones: [{ number: '+350 200 44700' }], radio: [{ channel: '71', name: 'Queensway Quay Marina' }],
    website: 'https://queenswayquay.com/', plan: 'https://queenswayquay.com/useful-information-for-berth-holders/',
  },
  'la-linea': {
    name: 'Alcaidesa Marina', address: 'Av. Príncipe de Asturias s/n, Torre de Control, 11300 La Línea de la Concepción',
    phones: [{ number: '+34 956 021 660' }], radio: [{ channel: '9', name: 'Alcaidesa Marina' }],
    website: 'https://alcaidesamarina.com/en/contact/', plan: 'https://alcaidesamarina.com/en/services/facilities-and-services/',
  },
  sotogrande: {
    name: 'Puerto Sotogrande', address: 'Torre de Control, 11310 Sotogrande, San Roque',
    phones: [{ number: '+34 956 790 000' }], radio: [{ channel: '9', name: 'Puerto Sotogrande' }],
    website: 'https://puertosotogrande.es/en/contact/',
  },
  ceuta: {
    name: 'Marina de Ceuta', address: 'Puerto Deportivo, 51001 Ceuta',
    phones: [{ number: '+34 956 525 001' }], radio: [{ channel: '9', name: 'Marina de Ceuta' }],
    website: 'https://marinaceuta.com/contacto/', plan: 'https://marinaceuta.com/el-puerto/',
  },
  tangier: {
    name: 'Tanja Marina Bay International', address: 'Port de Tanger Ville, 90000 Tanger',
    phones: [{ number: '+212 539 331 717' }], radio: [{ channel: '11', name: 'Tanger Ville · Capitainerie' }],
    website: 'https://www.tangerport.com/contact', plan: 'https://www.tangerport.com/marina',
  },
  lemmer: {
    name: 'Jachthaven Iselmar', address: 'Plattedijk 16, 8531 PC Lemmer',
    phones: [{ number: '+31 514 569096' }], radio: [],
    website: 'https://www.iselmar.nl/passanten', plan: 'https://app.iselmar.nl/jachthaven/',
  },
  'friese-hoek': {
    name: 'Jachthaven Friese Hoek', address: 'Vuurtorenweg 19, 8531 HJ Lemmer',
    phones: [{ number: '+31 88 050 4130' }], radio: [],
    website: 'https://www.friesehoek.nl/en/berth-friese-hoek/',
    plan: 'https://www.friesehoek.nl/wp-content/uploads/2022/12/Havenplattegronden_FrieseHoek-DEF.pdf',
  },
  enkhuizen: {
    name: 'Buyshaven', address: 'Flevolaan 6, 1601 MA Enkhuizen',
    phones: [{ number: '+31 6 3013 6854' }], radio: [{ channel: '31', name: 'Buyshaven' }],
    website: 'https://www.buyshaven.nl/transients', plan: 'https://www.buyshaven.nl/passanten',
  },
  nieuwpoort: {
    name: 'KYCN Nieuwpoort', address: 'Krommehoek 2, 8620 Nieuwpoort',
    phones: [{ number: '+32 58 23 44 13' }], radio: [{ channel: '31', name: 'KYCN' }],
    website: 'https://www.kycn.be/nl/contact', plan: 'https://www.kycn.be/nl/bezoekers',
  },
  'vlaamse-yachthaven': {
    name: 'Vlaamse Yachthaven Nieuwpoort', address: 'Watersportlaan 11, 8620 Nieuwpoort',
    phones: [{ number: '+32 58 23 52 32' }], radio: [{ channel: '8', name: 'Vlaamse Yachthaven' }],
    website: 'https://vynieuwpoort.be/en/contact/', plan: 'https://vynieuwpoort.be/haven/',
  },
  'westhoek-marina': {
    name: 'Westhoek Marina', address: 'Brugsevaart 48, 8620 Nieuwpoort',
    phones: [{ number: '+32 58 31 23 09', purpose: ['Аренда лодки', 'Оренда човна', 'Boat hire'] }], radio: [],
    website: 'https://www.jacht-huren.be/locatie/',
    plan: 'https://www.jacht-huren.be/wp-content/uploads/2022/01/Vaarkaart-Westhoek.pdf',
  },
  tijdok: {
    name: 'BZYC · Tijdokhaven', address: 'Tijdokstraat 19, 8380 Zeebrugge',
    phones: [{ number: '+32 472 67 63 94' }], radio: [{ channel: '12', name: 'BZYC' }],
    website: 'https://www.bzyc.be/basis-zeebrugge/', plan: 'https://www.bzyc.be/algemeen/',
  },
  zeebrugge: {
    name: 'RBSC Zeebrugge · Prins Albert-dok', address: 'Rederskaai 1, 8380 Zeebrugge',
    phones: [{ number: '+32 496 78 90 53' }],
    radio: [
      { channel: '71', name: 'Port Control', purpose: ['Вход в коммерческий порт', 'Вхід до комерційного порту', 'Commercial harbour entry'] },
      { channel: '31', name: 'RBSC', purpose: ['Гостевой причал', 'Гостьовий причал', 'Visitor berths'] },
    ],
    website: 'https://www.rbsc.be/nl/Marinazbg', plan: 'https://www.rbsc.be/nl/approachzeebrugge',
  },
  hamble: {
    name: 'Hamble Point Marina', address: 'School Lane, Hamble, Southampton, SO31 4NB',
    phones: [{ number: '+44 23 8045 2464' }],
    radio: [{ channel: '80', name: 'Hamble Point Marina' }],
    website: 'https://www.mdlmarinas.co.uk/marinas/mdl-hamble-point-marina/directions/',
    plan: 'https://www.mdlmarinas.co.uk/marinas/mdl-hamble-point-marina/marina-plan/',
  },
  'port-hamble': {
    name: 'Port Hamble Marina', address: 'Satchell Lane, Hamble, Southampton, SO31 4QD',
    phones: [{ number: '+44 23 8045 2741' }], radio: [{ channel: '80', name: 'Port Hamble Marina' }],
    website: 'https://www.mdlmarinas.co.uk/marinas/mdl-port-hamble-marina/directions/',
    plan: 'https://www.mdlmarinas.co.uk/marinas/mdl-port-hamble-marina/marina-plan/',
  },
  cowes: {
    name: 'Cowes Yacht Haven', address: 'Vectis Yard, High Street, Cowes, PO31 7BD',
    phones: [{ number: '+44 1983 299975' }], radio: [{ channel: '80', name: 'Cowes Yacht Haven' }],
    website: 'https://www.cowesyachthaven.com/visiting-by-sea/',
    plan: 'https://www.cowesyachthaven.com/wp-content/uploads/Berth-Plan-New-Numbering.pdf',
  },
  portsmouth: {
    name: 'Gunwharf Quays Marina', address: 'Gunwharf Quays, Portsmouth, PO1 3TZ',
    phones: [{ number: '+44 23 9283 6732' }],
    radio: [
      { channel: '80', name: 'Gunwharf Quays Marina', purpose: ['Причал и гостевое место', 'Причал і гостьове місце', 'Berthing and visitor enquiries'] },
      { channel: '11', name: 'King’s Harbour Master', purpose: ['Разрешение на пересечение гавани', 'Дозвіл на перетин гавані', 'Permission to cross the harbour'] },
    ],
    website: 'https://www.gunwharf-quays.com/en/plan-my-visit/gunwharf-quays-marina',
    plan: 'https://www.royalnavy.mod.uk/khm/portsmouth/safety-and-regulations/regulations/entering-the-harbour',
  },
  procida: {
    name: 'Marina di Procida · Marina Grande', address: 'Via Roma 1, 80079 Procida',
    phones: [{ number: '+39 081 896 9668' }, { number: '+39 345 692 3063', purpose: ['Дежурный телефон', 'Черговий телефон', 'Duty phone'] }],
    radio: [{ channel: '06' }],
    website: 'https://marinedi.com/en/marina-di-procida/',
  },
  'chiaiolella-ippocampo': {
    name: 'Ippocampo · Chiaiolella', address: 'Lato Ovest snc, Via Marina Chiaiolella, 80079 Procida',
    phones: [{ number: '+39 081 180 87940' }], radio: [],
    website: 'https://www.ippocampoprocida.com/ormeggio/',
  },
  pozzuoli: {
    name: 'Marina Sud Cantieri', address: 'Via Fasano 23–31, 80078 Pozzuoli',
    phones: [{ number: '+39 081 526 1140' }],
    radio: [{ channel: '08' }],
    website: 'https://www.sudcantieri.it/newsite/sudcantieri-marina/',
    plan: 'https://www.dreamyachtcharter.com/wp-content/uploads/nausys/base_documents/842444/BaseGuide_Bareboat_EN-69b11d9ab85d8-Naples.pdf#page=2',
  },
  palma: {
    name: 'La Lonja Marina Charter', address: 'Muelle La Lonja s/n, 07012 Palma',
    phones: [{ number: '+34 634 279 890' }], radio: [],
    website: 'https://www.lalonjamarinacharter.com/',
    plan: 'https://www.portsdebalears.com/sites/default/files/Pl%C3%A0nol%20port%20de%20Palma%202025_0.pdf',
    note: ['Уточните гостевое место и время подхода у марины. Для чартерной приёмки подтвердите понтон у оператора.', 'Уточніть гостьове місце й час підходу в марині. Для чартерного приймання підтвердьте понтон в оператора.', 'Check visitor availability and arrival time with the marina. Confirm your handover pontoon with the charter operator.'],
  },
  'port-de-soller': {
    name: 'PortsIB · Port de Sóller', address: 'C/ Moll comercial s/n, 07108 Sóller',
    phones: [{ number: '+34 971 186 129' }], radio: [{ channel: '08' }],
    website: 'https://www.portsib.es/puerto/port-de-soller/',
  },
  'port-d-alcudia': {
    name: 'Alcudiamar', address: 'Passeig Marítim, 1, 07400 Port d’Alcúdia',
    phones: [{ number: '+34 971 546 000' }], radio: [{ channel: '09' }],
    website: 'https://www.alcudiamar.es/en/docking',
    plan: 'https://www.alcudiamar.es/storage/app/uploads/public/6a0/30e/83b/6a030e83bacfc063587097.pdf#page=27',
  },
  'les-minimes': {
    name: 'Les Minimes', address: 'Avenue Antoine Albeau, 17026 La Rochelle Cedex 1',
    phones: [{ number: portRochelle, menu: 3 }],
    radio: [{ channel: '09', name: 'Capitainerie des Minimes' }],
    website: 'https://www.portlarochelle.com/bassins-et-services/port-des-minimes-la-rochelle-3/',
    plan: 'https://www.portlarochelle.com/le-plan-des-bassins/',
    note: [
      'Капитания дежурит круглосуточно. В марине четыре бассейна: Bout Blanc, Marillac, Lazaret и Tamaris. При подходе уточните бассейн, понтон и место.',
      'Капітанія чергує цілодобово. У марині чотири басейни: Bout Blanc, Marillac, Lazaret і Tamaris. На підході уточніть басейн, понтон і місце.',
      'The harbour office operates around the clock. Les Minimes has four basins: Bout Blanc, Marillac, Lazaret and Tamaris. Confirm your basin, pontoon and berth on approach.',
    ],
  },
  'vieux-port': {
    name: 'Vieux Port', address: 'Rue de l’Armide, 17000 La Rochelle',
    phones: [
      { number: portRochelle, menu: 2 },
      { number: portRochelle, menu: 4, purpose: ['Шлюзы и мосты', 'Шлюзи й мости', 'Locks and bridges'] },
    ],
    radio: [{ channel: '09', name: 'Vieux-Port' }],
    website: 'https://www.portlarochelle.com/bassins-et-services/vieux-port-2/',
    plan: 'https://www.portlarochelle.com/le-plan-des-bassins/',
    note: [
      'Проход в приливные бассейны согласуют минимум за час. Ночной проход бронируют до 17:00 предыдущего дня.',
      'Прохід до припливних басейнів погоджують щонайменше за годину. Нічний прохід бронюють до 17:00 попереднього дня.',
      'Book passage to either tidal basin at least one hour ahead. For a night passage, book by 17:00 the previous day.',
    ],
    details: [
      { name: 'Havre d’échouage', note: ['Осыхающий бассейн. Уточните у капитании, подходит ли он вашей лодке.', 'Осихаючий басейн. Уточніть у капітанії, чи підходить він вашому човну.', 'Drying basin. Ask the harbour office whether it suits your boat.'] },
      { name: 'Bassin des Yachts', note: ['Пешеходный мост открывается по расписанию и по заявке.', 'Пішохідний міст відкривають за розкладом і за заявкою.', 'The footbridge opens at scheduled times on request.'] },
      { name: 'Bassin des Chalutiers', note: ['У подъёмного моста Scherzer своё расписание. Его публикует порт.', 'Підйомний міст Scherzer має окремий розклад. Його публікує порт.', 'The Scherzer lifting bridge has a separate schedule published by the port.'] },
    ],
  },
  'port-neuf': {
    name: 'Port-Neuf', address: 'Anse de Port-Neuf, La Rochelle',
    phones: [{ number: portRochelle, menu: 3 }],
    radio: [],
    website: 'https://www.portlarochelle.com/bassins-et-services/port-neuf/',
    note: [
      'Осыхающие швартовные буи и хранение на берегу. Вопросы по месту и доступу принимает капитания Ле-Миним.',
      'Швартовні буї в зоні осихання та зберігання на березі. Питання про місце й доступ приймає капітанія Ле-Мінім.',
      'Drying moorings and shore storage. Contact the Les Minimes harbour office about availability and access.',
    ],
  },
  'saint-martin': {
    name: 'Port de Saint-Martin-de-Ré', address: 'Quai Daniel Rivaille, 17410 Saint-Martin-de-Ré',
    phones: [{ number: '+33 5 46 09 26 69' }], radio: [{ channel: '09' }],
    website: 'https://la.charente-maritime.fr/ports-plaisance/saint-martin-de-re',
  },
  'la-flotte': {
    name: 'Port de La Flotte', address: '1 quai de Sénac, 17630 La Flotte',
    phones: [{ number: '+33 5 46 09 67 66' }], radio: [{ channel: '09' }],
    website: 'https://la.charente-maritime.fr/ports-plaisance/la-flotte',
  },
  'aix-port': {
    name: 'Port de l’Île d’Aix', address: 'Port de l’Île d’Aix, 17123 Île-d’Aix',
    phones: [{ number: '+33 6 21 38 02 12' }, { number: '+33 6 71 30 09 31', purpose: boarding }],
    radio: [{ channel: '09' }],
    website: 'https://la.charente-maritime.fr/ports-plaisance/port-lile-daix',
  },
  boyardville: {
    name: 'Port de Boyardville', address: 'Quai du 158ᵉ Régiment d’Infanterie, 17190 Saint-Georges-d’Oléron',
    phones: [{ number: '+33 7 89 04 02 51' }], radio: [{ channel: '09' }],
    website: 'https://la.charente-maritime.fr/ports-plaisance/port-boyardville',
  },
  'saint-denis': {
    name: 'Port de Saint-Denis-d’Oléron', address: 'Rue de la Capitainerie, 17650 Saint-Denis-d’Oléron',
    phones: [{ number: '+33 5 46 47 97 97' }], radio: [{ channel: '09' }],
    website: 'https://www.port-oleron.com/contact-acces/',
  },
  alimos: {
    name: 'Alimos Marina', address: 'Posidonos Avenue, 17455 Alimos',
    phones: [{ number: '+30 210 988 0000' }], radio: [{ channel: '71' }],
    website: 'https://alimos-marina.gr/en/epikoinonia/',
  },
  poros: {
    name: 'Poros Municipal Port Organization', address: '22 Kostelenou, 180 20 Poros',
    phones: [{ number: '+30 22980 29120' }], radio: [{ channel: '09' }],
    website: 'https://portofporos.gr/contact-poros-municipal-port-organization.html',
  },
  aegina: {
    name: 'Aegina Port Authority', address: '2 Aiakou, 18010 Aegina',
    phones: [{ number: '+30 22970 25734' }], radio: [],
    website: 'https://www.hcg.gr/el/epikoinwnia/limenikes-arxes/',
  },
  hydra: {
    name: 'Hydra Port Authority', address: 'Hydra, 18040 Hydra',
    phones: [{ number: '+30 22980 52279' }], radio: [],
    website: 'https://www.hcg.gr/el/epikoinwnia/limenikes-arxes/',
  },
  gouvia: {
    name: 'D-Marin Gouvia', address: 'Tzavros, 49083 Corfu',
    phones: [{ number: '+30 26610 99500' }], radio: [{ channel: '69' }],
    website: 'https://www.d-marin.com/en/marinas/gouvia/',
  },
  lefkas: {
    name: 'D-Marin Lefkas', address: 'East Shore, 31100 Lefkas',
    phones: [{ number: '+30 26450 26645' }], radio: [{ channel: '69' }],
    website: 'https://www.d-marin.com/en/marinas/lefkas/',
  },
  portisco: {
    name: 'IGY Portisco Marina', address: 'Strada Panoramica Costa Smeralda km 0,100, 07026 Olbia',
    phones: [{ number: '+39 0789 33520' }, { number: '+39 393 916 3064', purpose: fuel }],
    radio: [{ channel: '69' }, { channel: '71', purpose: fuel }],
    website: 'https://www.igymarinas.com/it/marinas/igy-portisco-marina/marina-services/',
  },
  bonifacio: {
    name: 'Bonifacio Marina', address: 'Port de Plaisance, 20169 Bonifacio',
    phones: [{ number: '+33 4 95 73 10 07' }], radio: [{ channel: '09' }],
    website: 'https://www.bonifacio-marina.corsica/fr/informations-navigateurs/',
  },
  'yacht-haven': {
    name: 'Phuket Yacht Haven', address: '141/2 Moo 2, Mai Khao, Thalang, Phuket 83110',
    phones: [{ number: '+66 76 397 908' }], radio: [{ channel: '68' }],
    website: 'https://www.pyhmarina.com/arrival-info-by-sea.php',
  },
  'ao-po': {
    name: 'Ao Po Grand Marina', address: '113/1 Moo 6, Pa Klok, Thalang, Phuket 83110',
    phones: [{ number: '+66 76 336 200' }], radio: [{ channel: '69' }],
    website: 'https://aopograndmarina.com/project/contact-us/',
  },
  airlie: {
    name: 'Coral Sea Marina', address: '1–3 Shingley Drive, Airlie Beach QLD 4802',
    phones: [{ number: '+61 7 4946 2400' }],
    radio: [{ channel: '09', name: 'Coral Sea Marina', purpose: ['В часы работы', 'У робочий час', 'During office hours'] }],
    website: 'https://www.coralseamarina.com/berthing/',
  },
  eden: {
    name: 'Eden Island Marina', address: 'Marina House, Eden Island Marina, Mahé',
    phones: [{ number: '+248 4 346 300' }],
    radio: [{ channel: '16', name: 'Port Control', purpose: ['Сообщить о прибытии в Port Victoria', 'Повідомити про прибуття до Port Victoria', 'Report arrival in Port Victoria'] }],
    website: 'https://edenislandmarina.com/seychelles-entrance-exit-requirements-for-visiting-yachts/',
  },
};

export const charenteMarinas = {
  'la-rochelle': ['les-minimes', 'vieux-port', 'port-neuf'],
  'ile-de-re': ['saint-martin', 'la-flotte'],
  'ile-d-aix': ['aix-port'],
  'ile-d-oleron': ['boyardville', 'saint-denis'],
};
