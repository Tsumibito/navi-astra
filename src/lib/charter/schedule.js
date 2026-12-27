import { enquiryPort } from "./enquiry.mjs";
import { sameSelection, operatorName } from "./operator-offers.mjs";
import { mountOrder } from "./direct-order.js";
import { neighbours, searchHref, areaOf, rentalTitle } from "./neighbours.mjs";
import { regions } from "./locations.mjs";
import { regionalInventory } from "./regional-inventory.mjs";
import { inventory, quote, euro, short, days } from "./fleet.mjs";

import { savedDates, rememberDates } from "./trip-dates.js";
function range(prices) {
  const min = Math.min(...prices),
    max = Math.max(...prices);
  return min === max ? euro(min) : euro(min) + " – " + euro(max);
}
export async function renderSchedule(root) {
  const bases = JSON.parse(root.dataset.bases);
  const origin = JSON.parse(root.dataset.origin);
  const query = new URLSearchParams(location.search);
  const saved = savedDates();
  const requested = query.get("s") ?? query.get("start");
  const initialDay = requested ?? saved.day;
  const initialWeeks =
    Number(query.get("weeks") ?? (requested ? 1 : saved.weeks)) || 1;
  let guests = Number(query.get("g")) || 2;
  let format = query.get("sv") === "skippered" ? "skippered" : "bareboat";
  const section = document.querySelector("[data-similar]");
  function updateSearch(b, day, weeks) {
    for (const link of document.querySelectorAll("[data-search-area]")) {
      link.href = searchHref(b, day, weeks, guests);
      link.textContent = link.classList.contains("vbtn")
        ? "Найти яхту · " + areaOf(b) + " →"
        : "← Поиск яхт · " + areaOf(b);
    }
    const browse = section.querySelector("[data-browse]");
    browse.href = searchHref(b, day, weeks, guests, true);
  }
  updateSearch(origin, initialDay, initialWeeks);
  let refreshComparison;
  let selection;
  if (!bases.length) {
    const ports=JSON.parse(document.querySelector("[data-order-boat]").dataset.enquiry).ports;
    let day = days.includes(initialDay) ? initialDay : "";
    let weeks = [1,2,3,4].includes(initialWeeks) ? initialWeeks : 1;
    function setSelection(port) {
      const target = port ? {...origin,base:port.base,marina:port.marina} : origin;
      for(const view of document.querySelectorAll("[data-base-view]"))
        view.hidden = view.dataset.baseView !== target.base;
      selection = [target, day, weeks];
      updateSearch(target,day,weeks);
      refreshComparison?.(...selection);
    }
    setSelection(enquiryPort(ports,day,weeks));
    const open = mountOrder([], query, (start, duration, port, count, hired) => {
      day = days.includes(start) ? start : "";
      guests=count;
      format=hired?"skippered":"bareboat";
      weeks = duration;
      if (ports.length) rememberDates(day, weeks);
      setSelection(port);
    });
    for (const button of document.querySelectorAll("[data-enquire]")) {
      button.onclick = () => open(day || (ports.length?"":document.querySelector("#yacht-order [name=start]").value), weeks);
      button.disabled = false;
    }
    if (!origin.base || (!ports.length && !days.includes(initialDay))) return;
    bases.push(origin, ...ports);
  }
  const places = [...new Set(bases.map((b) => regions[b.base]))];
  const status = root.querySelector("[data-week-status]");
  const pickers = [...document.querySelectorAll("[data-picker]")];
  try {
    const packs = await Promise.all(
      places.includes(undefined)
        ? [inventory()]
        : places.map(regionalInventory),
    );
    const all = packs.flatMap(({ boats, deals }) =>
      boats.map((b) => ({ b, deals })),
    );
    const offers = all.filter(({ b }) => b.id === root.dataset.id);

    if (requested) query.set("s", requested);

    const pack = Number(root.dataset.pack || 0);
    const price = (item, start, n) =>
      quote(item.b, start, n, item.deals, format);
    function pick(start, n) {
      for (const item of offers) {
        if (
          start === requested &&
          query.has("departure") &&
          item.b.base !== query.get("departure")
        )
          continue;
        const q = price(item, start, n);
        if (q) return q;
      }
    }
    const cells = [...root.querySelectorAll("[data-saturday]")];
    if (!status) {
      refreshComparison = compare;
      compare(...selection);
      return;
    }
    const open = mountOrder(offers, query, change);
    for (const cell of cells) {
      const day = cell.dataset.saturday,
        q = pick(day, 1);
      for (const p of pickers) {
        const opt = new Option("Сб, " + short(day) + " 2027", day);
        opt.disabled = !q;
        p.querySelector("[data-depart]").add(opt);
      }
      if (!q) {
        cell.querySelector("span").textContent = "Недоступно";
        continue;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = euro(q.rent);
      button.setAttribute(
        "aria-label",
        "Рассчитать с " +
          short(day) +
          " · " +
          euro(q.rent) +
          " · Свободно" +
          (bases.length > 1 ? " · " + q.b.marina : ""),
      );
      button.onclick = () => {
        change(day, 1);
        open(day, 1);
      };
      if (bases.length > 1) button.title = q.b.marina;
      cell.querySelector("span").replaceWith(button);
    }
    status.textContent = "";
    for (const p of pickers) {
      const start = p.querySelector("[data-depart]"),
        duration = p.querySelector("[data-duration]");
      start.onchange = duration.onchange = () =>
        change(start.value, +duration.value);
      p.querySelector("[data-open-order]").onclick = () =>
        open(start.value, +duration.value);
    }
    function change(day, weeks, updateUrl = true) {
      if (!days.includes(day)) day = "";
      if (![1, 2, 3, 4].includes(weeks)) weeks = 1;
      rememberDates(day, weeks);
      if (updateUrl) {
        const url = new URL(location.href);
        for (const key of ["s", "start", "e", "weeks", "departure"])
          url.searchParams.delete(key);
        if (day) {
          url.searchParams.set("s", day);
          url.searchParams.set("weeks", String(weeks));
          if (day === requested && query.has("departure"))
            url.searchParams.set("departure", query.get("departure"));
        }
        history.replaceState(history.state, "", url);
      }
      const q = day ? pick(day, weeks) : null;
      const prices = day
        ? []
        : days
            .map((d) => pick(d, weeks))
            .filter(Boolean)
            .map((x) => x.rent + pack);
      const basis = pack ? " с обязательным пакетом" : " без доплат";
      const period = q
        ? short(day) + " — " + short(q.end) + " " + q.end.slice(0, 4)
        : "";
      const message = q
        ? period + " · " + euro(q.rent + pack) + basis
        : day
          ? "С " +
            short(day) +
            " на выбранный срок нет подтверждённых цен. Измените дату или срок."
          : prices.length
            ? range(prices) +
              (weeks === 1 ? " за неделю" : " за " + weeks + " нед.") +
              basis +
              ". Выберите дату для расчёта."
            : "Нет проверенных предложений на этот срок.";
      for (const p of pickers) {
        p.querySelector("[data-depart]").value = day;
        p.querySelector("[data-duration]").value = String(weeks);
        p.querySelector("[data-estimate]").textContent = message;
        p.querySelector("[data-open-order]").disabled =
          !open || (!q && !prices.length);
      }
      for (const cell of cells)
        cell.classList.toggle("selected", cell.dataset.saturday === day);
      const base =
        q?.b.base ??
        bases.find((b) => b.base === query.get("departure"))?.base ??
        bases[0].base;
      const current = offers.find((o) => o.b.base === base)?.b;
      for (const panel of document.querySelectorAll(
        "[data-operator-options]",
      )) {
        panel.replaceChildren();
        if (!current || !operatorName(current)) continue;
        const label = document.createElement("strong");
        const options = JSON.parse(panel.dataset.operatorOptions);
        const selected = options[current.id];
        label.textContent =
          "Выбрано · " +
          operatorName(current) +
          " · депозит отдельно " +
          (selected?.deposit || "уточняется");
        panel.append(label);
        if (!day) continue;
        for (const item of all) {
          const b = item.b;
          if (
            b.id === current.id ||
            !sameSelection(current, b) ||
            guests + Number(format === "skippered") > b.berths ||
            (format === "skippered" && !b.skipper)
          )
            continue;
          const other = price(item, day, weeks);
          const terms = options[b.id];
          if (!other || !terms) continue;
          const link = document.createElement("a");
          link.className = "vlink";
          const params = new URLSearchParams({
            s: day,
            weeks: String(weeks),
            departure: base,
            boat: b.id,
            sv: format,
            g: String(guests),
          });
          link.href = "/ru/yachts/" + b.id + "/?" + params;
          link.textContent = "Выбрать " + operatorName(b) + " →";
          const details = document.createElement("p");
          details.textContent =
            "Аренда " +
            euro(other.rent) +
            (terms.pack != null
              ? " + обязательные платежи " +
                euro(terms.pack) +
                " = " +
                euro(other.rent + terms.pack)
              : " · обязательные платежи уточняются") +
            " · депозит отдельно " +
            (terms.deposit || "уточняется");
          const heading = document.createElement("h3");
          heading.textContent = "Другой вариант · " + operatorName(b);
          panel.append(heading, details, link);
        }
      }
      const target = current || origin;
      updateSearch(target, day, weeks);
      compare(target, day, weeks);
      for (const picker of pickers) {
        let link = picker.querySelector("[data-find-alternative]");
        if (!link) {
          link = document.createElement("a");
          link.href = "#compare";
          link.className = "vlink";
          link.dataset.findAlternative = "";
          picker.append(link);
        }
        link.hidden = !!q || !day;
        link.textContent = "Другие яхты на эти даты ↓";
      }
    }
    function compare(target, day, weeks) {
      const grid = section.querySelector("[data-alternatives]");
      const dealsByBoat = new Map(all.map((item) => [item.b, item.deals]));
      const prices = new Map();
      const choices = neighbours(target, [...dealsByBoat.keys()], (b) => {
        if (
          b.berths < guests + Number(format === "skippered") ||
          (format === "skippered" && !b.skipper)
        )
          return false;
        const rents = (day ? [day] : days)
          .map((d) => quote(b, d, weeks, dealsByBoat.get(b), format))
          .filter(Boolean)
          .map((q) => q.rent);
        if (!rents.length) return false;
        prices.set(b, range(rents));
        return true;
      });
      const local =
        choices.length && choices.every((b) => b.base === target.base);
      section.querySelector("[data-other-title]").textContent = rentalTitle(target);
      const when = (day ? "с " + short(day) + " · " : "") + weeks + " нед.";
      section.querySelector("[data-place]").textContent =
        (local ? "Другие яхты в этой марине · " + target.marina : areaOf(target)) +
        " · " +
        when +
        (choices.length
          ? " · Стоимость аренды без доплат"
          : " · На этот срок вариантов пока нет. Измените даты в поиске.");
      grid.replaceChildren();
      for (const b of choices) {
        const params = new URLSearchParams({
          weeks: String(weeks),
          g: String(guests),
          sv: format,
          departure: b.base,
        });
        if (day) params.set("s", day);
        const link = document.createElement("a");
        link.href = "/ru/yachts/" + b.id + "/?" + params;
        const img = new Image(720, 400);
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = "";
        img.src = b.cover;
        link.append(img);
        for (const [tag, value] of [
          ["strong", b.model + " · " + b.name],
          ["small", b.marina],
          [
            "small",
            b.year + " г. · Кают — " + b.cabins + " · Мест — " + b.berths,
          ],
          ["b", prices.get(b) + " →"],
        ]) {
          const el = document.createElement(tag);
          el.textContent = value;
          link.append(el);
        }
        grid.append(link);
      }
    }
    change(initialDay, initialWeeks, false);
  } catch (error) {
    console.error(error);
    if (status)
      status.textContent =
        "Календарь временно недоступен. Бронирование закрыто.";
  }
}
