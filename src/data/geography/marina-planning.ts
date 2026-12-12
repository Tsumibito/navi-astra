export type LocalizedText = readonly [ru: string, ua: string, en: string];
export const marinaServiceLabels = {
  water: { label: ['Вода', 'Вода', 'Water'], icon: 'drop' },
  power: { label: ['Электричество', 'Електрика', 'Shore power'], icon: 'plug' },
  fuel: { label: ['Топливо', 'Пальне', 'Fuel'], icon: 'gas-pump' },
  pumpOut: { label: ['Откачка стоков', 'Відкачування стоків', 'Pump-out'], icon: 'pipe' },
  lift: { label: ['Подъём яхты', 'Підйом яхти', 'Lift-out'], icon: 'crane' },
  repair: { label: ['Ремонт', 'Ремонт', 'Repairs'], icon: 'wrench' },
  showers: { label: ['Душ', 'Душ', 'Showers'], icon: 'shower' },
  laundry: { label: ['Прачечная', 'Пральня', 'Laundry'], icon: 'washing-machine' },
  launch: { label: ['Катер до берега', 'Катер до берега', 'Shore launch'], icon: 'boat' },
} satisfies Record<string, { label: LocalizedText; icon: string }>;

export type MarinaService = keyof typeof marinaServiceLabels;
type ActionKind = 'booking' | 'schedule' | 'rules' | 'arrival';
type FormOfStay = 'pontoon' | 'pontoon-or-quay' | 'quay' | 'buoy' | 'landing' | 'anchorage';
export type MarinaPlanning = {
  berthing?: readonly FormOfStay[];
  access?: LocalizedText;
  limits?: Partial<Record<'length' | 'beam' | 'draft' | 'airDraft', number>>;
  services?: readonly (MarinaService | { id: MarinaService; note: LocalizedText })[];
  links?: readonly { kind: ActionKind; href: string }[];
  evidence: {
    checkedAt?: string;
    arrivalSources?: readonly string[];
    sources: readonly string[];
    reading?: { edition: string; page: string };
  };
};

export function standAloneMooringKind(planning?: MarinaPlanning): 'buoy' | 'anchorage' | undefined {
  const berthing = planning?.berthing;
  if (!berthing?.length || berthing.some(form => form !== 'buoy' && form !== 'anchorage')) return undefined;
  return berthing.includes('buoy') ? 'buoy' : 'anchorage';
}

export const marinaBerthingLabels: Record<FormOfStay, LocalizedText> = {
  pontoon: ['Понтон', 'Понтон', 'Pontoon'],
  'pontoon-or-quay': ['Понтон или причальная стенка', 'Понтон або причальна стінка', 'Pontoon or quayside'],
  quay: ['Причальная стенка', 'Причальна стінка', 'Quayside'],
  buoy: ['Швартовный буй', 'Швартовний буй', 'Mooring buoy'],
  landing: ['Высадка на берег', 'Висадка на берег', 'Shore landing'],
  anchorage: ['Якорная стоянка', 'Якірна стоянка', 'Anchorage'],
};

export const marinaLimitLabels: Record<keyof NonNullable<MarinaPlanning['limits']>, LocalizedText> = {
  length: ['Длина', 'Довжина', 'Length'],
  beam: ['Ширина', 'Ширина', 'Beam'],
  draft: ['Осадка', 'Осадка', 'Draught'],
  airDraft: ['Высота над водой', 'Висота над водою', 'Air draught'],
};

export const marinaActionLabels: Record<ActionKind, LocalizedText> = {
  booking: ['Запросить стоянку', 'Запитати стоянку', 'Request a berth'],
  schedule: ['Расписание прохода', 'Розклад проходу', 'Access timetable'],
  rules: ['Правила и разрешения', 'Правила й дозволи', 'Rules and permits'],
  arrival: ['Инструкции марины', 'Вказівки марини', 'Marina arrival information'],
};
