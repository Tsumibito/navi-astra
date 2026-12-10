import { atlasHarbourPlaceIds, atlasHarbourRegionIds } from '../data/geography/atlas-harbour-batches.mjs';
import { iberianPlaceIds } from './iberian-sailing-paths.mjs';
import { sailingBasins } from '../data/geography/sailing-basins.mjs';
import { sailingDestinations } from '../data/geography/sailing-destinations.mjs';

export const worldGuideIds = [...new Set(['liguria', 'tuscany', 'lazio', 'strait-of-gibraltar', 'ijsselmeer', 'belgian-coast', 'solent', 'mallorca', 'northern-sardinia', 'southern-corsica', 'gulf-of-naples', 'amalfi-cilento', 'sicily', 'la-rochelle-charente-islands', 'stockholm-archipelago', 'seychelles-inner-islands', 'phuket-phang-nga', 'whitsundays', ...Object.keys(iberianPlaceIds), ...atlasHarbourRegionIds])];

export const worldSailingPath = (locale, region = '') =>
  `/${locale}/sailing-regions/${region ? region + '/' : ''}`;

export const sailingBasinIds = Object.keys(sailingBasins);
export const sailingBasinPath = (locale, basin) => `${worldSailingPath(locale)}basins/${basin}/`;

export const sailingCountryIds = Object.keys(sailingDestinations).filter(id => id !== 'greece');
export const sailingCountryPath = (locale, country) => country === 'greece'
  ? `/${locale}/greece-sailing/`
  : `${worldSailingPath(locale)}countries/${country}/`;

export const sailingCoastRoutes = Object.entries(sailingDestinations)
  .filter(([, [, basins]]) => basins.length > 1)
  .flatMap(([country, [, basins]]) => basins.map(basin => ({ basin, country })));
export const sailingCoastPath = (locale, basin, country) => `${sailingBasinPath(locale, basin)}${country}/`;
export const rivieraCoastGroups = /** @type {const} */ ({
  'marseille-calanques': {
    title: ['Марсель и каланки', 'Марсель і каланки', 'Marseille and the Calanques'],
    airport: 'marseille-provence',
    places: ['marseille', 'cassis', 'la-ciotat', 'saint-cyr-sur-mer'],
  },
  'toulon-hyeres': {
    title: ['Тулон, Йер и Золотые острова', 'Тулон, Єр і Золоті острови', 'Toulon, Hyères and the Golden Islands'],
    airport: 'toulon-hyeres',
    places: ['bandol', 'sanary-sur-mer', 'le-brusc', 'saint-mandrier', 'toulon', 'hyeres', 'porquerolles', 'port-cros', 'le-lavandou'],
  },
  'saint-tropez-esterel': {
    title: ['Залив Сен-Тропе и Эстерель', 'Затока Сен-Тропе й Естерель', 'Saint-Tropez and the Estérel'],
    airport: 'nice-cote-d-azur',
    places: ['cavalaire', 'saint-tropez', 'port-grimaud', 'sainte-maxime', 'frejus', 'saint-raphael', 'theoule-sur-mer'],
  },
  'cannes-menton': {
    title: ['От Канн до Ментона', 'Від Канн до Ментони', 'From Cannes to Menton'],
    airport: 'nice-cote-d-azur',
    places: ['cannes', 'antibes', 'nice', 'villefranche', 'saint-jean-cap-ferrat', 'beaulieu-sur-mer', 'cap-dail', 'menton'],
  },
});
export const rivieraPlaceIds = Object.values(rivieraCoastGroups).flatMap(group => group.places);
export const rivieraPlacePath = (locale, place) => `${sailingCoastPath(locale, 'french-riviera', 'france')}${place}/`;

export const charenteGuideId = 'la-rochelle-charente-islands';
export const charentePlacesByStop = {
  'les-minimes': 'la-rochelle',
  'saint-martin': 'ile-de-re',
  'ile-aix': 'ile-d-aix',
  boyardville: 'ile-d-oleron',
};
export const charentePlaceIds = Object.values(charentePlacesByStop);
export const charentePlacePath = (locale, place) => `${worldSailingPath(locale, charenteGuideId)}${place}/`;

export const laRochelleStopIds = /** @type {const} */ (['les-minimes', 'marche-central']);
export const laRochelleStopPath = (locale, stop) => `${charentePlacePath(locale, 'la-rochelle')}${stop}/`;

export const mallorcaPlaceIds = /** @type {const} */ (['palma', 'port-de-soller', 'port-d-alcudia']);
export const mallorcaPlacePath = (locale, place) => `${worldSailingPath(locale, 'mallorca')}${place}/`;

export const naplesGroups = /** @type {const} */ ({
  procida: { title: ['Прочида и Поццуоли', 'Прочида й Поццуолі', 'Procida and Pozzuoli'], places: ['procida-marina', 'chiaiolella', 'pozzuoli'] },
  ischia: { title: ['Искья', 'Іскія', 'Ischia'], places: ['ischia-porto', 'casamicciola', 'lacco-ameno', 'forio', 'sant-angelo'] },
  naples: { title: ['Неаполь', 'Неаполь', 'Naples'], places: ['nisida', 'mergellina', 'napoli-santa-lucia'] },
  sorrento: { title: ['Соррентинский берег', 'Соррентійське узбережжя', 'Sorrento coast'], places: ['castellammare-di-stabia', 'marina-di-cassano', 'sorrento', 'massa-lubrense', 'capri'] },
});
export const naplesPlaceIds = Object.values(naplesGroups).flatMap(group => [...group.places]).map(place => place === 'procida-marina' ? 'procida' : place);
export const naplesPlacePath = (locale, place) => `${worldSailingPath(locale, 'gulf-of-naples')}${place}/`;

export const solentPlaceIds = /** @type {const} */ (['hamble', 'cowes', 'portsmouth']);
export const solentPlacePath = (locale, place) => `${worldSailingPath(locale, 'solent')}${place}/`;

export const lowCountriesPlaceIds = /** @type {const} */ ({
  ijsselmeer: ['lemmer', 'enkhuizen'],
  'belgian-coast': ['nieuwpoort', 'zeebrugge'],
});
export const lowCountriesPlacePath = (locale, region, place) => `${worldSailingPath(locale, region)}${place}/`;

export const liguriaGroups = /** @type {const} */ ({
  ponente: {
    title: ['Западная Лигурия', 'Західна Лігурія', 'Western Liguria'],
    places: ['ventimiglia', 'sanremo', 'santo-stefano-al-mare', 'imperia', 'andora', 'alassio', 'loano', 'finale-ligure'],
  },
  'savona-genoa': {
    title: ['Савона и Генуя', 'Савона й Генуя', 'Savona and Genoa'],
    places: ['savona', 'varazze', 'genoa'],
  },
  tigullio: {
    title: ['Мыс Портофино и залив Тигуллио', 'Мис Портофіно й затока Тігулліо', 'Portofino and the Gulf of Tigullio'],
    places: ['camogli', 'portofino', 'santa-margherita-ligure', 'rapallo', 'chiavari', 'lavagna', 'sestri-levante'],
  },
  'gulf-of-la-spezia': {
    title: ['Залив Ла-Специи', 'Затока Ла-Спеції', 'Gulf of La Spezia'],
    places: ['portovenere', 'la-spezia'],
  },
});
export const liguriaPlaceIds = Object.values(liguriaGroups).flatMap(group => [...group.places]);

export const elbaWeekPath = (locale) => `/${locale}/yacht-routes/italy/tuscany/elba-from-scarlino/`;

export const tuscanyGroups = /** @type {const} */ ({
  north: {
    title: ['Виареджо и Ливорно', 'Віареджо й Ліворно', 'Viareggio and Livorno'],
    places: ['viareggio', 'marina-di-pisa', 'livorno', 'rosignano-solvay', 'cecina'],
  },
  mainland: {
    title: ['Базы напротив Эльбы', 'Бази навпроти Ельби', 'Mainland bases opposite Elba'],
    places: ['san-vincenzo', 'piombino', 'scarlino', 'punta-ala'],
  },
  elba: {
    title: ['Гавани Эльбы', 'Гавані Ельби', 'Elba harbours'],
    places: ['portoferraio', 'marciana-marina', 'marina-di-campo', 'porto-azzurro', 'rio-marina', 'cavo'],
  },
  islands: {
    title: ['Капрая и Джильо', 'Капрая й Джильйо', 'Capraia and Giglio'],
    places: ['capraia', 'giglio-porto'],
  },
  maremma: {
    title: ['Маремма и Арджентарио', 'Маремма й Арджентаріо', 'Maremma and Argentario'],
    places: ['castiglione-della-pescaia', 'talamone', 'porto-santo-stefano', 'porto-ercole'],
  },
});
export const tuscanyPlaceIds = Object.values(tuscanyGroups).flatMap(group => [...group.places]);

export const lazioGroups = /** @type {const} */ ({
  north: {
    title: ['Чивитавеккья и Санта-Маринелла','Чивітавекк’я й Санта-Марінелла','Civitavecchia and Santa Marinella'],
    places: ['riva-di-traiano','santa-marinella'],
  },
  rome: {
    title: ['Марины у Рима и Неттуно','Марини біля Рима й Неттуно','Rome-area marinas and Nettuno'],
    places: ['fiumicino','ostia','nettuno'],
  },
  south: {
    title: ['Мыс Чирчео и залив Гаэта','Мис Чірчео й затока Гаета','Cape Circeo and the Gulf of Gaeta'],
    places: ['san-felice-circeo','terracina','gaeta','formia'],
  },
  pontine: {
    title: ['Понтийские острова', 'Понтійські острови', 'Pontine Islands'],
    places: ['ponza','ventotene'],
  },
});
export const lazioPlaceIds = Object.values(lazioGroups).flatMap(group => [...group.places]);

export const amalfiCilentoGroups = /** @type {const} */ ({
  amalfi: {
    title: ['Побережье Амальфи', 'Узбережжя Амальфі', 'Amalfi Coast'],
    places: ['positano','praiano','amalfi','maiori','cetara'],
  },
  salerno: {
    title: ['Салерно и яхтенные базы', 'Салерно та яхтові бази', 'Salerno and yacht bases'],
    places: ['salerno','marina-d-arechi'],
  },
  cilento: {
    title: ['Чиленто и залив Поликастро', 'Чіленто й затока Полікастро', 'Cilento and the Gulf of Policastro'],
    places: ['agropoli','san-marco-di-castellabate','acciaroli','casal-velino','palinuro','marina-di-camerota','sapri'],
  },
});
export const amalfiCilentoPlaceIds = Object.values(amalfiCilentoGroups).flatMap(group => [...group.places]);

export const sicilyGroups = /** @type {const} */ ({
  west: {
    title: ['Палермо, западный берег и Эгади','Палермо, західне узбережжя й Егаді','Palermo, the west coast and the Egadi Islands'],
    places: ['palermo-la-cala','palermo-villa-igiea','cefalu','castellammare-del-golfo','trapani','marsala','favignana'],
  },
  aeolian: {
    title: ['Север Сицилии и Липарские острова','Північ Сицилії й Ліпарські острови','Northern Sicily and the Aeolian Islands'],
    places: ['capo-d-orlando','portorosa','milazzo','lipari-pignataro','santa-marina-salina','vulcano-porto-levante','stromboli'],
  },
  east: {
    title: ['Ионический и южный берег','Іонічне та південне узбережжя','Ionian and south coasts'],
    places: ['riposto','catania','siracusa','marzamemi','marina-di-ragusa','licata'],
  },
});
export const sicilyPlaceIds = Object.values(sicilyGroups).flatMap(group => [...group.places]);

const baseRegionalPlaceIds = /** @type {const} */ ({
  ...lowCountriesPlaceIds,
  ...iberianPlaceIds,
  liguria: liguriaPlaceIds,
  tuscany: tuscanyPlaceIds,
  lazio: lazioPlaceIds,
  'amalfi-cilento': amalfiCilentoPlaceIds,
  sicily: sicilyPlaceIds,
  'strait-of-gibraltar': ['ocean-village', 'queensway-quay', 'la-linea', 'sotogrande', 'ceuta', 'tangier'],
});

/** @type {Record<string, readonly string[]>} */
export const regionalPlaceIds = { ...baseRegionalPlaceIds };
for (const [region, places] of Object.entries(atlasHarbourPlaceIds)) {
  regionalPlaceIds[region] = [...(regionalPlaceIds[region] ?? []), ...places];
}
export const regionalPlacePath = lowCountriesPlacePath;
