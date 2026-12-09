import { locales, type MapView, type PilotLocale } from './saronic-guide';

type Translation = [ru: string, ua: string, en: string];
type Point = { label: Translation; note: Translation; kind?: 'transport' | 'sight' | 'airport' | 'bus' };

const points: Record<string, Point> = {
  alimos: { label: ['Алимос','Алімос','Alimos'], note: ['Чартерная база и точка возврата','Чартерна база й точка повернення','Charter base and handback point'] },
  athens: { label: ['Афины','Афіни','Athens'], note: ['Центр города и Акрополь','Центр міста й Акрополь','City centre and Acropolis'], kind: 'sight' },
  ath: { label: ['Аэропорт ATH','Аеропорт ATH','ATH airport'], note: ['X96 к Алимосу и Пирею, метро 3 в центр','X96 до Алімоса й Пірея, метро 3 до центру','X96 to Alimos and Piraeus, Metro 3 to the centre'], kind: 'airport' },
  piraeus: { label: ['Пирей','Пірей','Piraeus'], note: ['Паромный порт, уточните номер ворот','Поромний порт, уточніть номер воріт','Ferry port, check your gate'] },
  lavrion: { label: ['Лаврион','Лавріон','Lavrio'], note: ['Отдельная база на востоке Аттики','Окрема база на сході Аттики','A separate base in eastern Attica'] },
  aegina: { label: ['Эгина','Егіна','Aegina'], note: ['Городской порт, рынок и снабжение','Міський порт, ринок і постачання','Town harbour, market and provisions'] },
  poros: { label: ['Порос','Порос','Poros'], note: ['Причалы в проливе напротив Галатаса','Причали в протоці навпроти Галатаса','Quays in the strait opposite Galatas'] },
  hydra: { label: ['Идра','Ідра','Hydra'], note: ['Гавань, музей и прогулка в Каминию','Гавань, музей і прогулянка до Камінії','Harbour, museum and the walk to Kaminia'] },
  agistri: { label: ['Ангистри','Ангістрі','Agistri'], note: ['Остров к западу от Эгины, Скала и Мегалохори','Острів на захід від Егіни, Скала й Мегалохорі','Island west of Aegina, with Skala and Megalochori'] },
  epidaurus: { label: ['Палеа-Эпидаврос','Палеа-Епідаврос','Palaia Epidavros'], note: ['Порт на материке, Малый театр пешком','Порт на материку, до Малого театру пішки','Mainland port, walk to the Little Theatre'] },
  'aegina-town': { label: ['Порт Эгины','Порт Егіни','Aegina town'], note: ['Рынок у набережной, Колона к северу','Ринок біля набережної, Колона на північ','Waterfront market, Kolona to the north'] },
  perdika: { label: ['Пердика','Пердіка','Perdika'], note: ['Рыбацкая гавань на юго-западе','Рибальська гавань на південному заході','Fishing harbour on the southwest coast'] },
  aphaia: { label: ['Афайя','Афая','Aphaia'], note: ['Храм на холме над восточным берегом','Храм на пагорбі над східним берегом','Hilltop temple above the east coast'], kind: 'sight' },
  'agia-marina': { label: ['Агия-Марина','Агія-Маріна','Agia Marina'], note: ['Пляж на восточном берегу','Пляж на східному березі','Beach on the east coast'] },
  souvala: { label: ['Сувала','Сувала','Souvala'], note: ['Порт на северном берегу','Порт на північному березі','Harbour on the north coast'] },
  'poros-quay': { label: ['Порос','Порос','Poros'], note: ['Яхтенные причалы в городском проливе','Яхтові причали в міській протоці','Town quays in the strait'] },
  'clock-tower': { label: ['Часовая башня','Годинникова вежа','Clock Tower'], note: ['Подъём от библиотеки у набережной','Підйом від бібліотеки біля набережної','Start the climb at the library near the quay'], kind: 'sight' },
  neorio: { label: ['Неорио','Неоріо','Neorio'], note: ['Бухта к северо-западу от города','Бухта на північний захід від міста','Bay northwest of town'] },
  galatas: { label: ['Галатас','Галатас','Galatas'], note: ['Посёлок на материке напротив Пороса','Селище на материку навпроти Пороса','Mainland town across from Poros'], kind: 'transport' },
  'hydra-quay': { label: ['Порт Идры','Порт Ідри','Hydra harbour'], note: ['Главная гавань и начало прогулки','Головна гавань і початок прогулянки','Main harbour and start of the walk'] },
  'hydra-archive': { label: ['Музей','Музей','Museum'], note: ['Исторический архив с морской коллекцией','Історичний архів із морською колекцією','Historical Archives and maritime collection'], kind: 'sight' },
  'hydra-kaminia': { label: ['Каминия','Камінія','Kaminia'], note: ['Рыбацкая гавань на прогулке к западу','Рибальська гавань на прогулянці на захід','Fishing harbour on the walk west'] },
  'hydra-vlychos': { label: ['Влихос','Вліхос','Vlychos'], note: ['Продолжение береговой прогулки','Продовження прогулянки узбережжям','Further along the coastal walk'], kind: 'sight' },
  kalamaki: { label: ['X96 · 1st Kalamaki','X96 · 1st Kalamaki','X96 · 1st Kalamaki'], note: ['Остановка автобуса из аэропорта','Зупинка автобуса з аеропорту','Airport bus stop'], kind: 'bus' },
  pikrodafni: { label: ['Трамвай','Трамвай','Tram'], note: ['Pikrodafni у входа в марину','Pikrodafni біля входу до марини','Pikrodafni, near the marina entrance'], kind: 'transport' },
};

// Offsets are in map units from the pin to the text baseline. Coastal points keep their coordinates.
const offsets: Record<MapView, Record<string, [number, number]>> = {
  gulf: { piraeus: [-24, -23], alimos: [24, 5], aegina: [28, 4], poros: [-26, -21], hydra: [28, 11], agistri: [-26, 13], epidaurus: [26, 5] },
  alimos: { alimos: [25, 16], kalamaki: [26, -4], pikrodafni: [25, -5] },
  aegina: { 'aegina-town': [23, -22], perdika: [26, 5], aphaia: [-24, -9], 'agia-marina': [-25, 35], souvala: [23, -8] },
  poros: { 'poros-quay': [40, -36], 'clock-tower': [54, 28], neorio: [-25, -17], galatas: [-30, 18] },
  hydra: { 'hydra-quay': [32, 51], 'hydra-archive': [34, -26], 'hydra-kaminia': [-24, -28], 'hydra-vlychos': [-23, 12] },
  athens: { alimos: [25, 15], athens: [24, 2], ath: [24, -8], piraeus: [24, 5], lavrion: [-24, -5] },
};

export function mapPointCopy(view: MapView, id: string, locale: PilotLocale) {
  const language = locales.indexOf(locale);
  const { label, note, kind = 'port' } = points[id];
  const [dx, dy] = offsets[view][id];
  return { shortLabel: label[language], note: note[language], kind, dx, dy };
}

export const mapTitles = {
  alimos: ['Причалы и остановки Алимоса','Причали й зупинки Алімоса','Alimos piers and transport stops'],
  athens: ['Афины, аэропорт и яхтенные базы','Афіни, аеропорт і яхтові бази','Athens, airport and sailing bases'],
  aegina: ['Порты и ориентиры Эгины','Порти й орієнтири Егіни','Aegina harbours and landmarks'],
  poros: ['Причалы и берега пролива Пороса','Причали й береги протоки Пороса','Quays and shores of the Poros Strait'],
  hydra: ['Гавань Идры и ориентиры на берегу','Гавань Ідри й орієнтири на березі','Hydra harbour and shore landmarks'],
} satisfies Record<Exclude<MapView, 'gulf'>, Translation>;
