import mapData from './saronic-maps.json';

export type PilotLocale = 'ru' | 'ua' | 'en';
export const locales = ['ru', 'ua', 'en'] as const;
export const paths = {
  gulf: 'yacht-charter/greece/saronic-gulf',
  route: 'yacht-routes/greece/saronic-gulf/alimos-aegina-poros-hydra',
  alimos: 'yacht-charter/greece/athens/alimos-marina',
  athens: 'yacht-charter/greece/athens',
  ath: 'yacht-charter/greece/athens/athens-international-airport',
  aegina: 'yacht-charter/greece/saronic-gulf/aegina',
  poros: 'yacht-charter/greece/saronic-gulf/poros',
  hydra: 'yacht-charter/greece/saronic-gulf/hydra',
  sights: 'yacht-charter/greece/saronic-gulf/sights',
  restaurants: 'yacht-charter/greece/saronic-gulf/restaurants',
} as const;
export type GuideId = keyof typeof paths;
export const hrefFor = (id: GuideId, locale: PilotLocale) => `/${locale}/${paths[id]}/`;
export const alternatesFor = (id: GuideId) => Object.fromEntries(locales.map(locale => [locale, hrefFor(id, locale)]));
export const regionPlaces = ['aegina','poros','hydra','sights','restaurants'] as const;
export const mapViews = {
  gulf: ['alimos','aegina','poros','hydra','agistri','epidaurus','piraeus'],
  alimos: ['alimos','kalamaki','pikrodafni'],
  athens: ['alimos','ath','athens','piraeus','lavrion'],
  aegina: ['aegina-town','perdika','aphaia','agia-marina','souvala'],
  poros: ['poros-quay','clock-tower','neorio','galatas'],
  hydra: ['hydra-quay','hydra-archive','hydra-kaminia','hydra-vlychos'],
} as const;
export type MapView = keyof typeof mapViews;
export const legStops = ['alimos','aegina','poros','hydra','alimos'] as const;
export const routeTotal = mapData.legs.reduce((sum, leg) => sum + leg.nm, 0);
export { mapData };

export const mapLabels: Record<string, [string,string,string]> = {
  alimos:['Марина Алимос','Марина Алімос','Alimos Marina'], ath:['Аэропорт Афин','Аеропорт Афін','Athens Airport'], athens:['Афины','Афіни','Athens'],
  piraeus:['Пирей','Пірей','Piraeus'], lavrion:['Лаврион','Лавріон','Lavrio'], aegina:['Эгина','Егіна','Aegina'], poros:['Порос','Порос','Poros'], hydra:['Идра','Ідра','Hydra'],
  agistri:['Ангистри','Ангістрі','Agistri'], epidaurus:['Палеа-Эпидаврос','Палеа-Епідаврос','Palaia Epidavros'],
  'aegina-town':['Порт Эгины','Порт Егіни','Aegina port'], perdika:['Пердика','Пердіка','Perdika'], aphaia:['Храм Афайи','Храм Афаї','Temple of Aphaia'],
  'agia-marina':['Агия-Марина','Агія-Маріна','Agia Marina'], souvala:['Сувала','Сувала','Souvala'],
  'poros-quay':['Набережная Пороса','Набережна Пороса','Poros quay'], 'clock-tower':['Часовая башня','Годинникова вежа','Clock Tower'], neorio:['Неорио','Неоріо','Neorio'], galatas:['Галатас','Галатас','Galatas'],
  'hydra-quay':['Порт Идры','Порт Ідри','Hydra harbour'], 'hydra-archive':['Морской музей','Морський музей','Historical Archives Museum'],
  'hydra-kaminia':['Каминия','Камінія','Kaminia'], 'hydra-vlychos':['Влихос','Вліхос','Vlychos'],
  kalamaki:['Остановка X96 · 1st Kalamaki','Зупинка X96 · 1st Kalamaki','X96 stop · 1st Kalamaki'], pikrodafni:['Трамвай · Pikrodafni','Трамвай · Pikrodafni','Tram · Pikrodafni'],
};
export const labelFor = (id: string, locale: PilotLocale) => mapLabels[id][locales.indexOf(locale)];

export const sources = {
  region:'https://www.greeksails.com/en_GB/greek-sails-sailing-area/sailing-saronic-gulf/', weather:'https://emy.gr/en/sailing', warnings:'https://emy.gr/en/warnings', wave:'https://poseidon.hcmr.gr/',
  alimos:'https://alimos-marina.gr/en/marina/', contact:'https://alimos-marina.gr/en/epikoinonia/', alimosAccess:'https://alimos-marina.gr/en/location/',
  alimosPlan:'https://alimos-marina.gr/wp-content/uploads/2021/11/alimos-marina-plan.pdf#page=1',
  ath:'https://www.aia.gr/en/traveller/transportation-airport/public-transportation-airport', bus:'https://www.oasa.gr/en/routes/special-bus-lines/24-hour-service-bus-lines/',
  athens:'https://www.thisisathens.org/activities/sports-outdoors/city-walks', acropolis:'https://www.theacropolismuseum.gr/en/plan-your-visit',
  aegina:'https://www.visitgreece.gr/en/islands/saronic-gulf/aegina', perdika:'https://www.visitgreece.gr/en/experiences/culture/archaeological-sites-monuments/perdika-and-portes',
  agistri:'https://www.visitgreece.gr/en/mainland/saronic-islands',
  poros:'https://www.thisisathens.org/excursions-day-trips/things-to-do-poros-weekend', porosAccess:'https://www.greeksails.com/en_GB/about-greek-sails/greek-sails-where/',
  hydra:'https://www.visitgreece.gr/en/islands/saronic/hydra', hydraMuseum:'https://ydra.gov.gr/PDF/hydrapresentation.pdf',
  route:'https://www.sailgreece.gr/saronic-gulf-route.html', routePoros:'https://www.imray.com/media/eypfhowz/ib0211-1s.pdf#page=6',
  hydraPilot:'https://www.sailingchoices.com/sailing-areas/sailing-greece/sailing-saronic-argolic-peloponnese/saronic-ports/saronic-ports-full-text/',
  hydraFerry:'https://www.hellenicseaways.gr/en-gb/destinations/hydra-the-lady-of-the-saronic-gulf',
  aeginaHarbour:'https://sailgreeceguide.com/argosaronic/aegina/', hydraHarbour:'https://www.harbourmaps.com/en/harbour/port-of-hydra',
  aeginaFood:'https://www.thisisathens.org/excursions-day-trips/things-to-do-aegina-greece', perdikaFood:'https://nontasfishrestaurant.gr/',
  epidavrosLittle:'https://aefestival.gr/venues/little-theatre-of-ancient-epidaurus/?lang=en',
  hydraFood:'https://hydra-kodylenia.gr/guidebook-en/', epidavros:'https://www.argolisculture.gr/en/suggested-routes/the-archaeological-sites-and-monuments-of-epidaurus/',
} as const;
