type SeaPoint = {
  time: string;
  value: number;
  period?: number;
  dir?: number;
  swell?: number;
  swellPeriod?: number;
  swellDir?: number;
};
type Grid = { lat: number; lon: number; distance: number; points: SeaPoint[] };
const labels = {
  ru: [
    'Волна',
    'Зыбь',
    'Вода',
    'По местному времени',
    'Морской прогноз',
    'Значительная высота, пиковый период и направление, откуда идёт волна. В гавани условия могут отличаться.',
    'Для этого времени нет прогноза волн',
    'Температура поверхности моря',
    'Прилив на выбранное время',
    'Сейчас',
    'Данные о море загружаются…',
    'м',
    'с',
    'км',
    'Ветер за день',
    'Нет данных поблизости',
  ],
  uk: [
    'Хвиля',
    'Брижі',
    'Вода',
    'За місцевим часом',
    'Морський прогноз',
    'Значна висота, піковий період та напрямок, звідки йде хвиля. У гавані умови можуть відрізнятися.',
    'На цей час прогнозу хвиль немає',
    'Температура поверхні моря',
    'Приплив на вибраний час',
    'Зараз',
    'Завантажуємо дані про море…',
    'м',
    'с',
    'км',
    'Вітер за день',
    'Немає даних поблизу',
  ],
  en: [
    'Waves',
    'Swell',
    'Water',
    'Local time',
    'Regional sea state',
    'Significant height, peak period and direction waves come from. Conditions inside the harbour may differ.',
    'No wave forecast for this time',
    'Sea surface temperature',
    'Tide at selected time',
    'Now',
    'Loading sea conditions…',
    'm',
    's',
    'km',
    'Daily wind',
    'No nearby data',
  ],
  fr: [
    'Vagues',
    'Houle',
    'Eau',
    'Heure locale',
    'État de la mer au large',
    'Hauteur significative, période de pic et direction de provenance. Les conditions dans le port peuvent différer.',
    'Prévisions de vagues indisponibles à cette heure',
    'Température de surface de la mer',
    'Marée à l’heure choisie',
    'Maintenant',
    'Chargement des données marines…',
    'm',
    's',
    'km',
    'Vent du jour',
    'Aucune donnée à proximité',
  ],
  de: [
    'Wellen',
    'Dünung',
    'Wasser',
    'Ortszeit',
    'Seegang im Seegebiet',
    'Signifikante Höhe, Spitzenperiode und Herkunftsrichtung. Im Hafen kann der Seegang abweichen.',
    'Keine Wellenvorhersage für diesen Zeitpunkt',
    'Meeresoberflächentemperatur',
    'Gezeit zur gewählten Zeit',
    'Jetzt',
    'Seegang wird geladen…',
    'm',
    's',
    'km',
    'Tageswind',
    'Keine Daten in der Nähe',
  ],
};
export function seaLabels(locale: string) {
  const [wave, swell, water, local, area, note, missing, surface, tide, now, loading, m, s, km, wind, none] =
    labels[locale as keyof typeof labels] ?? labels.en;
  return {
    wave,
    swell,
    water,
    local,
    area,
    note,
    missing,
    surface,
    tide,
    now,
    loading,
    m,
    s,
    km,
    wind,
    none,
  };
}
export function seaPanel(root: HTMLElement, locale: string, directions: string[]) {
  const text = seaLabels(locale);
  const el = (key: string) => root.querySelector<HTMLElement>('[data-sea-' + key + ']')!;
  const panel = el('panel');
  el('map').textContent =
    ({ ru: 'Карта волн', uk: 'Карта хвиль', fr: 'Carte des vagues', de: 'Wellenkarte' }[locale] ??
      'Wave map') + ' · Windy ↗';
  const disabled =
    /\/(ijsselmeer|great-lakes|lake-ontario-thousand-islands|georgian-bay-north-channel|masurian-lakes)\//.test(
      location.pathname,
    );
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const height = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const coord = (g: Grid) => format.format(g.distance) + ' ' + text.km + ' · ' + g.lat + '°, ' + g.lon + '°';
  const cells = new Map<number, SeaPoint>();
  let selected = 0;
  let waves: Grid | undefined, water: Grid | undefined;
  let lastWave = 0,
    lastWater = 0,
    pending = false;
  const tide = document.querySelector<HTMLElement>('[data-geography-tides]');
  const jump = el('tide');
  jump.textContent = text.tide;
  jump.hidden = !tide;
  jump.addEventListener('click', () => {
    tide?.dispatchEvent(new CustomEvent('marine-time', { detail: selected }));
    tide?.scrollIntoView({ block: 'center' });
    tide?.querySelector<HTMLElement>('[data-tide-range]')?.focus({ preventScroll: true });
  });
  function details(h: number, period?: number, dir?: number) {
    return [
      height.format(h) + ' ' + text.m,
      period ? format.format(period) + ' ' + text.s : '',
      dir === undefined ? '' : directions[Math.round(dir / 45) % 8] + ' ' + dir + '°',
    ]
      .filter(Boolean)
      .join(' · ');
  }
  function show(time: number) {
    selected = time;
    if (disabled) return;
    panel.hidden = false;
    const point = cells.get(time);
    el('area').textContent = waves ? text.area + ' · ' + coord(waves) : '';
    el('wave').textContent = point ? details(point.value, point.period, point.dir) : '—';
    el('swell').textContent =
      point?.swell === undefined ? '—' : details(point.swell, point.swellPeriod, point.swellDir);
    const reading = water?.points[0];
    el('water').textContent = reading ? format.format(reading.value) + ' °C' : '—';
    el('sample').textContent =
      water && reading
        ? text.surface + ' · ' + date.format(new Date(reading.time)) + ' UTC · ' + coord(water)
        : '';
    el('note').textContent = point ? text.note : pending ? text.loading : text.missing;
    for (const slot of root.querySelectorAll<HTMLButtonElement>('[data-weather-steps] button')) {
      const row = cells.get(Date.parse(slot.value));
      const badge = slot.querySelector<HTMLElement>('[data-wave-badge]')!;
      badge.textContent = row ? '≈ ' + height.format(row.value) + ' ' + text.m : '';
      badge.hidden = !row;
      badge.dataset.band = !row ? '' : row.value >= 2.5 ? 'high' : row.value >= 1.25 ? 'mid' : 'low';
      slot.setAttribute(
        'aria-label',
        slot.dataset.summary + (row ? ', ' + text.wave + ' ' + height.format(row.value) + ' ' + text.m : ''),
      );
    }
  }
  for (const key of ['water', 'wave', 'swell'] as const) el(key + '-label').textContent = text[key];
  async function load(kind: 'water' | 'waves') {
    try {
      const response = await fetch(root.dataset.url + '&sea=' + kind, {
        cache: 'no-store',
        signal: AbortSignal.timeout(17500),
      });
      if (!response.ok) return;
      const data: Grid | null = await response.json();
      if (!data?.points?.length) return;
      if (kind === 'waves') {
        waves = data;
        lastWave = Date.now();
        cells.clear();
        for (const row of data.points) cells.set(Date.parse(row.time), row);
      } else {
        water = data;
        lastWater = Date.now();
      }
    } catch {
      /* The wind forecast remains usable when a sea feed is unavailable. */
    }
  }
  async function refresh() {
    if (disabled || pending) return;
    const now = Date.now();
    const tasks = [];
    if (now - lastWave >= 30 * 60000) {
      cells.clear();
      waves = undefined;
      tasks.push(load('waves'));
    }
    if (now - lastWater >= 3 * 3600000) {
      water = undefined;
      tasks.push(load('water'));
    }
    if (!tasks.length) return;
    pending = true;
    await Promise.all(
      tasks.map((task) =>
        task.then(() => {
          if (selected) show(selected);
        }),
      ),
    );
    pending = false;
    if (selected) show(selected);
  }
  return { show, refresh, text };
}
