import { days, quote, today } from "./fleet.mjs";
import { plusWeeks } from "./zeus-quote.mjs";
import { saturdays } from "./season.mjs";
import { enquiryPort } from "./enquiry.mjs";
import { savedDates, rememberDates } from "./trip-dates.js";
import { languageTag, marinaLabel } from "./search-labels.mjs";
import { profileCopy } from "./profile-copy.mjs";

export function initInternationalProfile(root) {
  const { base, marina, boats, ports, next, deals } = JSON.parse(
    root.dataset.profile,
  );
  const lang = root.dataset.lang;
  const t = profileCopy(lang);
  const money = new Intl.NumberFormat(languageTag(lang), {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  });
  const date = new Intl.DateTimeFormat(languageTag(lang), {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const month = new Intl.DateTimeFormat(languageTag(lang), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const find = (s) => root.querySelector(s);
  const season = find('[name="season"]'),
    start = find('[name="departure"]'),
    duration = find('[name="duration"]');
  const head = document.querySelector("[data-profile-quote]"),
    preview = find("[data-preview]");
  const button = find("[data-inquire]"),
    calendar = find(".calendar");
  const params = new URLSearchParams(location.search);
  const saved = savedDates();
  const requested = params.get("s") || params.get("start") || saved.day || "";
  const weeks = Number(
    params.get("weeks") ||
      (params.has("s") || params.has("start") ? 1 : saved.weeks),
  );
  if ([1, 2, 3, 4].includes(weeks)) duration.value = String(weeks);
  if (next && requested.startsWith("2028")) season.value = "2028";
  const firstDay = plusWeeks(today(), 1);
  const requestedBase = params.get("departure");
  let options = [],
    selected;
  function offer(day, n) {
    if (day < firstDay) return null;
    if (season.value === "2028") {
      const rates = Array.from(
        { length: n },
        (_, i) => next.rates[plusWeeks(day, i)],
      );
      return rates.every((x) => Number.isFinite(x) && x > 0)
        ? { base: next.base, marina, rent: rates.reduce((a, b) => a + b, 0) }
        : null;
    }
    if (!boats.length) {
      const port = enquiryPort(ports, day, n);
      return port ? { base: port.base, marina: port.marina, rent: null } : null;
    }
    for (const boat of boats) {
      if (day === requested && requestedBase && boat.base !== requestedBase)
        continue;
      const q = quote(boat, day, n, deals);
      if (q)
        return {
          base: boat.base,
          marina: boat.marina,
          rent: q.rent,
          retail: q.retail,
          hiredRent: quote(boat, day, n, deals, "skippered")?.rent,
        };
    }
    return null;
  }

  function render(initial = "") {
    const year = Number(season.value);
    const n = Number(duration.value);
    const flex = year === 2027 && !boats.length && !ports.length;
    const dates = year === 2028 ? saturdays(year) : days;
    const blank = flex ? t.selectMonth : t.choose;
    find("[data-start-label]").textContent = flex ? t.month : t.start;
    find("[data-calendar]").hidden = flex;
    find("[data-season-title]").textContent = season.value;
    find("[data-calendar-note]").textContent =
      year === 2028 ? t.estimate : boats.length ? t.rate : t.contact;
    calendar.replaceChildren();
    start.replaceChildren(new Option(blank, ""));
    options = [];
    const values = flex
      ? [
          ...new Set(
            dates.filter((d) => d >= firstDay).map((d) => d.slice(0, 7)),
          ),
        ]
      : dates;
    for (const day of values) {
      const o = flex ? { base, marina, rent: null } : offer(day, n);
      const label = flex
        ? month.format(new Date(day + "-01"))
        : date.formatRange(new Date(day), new Date(plusWeeks(day, n)));
      if (o) {
        options.push({ ...o, start: day, weeks: n, label });
        start.add(
          new Option(label + (o.rent ? " · " + money.format(o.rent) : ""), day),
        );
      }
      if (flex) continue;
      const cell = document.createElement("button"),
        price = document.createElement("strong");
      cell.type = "button";
      cell.value = day;
      cell.disabled = !o;
      price.textContent = o?.rent
        ? money.format(o.rent)
        : o
          ? t.available
          : t.unavailable;
      cell.append(label, price);
      cell.onclick = () => {
        start.value = day;
        select(true);
        open();
      };
      calendar.append(cell);
    }
    const candidate = flex ? initial.slice(0, 7) : initial;
    const valid = options.some((o) => o.start === candidate);
    start.value = valid ? candidate : "";
    select(false, Boolean(candidate && !valid));
  }
  function select(save, conflict = false) {
    selected = options.find((o) => o.start === start.value);
    const rents = options.map((o) => o.rent).filter(Number.isFinite);
    const min = Math.min(...rents),
      max = Math.max(...rents);
    const range = rents.length
      ? money.format(min) +
        (max === min ? "" : " – " + money.format(max)) +
        (duration.value === "1"
          ? " " + t.week
          : " · " + t.duration + " " + duration.value)
      : t.contact;
    const heading = selected
      ? selected.label +
        (selected.start.length === 7
          ? ""
          : " " +
            (plusWeeks(selected.start, selected.weeks).slice(0, 4) !==
            season.value
              ? season.value +
                "–" +
                plusWeeks(selected.start, selected.weeks).slice(0, 4)
              : season.value)) +
        " · " +
        (selected.rent ? money.format(selected.rent) : t.contact)
      : range;
    head.textContent = heading;
    preview.replaceChildren();
    if (selected?.retail > selected?.rent) {
      const old = document.createElement("del");
      old.textContent = money.format(selected.retail);
      preview.append(old, " ");
    }
    preview.append(conflict || !options.length ? t.conflict : heading);
    document.querySelector("[data-profile-marina]").textContent = marinaLabel(
      selected?.marina || marina,
      lang,
    );
    button.textContent =
      (selected
        ? t.inquiry
        : options.length
          ? start.options[0].textContent
          : t.duration) + " →";
    button.disabled = false;
    for (const cell of calendar.children)
      cell.setAttribute("aria-pressed", String(cell.value === start.value));
    if (save) {
      const url = new URL(location.href);
      for (const key of ["s", "start", "e", "weeks", "departure"])
        url.searchParams.delete(key);
      if (selected) {
        url.searchParams.set("s", selected.start);
        url.searchParams.set("weeks", String(selected.weeks));
        if (selected.base) url.searchParams.set("departure", selected.base);
      }
      history.replaceState(null, "", url);
      rememberDates(selected?.start, Number(duration.value));
    }
    for (const link of document.querySelectorAll(
      "[data-profile-search], [data-other-rates]",
    )) {
      const url = new URL(link.href);
      for (const key of ["s", "start", "weeks"]) url.searchParams.delete(key);
      const i = days.indexOf(selected?.start);
      if (i >= 0) {
        if (link.hasAttribute("data-other-rates")) {
          const rates = JSON.parse(link.dataset.otherRates).slice(
            i,
            i + selected.weeks,
          );
          link.hidden =
            rates.length !== selected.weeks ||
            rates.some((rate) => !(rate > 0));
        }
        url.searchParams.set("s", selected.start);
        url.searchParams.set("weeks", String(selected.weeks));
      } else if (link.hasAttribute("data-other-rates")) link.hidden = false;
      if (link.hasAttribute("data-profile-search") && (selected?.base || base))
        url.searchParams.set("base", selected?.base || base);
      link.href = url.href;
    }
  }
  function open() {
    if (!selected) {
      const el = options.length ? start : duration;
      el.focus();
      try {
        el.showPicker?.();
      } catch {}
      return;
    }
    window.dispatchEvent(
      new CustomEvent("yacht-inquiry", { detail: selected }),
    );
  }
  season.onchange = () => {
    render();
    select(true);
  };
  start.onchange = () => select(true);
  duration.onchange = () => {
    const v = start.value;
    render(v);
    select(true, !!v && !selected);
  };
  button.onclick = open;
  render(requested);
}
