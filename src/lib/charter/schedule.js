import { sameSelection, operatorName } from "./operator-offers.mjs";
import { mountOrder } from "./direct-order.js";
import { regions } from "./locations.mjs";
import { regionalInventory } from "./regional-inventory.mjs";
import { inventory, quote, euro, short, days, zeusId } from "./fleet.mjs";

import { savedDates, rememberDates } from "./trip-dates.js";
function range(prices) {
  const min = Math.min(...prices),
    max = Math.max(...prices);
  return min === max ? euro(min) : euro(min) + " – " + euro(max);
}
export async function renderSchedule(root) {
  const bases = JSON.parse(root.dataset.bases);
  if (!bases.length) return;
  const places = [...new Set(bases.map((b) => regions[b.base]))];
  const query = new URLSearchParams(location.search);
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
    const requested = query.get("s") ?? query.get("start");
    if (requested) query.set("s", requested);
    const format = query.get("sv") === "skippered" ? "skippered" : "bareboat";
    const guests = Number(query.get("g")) || 2;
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
        "Рассчитать с " + short(day) + " · " + euro(q.rent) + " · Свободно" + (bases.length > 1 ? " · " + q.b.marina : ""),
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
      const current = offers.find(o=>o.b.base===base)?.b;
      for (const panel of document.querySelectorAll("[data-operator-options]")) {
        panel.replaceChildren();
        if (!current || !operatorName(current)) continue;
        const label = document.createElement("strong");
        const options = JSON.parse(panel.dataset.operatorOptions);
        const selected = options[current.id];
        label.textContent = "Выбрано · " + operatorName(current) +
          " · депозит отдельно " + (selected?.deposit || "уточняется");
        panel.append(label);
        if (!day) continue;
        for (const item of all) {
          const b = item.b;
          if (b.id === current.id || !sameSelection(current,b) ||
              guests + Number(format==="skippered") > b.berths ||
              (format==="skippered" && !b.skipper)) continue;
          const other = price(item,day,weeks);
          const terms = options[b.id];
          if (!other || !terms) continue;
          const link = document.createElement("a");
          link.className = "vlink";
          const params = new URLSearchParams({s:day,weeks:String(weeks),departure:base,
            boat:b.id,sv:format,g:String(guests)});
          link.href = "/ru/yachts/"+b.id+"/?"+params;
          link.textContent = "Выбрать "+operatorName(b)+" →";
          const details = document.createElement("p");
          details.textContent = "Аренда "+euro(other.rent) +
            (terms.pack != null ? " + обязательные платежи "+euro(terms.pack)+" = "+euro(other.rent+terms.pack)
              : " · обязательные платежи уточняются") +
            " · депозит отдельно "+(terms.deposit || "уточняется");
          const heading = document.createElement("h3");
          heading.textContent = "Другой вариант · " + operatorName(b);
          panel.append(heading,details,link);
        }
      }
      const section = document.querySelector("[data-similar]");
      if (!section) return;
      const grid = section.querySelector("[data-alternatives]");
      grid.replaceChildren();
      const params = new URLSearchParams({
        weeks: String(weeks),
        g: String(guests),
        sv: format,
      });
      if (day) params.set("s", day);
      const models = new Set();
      for (const item of all) {
        const { b } = item;
        if (
          b.base !== base ||
          b.id === root.dataset.id ||
          offers.some(o=>sameSelection(o.b,b)) ||
          b.id === zeusId ||
          models.has(b.model) ||
          !b.cover ||
          b.berths < guests + Number(format === "skippered")
        )
          continue;
        const rents = (day ? [day] : days)
          .map((d) => price(item, d, weeks))
          .filter(Boolean)
          .map((x) => x.rent);
        if (!rents.length) continue;
        models.add(b.model);
        const link = document.createElement("a");
        link.href =
          "/ru/yachts/" +
          b.id +
          "/?" +
          params +
          "&departure=" +
          encodeURIComponent(base);
        const img = document.createElement("img");
        img.src = b.cover;
        img.loading = "lazy";
        img.alt = "";
        link.append(img);
        for (const [tag, value] of [
          ["strong", b.model + " · " + b.name],
          ["small", "Кают — " + b.cabins + " · Мест — " + b.berths],
          ["b", range(rents) + " →"],
        ]) {
          const el = document.createElement(tag);
          el.textContent = value;
          link.append(el);
        }
        grid.append(link);
        if (models.size === 3) break;
      }
      const marina =
        base === "13"
          ? "Афины · Алимос"
          : bases.find((b) => b.base === base)?.marina;
      section.querySelector("[data-place]").textContent =
        marina +
        " · " +
        (period || (day ? "с " + short(day) + " · " : "") + weeks + " нед.") +
        (models.size
          ? " · Аренда без доплат"
          : " · Других проверенных предложений пока нет.");
      section.querySelector("[data-browse]").href =
        "/ru/yacht-search/?" + params + "&base=" + encodeURIComponent(base);
      section.hidden = false;
    }
    const saved = savedDates();
    change(
      requested ?? saved.day,
      Number(query.get("weeks") ?? (requested ? 1 : saved.weeks)),
      false,
    );
  } catch (error) {
    console.error(error);
    status.textContent = "Календарь временно недоступен. Бронирование закрыто.";
  }
}
