import type { PilotLocale } from './saronic-guide';

// A second guide is useful only when it answers a specific planning question.
const topics: Record<string, Record<PilotLocale, string>> = {
  'port-d-andratx': {
    ru: 'Порт-д’Андрач и остров Драгонера: где ещё можно встать',
    ua: 'Порт-д’Андрач і острів Драгонера: де ще можна стати',
    en: 'Sa Dragonera and an alternative to Port d’Andratx',
  },
  'porto-cristo': {
    ru: 'Порто-Кристо: чем отличаются причалы яхт-клуба и города',
    ua: 'Порто-Крісто: чим відрізняються причали яхт-клубу й міста',
    en: 'Porto Cristo yacht club and municipal berths compared',
  },
  portopetro: {
    ru: 'Портопетро: как выбрать между Ports IB и яхт-клубом',
    ua: 'Портопетро: як обрати між Ports IB і яхт-клубом',
    en: 'Choosing between Ports IB and the yacht club in Portopetro',
  },
  calvi: {
    ru: 'Ночёвка в Кальви на буе или у причала',
    ua: 'Ночівля в Кальві на буї чи біля причалу',
    en: 'Overnight in Calvi on a buoy or in the marina',
  },
  bonifacio: {
    ru: 'Когда стоит отложить выход из Бонифачо в пролив',
    ua: 'Коли варто відкласти вихід із Боніфачо в протоку',
    en: 'When to wait in Bonifacio before crossing the strait',
  },
  rochefort: {
    ru: 'Как согласовать подъём по Шаранте с открытием шлюза в Рошфоре',
    ua: 'Як узгодити підйом Шарантою з відкриттям шлюзу в Рошфорі',
    en: 'Timing the passage up the Charente for the Rochefort lock',
  },
  marans: {
    ru: 'Как попасть через шлюз к гостевым причалам Марана',
    ua: 'Як пройти шлюз до гостьових причалів Марана',
    en: 'Getting through the lock to the visitor berths in Marans',
  },
};

export function harbourReading(source: string, locale: PilotLocale) {
  const path = source.replace('https://seaventure.club/ru/', '');
  const topic = topics[path.split('/').at(-2) ?? ''];
  if (!topic || !path.startsWith('regions/')) return;
  const prefix = locale === 'ua' ? '' : locale + '/';
  return { href: 'https://seaventure.club/' + prefix + path, label: topic[locale] };
}
