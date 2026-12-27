const MONTHS = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
const labels = {
  free: "Свободно",
  booked: "Занято",
  closed: "Закрыто",
  unknown: "Нет данных",
  past: "—",
};
export function saturdays(year) {
  const first = new Date(Date.UTC(year, 0, 1, 12));
  first.setUTCDate(1 + ((6 - first.getUTCDay() + 7) % 7));
  const days = [];
  for (
    let d = first;
    d.getUTCFullYear() === year;
    d.setUTCDate(d.getUTCDate() + 7)
  ) {
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function seasonState(rate, selectable) {
  if (!selectable) return "past";
  if (rate === "closed") return "closed";
  if (rate === "booked") return "booked";
  return Number.isFinite(rate) && rate > 0 ? "free" : "unknown";
}

export function setupSeason(root, keys, choose) {
  const picker = root.querySelector("[data-year]");
  const container = root.querySelector("[data-months]");
  const note = root.querySelector("[data-checked]");
  const available = new Set(keys);
  const years = [...new Set(keys.map((k) => k.slice(0, 4)))];
  for (const year of years) picker.add(new Option(year, year));
  const fmt = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const buttons = new Map();
  let view, previous;
  function paint() {
    if (!view) return;
    const { selected, end, rates, checked, blocked } = view;
    const year = Number(picker.value);
    if (container.dataset.renderYear !== picker.value) {
      const rows = MONTHS.map((name) => {
        const row = document.createElement("div"),
          heading = document.createElement("h3");
        row.className = "season-month";
        heading.textContent = name;
        row.append(heading);
        return row;
      });
      buttons.clear();
      for (const day of saturdays(year)) {
        const start = new Date(day + "T12:00Z"),
          finish = new Date(start);
        finish.setUTCDate(start.getUTCDate() + 7);
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.week = day;
        b.append(
          document.createElement("strong"),
          document.createElement("small"),
        );
        b.firstChild.textContent = day.slice(8) + "." + day.slice(5, 7);
        b.title = fmt.format(start) + " — " + fmt.format(finish);
        rows[start.getUTCMonth()].append(b);
        buttons.set(day, b);
      }
      container.replaceChildren(...rows);
      container.dataset.renderYear = picker.value;
    }
    let known = 0;
    for (const [day, b] of buttons) {
      const state = seasonState(rates[day], available.has(day));
      const active =
        !blocked && selected <= day && day < end && state === "free";
      b.dataset.state = active ? "selected" : state;
      b.disabled = state !== "free";
      b.setAttribute("aria-pressed", String(active));
      b.setAttribute("aria-label", b.title + " · " + labels[state]);
      b.lastChild.textContent = labels[state];
      if (state === "closed" || state === "booked" || state === "free") known++;
    }
    note.textContent =
      (known
        ? "Booking Manager · " +
          new Date(checked).toLocaleString("ru-RU", {
            dateStyle: "short",
            timeStyle: "short",
          }) +
          ". "
        : "") +
      "«Закрыто» означает, что выход недоступен в календаре оператора. Перед бронированием ещё раз проверим даты и цену.";
  }
  picker.onchange = paint;
  container.onclick = (e) => {
    const button = e.target.closest("button[data-week]");
    if (button && !button.disabled) choose(button.dataset.week);
  };
  return (data) => {
    view = data;
    if (previous !== data.selected) {
      picker.value = data.selected.slice(0, 4);
      previous = data.selected;
    }
    paint();
  };
}
