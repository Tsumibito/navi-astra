import type { LocalHarbour } from './local-harbours';
import type { MarinaContact } from './marina-contacts';

type Copy = LocalHarbour['lead'];
type Point = LocalHarbour['point'];
export type Port = {
  name: Copy;
  title: Copy;
  lead: Copy;
  point: Point;
  cover: LocalHarbour['cover'];
  kind?: LocalHarbour['kind'];
  referenceOnly?: LocalHarbour['referenceOnly'];
  shorePhoto?: LocalHarbour['shorePhoto'];
  nearby?: LocalHarbour['nearby'];
  marina: [string, string, string, string?, string?];
  sight?: [string, Point];
  train?: [string, Point];
  arrival: Copy;
  shore: Copy;
  transport: Copy;
  references: LocalHarbour['sources'];
};
export const t = (...copy: Copy) => copy;

export const buildHarbours = (ports: Record<string, Port>) => Object.fromEntries(Object.entries(ports).map(([id, port]): [string, LocalHarbour] => {
  const landmarks: LocalHarbour['landmarks'] = [];
  if (port.sight) landmarks.push({ name: port.sight[0], point: port.sight[1], kind: 'sight' });
  if (port.train) landmarks.push({ name: port.train[0], point: port.train[1], kind: 'train' });
  return [id, {
    name: port.name, title: port.title, lead: port.lead, point: port.point, cover: port.cover, kind: port.kind, referenceOnly: port.referenceOnly, shorePhoto: port.shorePhoto, nearby: port.nearby, landmarks,
    notes: [
      [port.kind === 'sight' ? t('Как посетить', 'Як відвідати', 'Planning your visit') : port.referenceOnly ? t('Статус и доступ', 'Статус і доступ', 'Status and access') : t('Заход и стоянка', 'Захід і стоянка', 'Arrival and berthing'), port.arrival],
      [t('Что посмотреть на берегу', 'Що подивитися на березі', 'What to see ashore'), port.shore],
    ],
    passages: [[port.kind === 'sight' || port.referenceOnly ? t('Как добраться','Як дістатися','Getting there') : t('Как добраться до яхты','Як дістатися до яхти','Getting to the boat'), port.transport]],
    sources: port.marina[2] ? [[port.marina[0], port.marina[2]], ...port.references] : port.references,
  }];
}));
export const buildMarinaContacts = (ports: Record<string, Port>): Record<string, MarinaContact> => Object.fromEntries(Object.entries(ports).filter(([, port]) => !port.kind && !port.referenceOnly).map(([id, port]) => {
  const [name, address, website, phone, channel] = port.marina;
  return [id, { name, displayName: [port.name[0], port.name[1], name], address, website, phones: phone ? [{ number: phone }] : [], radio: channel ? [{ channel }] : [] }];
}));
