type Copy = [ru: string, ua: string, en: string];

const minimes = 'https://www.portlarochelle.com/bassins-et-services/port-des-minimes-la-rochelle-3/';
const oldPort = 'https://www.portlarochelle.com/bassins-et-services/vieux-port-2/';

export const laRochelleBerths = {
  checkedAt: '2026-12-09',
  slotsSource: 'https://www.portlarochelle.com/espace-telechargement/',
  openings: {
    'Bassin des Yachts': ['За 2 ч 30 мин, за 1 ч 30 мин и за 30 мин, затем через 1 ч.', 'За 2 год 30 хв, за 1 год 30 хв і за 30 хв, потім через 1 год.', '2 h 30 min, 1 h 30 min and 30 min before, then 1 h after.'],
    'Bassin des Chalutiers': ['За 2 ч, за 1 ч, в полную воду и через 1 ч 30 мин.', 'За 2 год, за 1 год, у повну воду й через 1 год 30 хв.', '2 h before, 1 h before, at high water and 1 h 30 min after.'],
  } as Partial<Record<string, Copy>>,
  entries: [
    {
      name: 'Les Minimes',
      contact: 'les-minimes',
      use: ['Основной вариант для гостевой стоянки, приёмки яхты и позднего прихода.', 'Основний варіант для гостьової стоянки, приймання яхти та пізнього прибуття.', 'The first option for a visitor berth, yacht handover or late arrival.'],
      access: ['Капитания на связи круглосуточно. Назовите осадку и уточните глубину на подходе, понтон и место.', 'Капітанія на зв’язку цілодобово. Назвіть осадку й уточніть глибину на підході, понтон і місце.', 'The harbour office is on duty around the clock. Give your draught and confirm approach depth, pontoon and berth.'],
      source: minimes,
    },
    {
      name: 'Bassin des Yachts',
      contact: 'vieux-port',
      use: ['Стоянка в Старом порту, в пешей доступности от башен и центрального рынка. Порт указывает максимальную длину 14 м.', 'Стоянка в Старому порту, неподалік від веж і центрального ринку. Порт указує максимальну довжину 14 м.', 'A berth in the Old Port, within walking distance of the towers and central market. The port lists a maximum length of 14 m.'],
      access: ['Вход через пешеходный мост по расписанию вокруг полной воды. Согласуйте открытие, осадку на пороге и время выхода.', 'Вхід через пішохідний міст за розкладом навколо повної води. Узгодьте відкриття, осадку на порозі й час виходу.', 'Entry is through a footbridge with scheduled openings around high water. Confirm the opening, clearance over the sill and your departure slot.'],
      source: oldPort,
    },
    {
      name: 'Bassin des Chalutiers',
      contact: 'vieux-port',
      use: ['Вариант в Старом порту для крупных яхт. Порт указывает диапазон 17–50 м для стандартного приёма.', 'Варіант у Старому порту для великих яхт. Порт указує діапазон 17–50 м для стандартного приймання.', 'An Old Port option for larger yachts. The port lists 17–50 m for standard berthing.'],
      access: ['У подъёмного моста Scherzer свой график. Согласуйте габариты, место и время обоих проходов с портом.', 'Підйомний міст Scherzer має власний розклад. Узгодьте габарити, місце й час обох проходів із портом.', 'The Scherzer lifting bridge has its own timetable. Confirm vessel dimensions, berth and both passage slots with the port.'],
      source: oldPort,
    },
    {
      name: 'Havre d’échouage',
      contact: 'vieux-port',
      use: ['Осыхающий бассейн для лодок, которые могут безопасно встать на грунт.', 'Осихаючий басейн для човнів, які можуть безпечно сісти на ґрунт.', 'A drying basin for boats that can safely take the ground.'],
      access: ['Перед заходом уточните у капитании, подходит ли место по осадке и типу киля.', 'Перед заходом уточніть у капітанії, чи підходить місце за осадкою й типом кіля.', 'Ask the harbour office whether the berth suits your draught and keel configuration.'],
      source: oldPort,
    },
  ] satisfies { name: string; contact: string; use: Copy; access: Copy; source: string }[],
};
