import { whileVisible } from './visible-refresh';
type Event = { at: number; height: number; high: boolean };
export function initNoaa(el: HTMLElement) {
  const root = el.closest<HTMLElement>('section')!;
  const t = JSON.parse(root.dataset.copy!);
  const locale = root.dataset.locale;
  const timeZone = el.dataset.zone;
  const info = el.querySelector<HTMLElement>('[data-noaa-status]')!;
  const days = el.querySelector<HTMLElement>('[data-noaa-days]')!;
  const stamp = new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  });
  const date = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone,
  });
  const time = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone,
  });
  const number = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const format = (e: Event) =>
    (e.high ? t.high : t.low) +
    ' · ' +
    time.format(e.at) +
    ' · ' +
    number.format(e.height) +
    (['ru', 'uk'].includes(locale!) ? ' м' : ' m');
  let events: Event[] = [],
    loaded = 0,
    loading = false;
  whileVisible(el, 60000, async () => {
    if (loading) return;
    loading = true;
    try {
      if (Date.now() - loaded > 3600000) {
        const response = await fetch('/api/marine-weather/forecast?sea=hilo&station=' + el.dataset.noaaId, {
          cache: 'no-store',
          signal: AbortSignal.timeout(11000),
        });
        if (!response.ok) throw Error();
        events = await response.json();
        loaded = Date.now();
      }
      const now = Date.now(),
        today = stamp.format(now);
      const next = events.find((e) => e.at > now);
      if (!next) throw Error();
      info.textContent = t.next + ' · ' + date.format(next.at) + ' · ' + format(next);
      const tag=today+'-'+loaded;
      if(days.dataset.tag===tag)return;
      const open = new Set([...days.querySelectorAll('details[open]')].map(e=>e.getAttribute('data-date')));
      if(!days.childElementCount || !days.dataset.tag?.startsWith(today))open.add(today);
      days.dataset.tag=tag;
      const byDay = new Map<string, HTMLElement>();
      for (const e of events) {
        const key = stamp.format(e.at);
        if (key < today) continue;
        if (!byDay.has(key)) {
          if (byDay.size === 7) break;
          const group = document.createElement('details');
          group.dataset.date = key;
          group.open = open.has(key);
          const title = document.createElement('summary');
          title.textContent = date.format(e.at);
          group.append(title);
          byDay.set(key, group);
        }
        const line = document.createElement('p');
        line.textContent = format(e);
        byDay.get(key)!.append(line);
      }
      days.replaceChildren(...byDay.values());
    } catch {
      info.textContent = t.error;
      days.replaceChildren();
      loaded = 0;
    } finally {
      loading = false;
    }
  });
}
