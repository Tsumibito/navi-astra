import { transportHubs, transportHubPath, transportHubsFor } from './transport-hubs.mjs';
import { locales, type PilotLocale } from './saronic-guide';
import type { GeoPhotoId } from './saronic-photos';

type Hub = {
  kind: 'airport' | 'train' | 'bus';
  code?: string;
  name: string;
  point: [number, number];
  regions: { kind: 'region' | 'coast' | 'saronic'; id?: string }[];
  operator: string;
  connections: string[];
  transfer: string[];
  services: string[];
  crew: string[];
  references: string[];
  photo?: string;
};

const titles = {
  airport: ['Аэропорт', 'Аеропорт', 'Airport'],
  train: ['Вокзал', 'Вокзал', 'Railway station'],
  bus: ['Автобусы', 'Автобуси', 'Bus connections'],
};

const airportNames: Record<string, [string, string, string]> = {
  HNL: ["Аэропорт Гонолулу имени Дэниела Иноуэ (HNL)", "Аеропорт Гонолулу імені Деніела Іноуе (HNL)", "Daniel K. Inouye International Airport (HNL)"],
  OGG: ["Аэропорт Кахулуи (OGG)", "Аеропорт Кагулуї (OGG)", "Kahului Airport (OGG)"],
  LIH: ["Аэропорт Лихуэ (LIH)", "Аеропорт Лігуе (LIH)", "Līhuʻe Airport (LIH)"],
  KOA: ["Международный аэропорт Кона (KOA)", "Міжнародний аеропорт Кона (KOA)", "Ellison Onizuka Kona International Airport (KOA)"],
  ITO: ["Международный аэропорт Хило (ITO)", "Міжнародний аеропорт Гіло (ITO)", "Hilo International Airport (ITO)"],
  BDA: ["Международный аэропорт Бермуд имени Л. Ф. Уэйда (BDA)", "Міжнародний аеропорт Бермуд імені Л. Ф. Вейда (BDA)", "L.F. Wade International Airport (BDA)"],
  LAP: ["Аэропорт Ла-Пас (LAP)", "Аеропорт Ла-Пас (LAP)", "La Paz International Airport (LAP)"],
  SJD: ["Аэропорт Лос-Кабос (SJD)", "Аеропорт Лос-Кабос (SJD)", "Los Cabos International Airport (SJD)"],
  PVR: ["Аэропорт Пуэрто-Вальярта (PVR)", "Аеропорт Пуерто-Вальярта (PVR)", "Puerto Vallarta International Airport (PVR)"],
  VER: ["Аэропорт Веракрус (VER)", "Аеропорт Веракрус (VER)", "Veracruz International Airport (VER)"],
  MID: ["Аэропорт Мерида (MID)", "Аеропорт Мерида (MID)", "Mérida International Airport (MID)"],
  CUN: ["Аэропорт Канкун (CUN)", "Аеропорт Канкун (CUN)", "Cancún International Airport (CUN)"],
  YVR: ["Ванкувер", "Ванкувер", "Vancouver International"],
  YYZ: ["Торонто-Пирсон", "Торонто-Пірсон", "Toronto Pearson International"],
  YQB: ["Квебек — Жан-Лесаж", "Квебек — Жан-Лесаж", "Québec City Jean Lesage International"],
  YHZ: ["Галифакс-Стэнфилд", "Галіфакс-Стенфілд", "Halifax Stanfield International"],
  SEA: ["Сиэтл-Такома", "Сіетл-Такома", "Seattle–Tacoma International"],
  PDX: ["Портленд", "Портленд", "Portland International"],
  SFO: ["Сан-Франциско", "Сан-Франциско", "San Francisco International"],
  LAX: ["Лос-Анджелес", "Лос-Анджелес", "Los Angeles International"],
  SAN: ["Сан-Диего", "Сан-Дієго", "San Diego International"],
  LRH: ['Ла-Рошель — Иль-де-Ре', 'Ла-Рошель — Іль-де-Ре', 'La Rochelle–Île de Ré'],
  BOD: ['Бордо-Мериньяк', 'Бордо-Мериньяк', 'Bordeaux–Mérignac'],
  NTE: ['Нант-Атлантик', 'Нант-Атлантік', 'Nantes Atlantique'],
  CDG: ['Париж — Шарль-де-Голль', 'Париж — Шарль-де-Голль', 'Paris–Charles de Gaulle'],
  ORY: ['Париж-Орли', 'Париж-Орлі', 'Paris–Orly'],
  NCE: ['Ницца — Лазурный Берег', 'Ніцца — Лазуровий Берег', 'Nice Côte d’Azur'],
  MRS: ['Марсель-Прованс', 'Марсель-Прованс', 'Marseille Provence'],
  TLN: ['Тулон-Эр', 'Тулон-Єр', 'Toulon–Hyères'],
  ATH: ['Афины', 'Афіни', 'Athens International'],
  PUY: ["Пула", "Пула", "Pula"],
  RJK: ["Риека", "Рієка", "Rijeka"],
  ZAD: ["Задар", "Задар", "Zadar"],
  SPU: ["Сплит", "Спліт", "Split Saint Jerome"],
  DBV: ["Дубровник", "Дубровник", "Dubrovnik Ruđer Bošković"],
  SOU: ["Саутгемптон", "Саутгемптон", "Southampton"],
  NQY: ["Корнуолл — Ньюки", "Корнуолл — Ньюкі", "Cornwall Newquay"],
  CWL: ["Кардифф", "Кардіфф", "Cardiff"],
  GLA: ["Глазго", "Глазго", "Glasgow"],
  BHD: ["Белфаст-Сити", "Белфаст-Сіті", "George Best Belfast City"],
  DUB: ["Дублин", "Дублін", "Dublin"],
  ORK: ["Корк", "Корк", "Cork"],
};

export function transportEntry(id: string) {
  const hub = (transportHubs as Record<string, Hub>)[id];
  const title = titles[hub.kind].map((label, index) => {
    const name = (hub.code && airportNames[hub.code]?.[index]) || hub.name;
    return index === 2 ? `${name} ${label}${hub.code ? ` (${hub.code})` : ''}`
      : `${label} ${name}${hub.code ? ` (${hub.code})` : ''}`;
  });
  const photoId = hub.photo === 'ath' ? 'athens-airport' : hub.photo ? `transport-${hub.photo}` as GeoPhotoId : undefined;
  return { id, hub, title, photoId };
}

export function transportMapPoint(locale: PilotLocale, id: string) {
  const { hub, title } = transportEntry(id);
  const [lon, lat] = hub.point;
  return { title: title[locales.indexOf(locale)], kind: hub.kind, lon, lat, href: transportHubPath(locale, id) };
}

export function regionalAirportPoints(locale: PilotLocale, region: string) {
  return transportHubsFor(region)
    .filter(id => !id.startsWith('paris-') && transportEntry(id).hub.kind === 'airport')
    .map(id => transportMapPoint(locale, id));
}
