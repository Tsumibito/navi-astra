import type { SiteLocale } from '~/lib/site-locales.mjs';

export type MarinaFactCopy = Record<SiteLocale, string>;
type FactEvidence = { source: string; checkedAt: string };
type Fact = FactEvidence & {
  kind: 'capacity' | 'visitor' | 'draft' | 'depth' | 'restriction' | 'engine' | 'sails' | 'population' | 'provisions' | 'language';
  text: MarinaFactCopy;
};
type MarinaFacts = {
  overviewPoint?: FactEvidence & { coordinates: readonly [lon: number, lat: number] };
  facts: readonly Fact[];
};

const checkedAt = '2026-12-12';
const copy = (ru: string, ua: string, en: string, fr: string, de: string): MarinaFactCopy => ({ ru, ua, en, fr, de });
const fact = (kind: Fact['kind'], source: string, text: MarinaFactCopy): Fact => ({ kind, source, checkedAt, text });
const point = (lon: number, lat: number, source: string) => ({ coordinates: [lon, lat] as const, source, checkedAt });
const ignOrtho = 'https://www.data.gouv.fr/datasets/bd-ortho-r';
const minimes = 'https://www.portlarochelle.com/bassins-et-services/port-des-minimes-la-rochelle-3/';
const plomb = 'https://la.charente-maritime.fr/ports-plaisance/plomb';
const saintMartin = 'https://la.charente-maritime.fr/ports-plaisance/saint-martin-de-re';
const bonifacio = 'https://www.bonifacio-marina.corsica/fr/';
const andratx = 'https://www.portsib.es/en/puerto/port-dandratx/';

export const marinaVerifiedFacts: Record<string, MarinaFacts | undefined> = {
  'les-minimes': {
    overviewPoint: point(-1.167, 46.145, ignOrtho),
    facts: [
      fact('capacity', minimes, copy(
        '5 157 мест на воде, в том числе 400 гостевых, по данным порта Ла-Рошели.',
        '5 157 місць на воді, зокрема 400 гостьових, за даними порту Ла-Рошелі.',
        'La Rochelle’s port authority lists 5,157 afloat berths, including 400 visitor berths.',
        'Le port de La Rochelle annonce 5 157 places à flot, dont 400 pour les visiteurs.',
        'Der Hafen La Rochelle meldet 5.157 Liegeplätze im Wasser, davon 400 für Gäste.',
      )),
      fact('engine', 'https://escaletechnic17.fr/fr', copy(
        'Escale Technic 17, 11 rue de la Frégate, Aytré. Механика и судовая электроника. Приём уточняйте в мастерской.',
        'Escale Technic 17, 11 rue de la Frégate, Aytré. Механіка й суднова електроніка. Приймання уточнюйте в майстерні.',
        'Escale Technic 17, 11 rue de la Frégate, Aytré. Marine mechanics and electronics. Check availability with the workshop.',
        'Escale Technic 17, 11 rue de la Frégate, Aytré. Mécanique et électronique marine. Prenez contact avec l’atelier.',
        'Escale Technic 17, 11 rue de la Frégate, Aytré. Bootsmotoren und Bordelektronik. Termine direkt bei der Werkstatt erfragen.',
      )),
      fact('sails', 'https://www.dagosails.com/qui-sommes-nous', copy(
        'Dagosails — независимая парусная мастерская в районе Ле-Миним. Ремонт согласуйте напрямую.',
        'Dagosails — незалежна вітрильна майстерня в районі Ле-Мінім. Ремонт узгоджуйте безпосередньо.',
        'Dagosails is an independent sail loft in Les Minimes. Arrange repairs directly with the workshop.',
        'Dagosails est une voilerie indépendante aux Minimes. Convenez des réparations directement avec l’atelier.',
        'Dagosails ist eine unabhängige Segelmacherei in Les Minimes. Reparaturen direkt mit der Werkstatt vereinbaren.',
      )),
      fact('population', 'https://www.insee.fr/fr/statistiques/8643952?geo=COM-17300', copy(
        'Ла-Рошель: 79 851 житель в границах муниципалитета по переписи 2023 года.',
        'Ла-Рошель: 79 851 житель у межах муніципалітету за переписом 2023 року.',
        'La Rochelle: 79,851 residents in the municipality in the 2023 census.',
        'La Rochelle : 79 851 habitants dans la commune au recensement de 2023.',
        'La Rochelle: 79.851 Einwohner im Gemeindegebiet laut Volkszählung 2023.',
      )),
    ],
  },
  'port-du-plomb': {
    overviewPoint: point(-1.20065, 46.20182, 'https://www.openstreetmap.org/way/519104138'),
    facts: [
      fact('capacity', plomb, copy(
        '70 мест на осыхающих понтонах, ещё 20 мест на сваях.',
        '70 місць на осихаючих понтонах, ще 20 місць біля паль.',
        '70 berths on drying pontoons and another 20 at piles.',
        '70 places sur pontons à l’échouage et 20 places sur pieux.',
        '70 Plätze an trockenfallenden Schwimmstegen und weitere 20 an Dalben.',
      )),
    ],
  },
  'saint-martin': {
    overviewPoint: point(-1.36683, 46.20548, ignOrtho),
    facts: [
      fact('capacity', saintMartin, copy(
        'Департамент указывает 220 мест, включая причальные стенки и осыхающие понтоны.',
        'Департамент указує 220 місць, зокрема біля причальних стінок і на осихаючих понтонах.',
        'The département lists 220 berths, including quays and drying pontoons.',
        'Le Département annonce 220 places, notamment à quai et sur pontons à l’échouage.',
        'Das Département nennt 220 Plätze, unter anderem an Kais und trockenfallenden Stegen.',
      )),
      fact('visitor', saintMartin, copy(
        '40–50 мест для гостей в бассейне со шлюзом, со швартовкой борт к борту. На гостевом понтоне у большого мола указано ещё 20–25 мест.',
        '40–50 гостьових місць у басейні зі шлюзом, зі швартуванням борт до борту. На гостьовому понтоні біля великого молу вказано ще 20–25 місць.',
        '40–50 visitor places in the locked basin, with rafting. Another 20–25 are listed on the Grand Môle visitor pontoon.',
        '40 à 50 places visiteurs à couple dans le bassin à flot. Le ponton du Grand Môle compte 20 à 25 places visiteurs supplémentaires.',
        '40–50 Gastplätze im Schleusenbecken, mit Liegen im Päckchen. Weitere 20–25 Gastplätze nennt die Hafeninfo am Steg der Grand Môle.',
      )),
      fact('draft', saintMartin, copy(
        'Для бассейна со шлюзом указана осадка 2,5 м. Сверьте окно шлюзования и допуск вашей яхты с портом.',
        'Для басейну зі шлюзом указана осадка 2,5 м. Звірте вікно шлюзування й допуск вашої яхти з портом.',
        'The port lists a draught of 2.5 m for the locked basin. Confirm the lock window and your boat’s eligibility with the harbour office.',
        'Le tirant d’eau indiqué pour le bassin à flot est de 2,5 m. Vérifiez le créneau de l’écluse et l’admission du bateau avec le port.',
        'Für das Schleusenbecken sind 2,5 m Tiefgang angegeben. Schleusenzeit und Eignung des Liegeplatzes beim Hafen bestätigen.',
      )),
      fact('restriction', saintMartin, copy(
        'Катамараны в бассейн со шлюзом не допускают. Для судов длиннее 14 м порт просит связаться с ним за 24 часа.',
        'Катамарани в басейн зі шлюзом не допускають. Для суден довших за 14 м порт просить зв’язатися з ним за 24 години.',
        'Catamarans are prohibited in the locked basin. The harbour office asks boats over 14 m to contact it 24 hours before arrival.',
        'Les catamarans sont interdits dans le bassin à flot. Pour un bateau de plus de 14 m, le port demande un contact 24 h avant l’arrivée.',
        'Katamarane sind im Schleusenbecken nicht zugelassen. Bei Booten über 14 m bittet der Hafen um Kontakt 24 Stunden vor der Ankunft.',
      )),
    ],
  },
  bonifacio: {
    facts: [
      fact('capacity', bonifacio, copy(
        '350 мест, в том числе 150 гостевых. Свободное место на дату захода подтверждает капитания.',
        '350 місць, зокрема 150 гостьових. Вільне місце на дату заходу підтверджує капітанія.',
        '350 berths, including 150 for visitors. Confirm availability for your date with the harbour office.',
        '350 places, dont 150 pour les plaisanciers de passage. Confirmez la disponibilité auprès de la capitainerie.',
        '350 Liegeplätze, davon 150 für Gäste. Die Verfügbarkeit zum gewünschten Termin bei der Hafenmeisterei erfragen.',
      )),
      fact('provisions', 'https://bonifacio.fr/a-voir-a-faire/services-sur-place/pour-le-quotidien/', copy(
        'Два супермаркета у порта, рядом с зоной краткой остановки машин. Запасы удобно пополнить до подъёма в цитадель.',
        'Два супермаркети біля порту, поруч із зоною короткої зупинки авто. Запаси зручно поповнити до підйому в цитадель.',
        'Two supermarkets are by the harbour near the drop-off area. Stock up before walking uphill to the citadel.',
        'Deux supermarchés se trouvent sur le port, près de la dépose-minute. Faites les provisions avant de monter à la citadelle.',
        'Zwei Supermärkte liegen am Hafen nahe der Kurzhaltezone. Proviant lässt sich vor dem Aufstieg zur Zitadelle einkaufen.',
      )),
    ],
  },
  'port-d-andratx': {
    facts: [
      fact('visitor', andratx, copy(
        'Муниципальные места PortsIB и причалы Club de Vela ведут разные операторы. Уточните, кому отправлена заявка и к какому причалу идти.',
        'Муніципальними місцями PortsIB і причалами Club de Vela керують різні оператори. Уточніть, кому надіслано заявку й до якого причалу прямувати.',
        'PortsIB and Club de Vela manage separate berths. Confirm who has your request and which quay you have been assigned.',
        'PortsIB et le Club de Vela gèrent des places distinctes. Confirmez le destinataire de votre demande et le quai attribué.',
        'PortsIB und Club de Vela verwalten getrennte Liegeplätze. Klären Sie, wer Ihre Anfrage bearbeitet und an welchem Kai Ihr Platz liegt.',
      )),
    ],
  },
};
