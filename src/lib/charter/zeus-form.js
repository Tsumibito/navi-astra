import { setupBooking } from "./booking.js";
import { discount, promotions } from "./fleet.mjs";
import { setupSeason } from "./season.mjs";
import {
  paymentPlan,
  selectedExtras,
  estimate,
  readCalendar,
  plusWeeks,
} from "./zeus-quote.mjs";

export function setupQuote(root, fees) {
  let deals = [];
  const wizard = setupBooking(root, update, () => quote.status);
  const {
    modal,
    form,
    el,
    grid,
    mode,
    adults,
    kids,
    start,
    end,
    context,
    labels,
    level,
    file,
    review,
    overview,
    deposit,
    next,
    local,
    showStep,
  } = wizard;
  const dates = root.querySelector("[data-dates]");

  const services = root.querySelector("[data-options]");

  const quantities = fees.extras.map(() => 0);
  let hold = false,
    extraAmount = 0,
    extrasText = "";
  for (const panel of [services]) {
    panel.addEventListener("change", ({ target }) => {
      if (target.matches("[data-extra]")) {
        const i = Number(target.dataset.extra);
        if (target.checked && fees.extras[i].arrival)
          fees.extras.forEach((item, j) => {
            if (item.arrival) quantities[j] = 0;
          });
        quantities[i] = target.checked ? 1 : 0;
      } else if (target.matches("[data-qty]")) {
        quantities[Number(target.dataset.qty)] = Number(target.value);
      } else if (target.matches("[data-hold]")) hold = target.checked;
      update();
    });
  }
  const money = (n) => n.toLocaleString("ru-RU") + " €";
  const date = (day, options = { day: "numeric", month: "short" }) =>
    new Date(day + "T12:00Z").toLocaleDateString("ru-RU", {
      ...options,
      timeZone: "UTC",
    });
  const keys = [];
  const now = new Date(
    new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Athens" }) +
      "T12:00Z",
  );
  const first = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 7),
  );
  first.setUTCDate(first.getUTCDate() + ((6 - first.getUTCDay() + 7) % 7));
  const lastYear = now.getUTCFullYear() + 1;
  for (
    let day = first.toISOString().slice(0, 10);
    day <= lastYear + "-12-31";
    day = plusWeeks(day, 1)
  )
    keys.push(day);
  let calendar,
    rates = {},
    touched = false;
  const fallback =
    now.getUTCMonth() === 11
      ? keys.find((k) => k.startsWith(String(lastYear)))
      : keys[0];
  let selected =
    start.value &&
    keys.includes(start.value) &&
    new Date(start.value + "T12:00Z").getUTCDay() === 6
      ? start.value
      : fallback;
  let weeks = 1,
    quote;
  touched = selected === start.value;
  const incoming =
    (Date.parse(end.value) - Date.parse(start.value)) / 604800000;
  if (
    selected === start.value &&
    Number.isInteger(incoming) &&
    incoming >= 1 &&
    incoming <= 4
  )
    weeks = incoming;
  const hired = () => mode.value === "skippered";
  const calculate = (day) => {
    const result = estimate(rates, day, weeks, hired(), fees);
    if (result.amount !== null) {
      result.deal = discount(
        deals,
        fees.id,
        "13",
        day,
        weeks,
        result.rent,
        mode.value,
      );
      if (result.deal) {
        result.amount -= result.rent - result.deal.rent;
        result.rent = result.deal.rent;
      }
      result.amount += extraAmount;
    }
    return result;
  };
  const renderSeason = setupSeason(
    root.querySelector("[data-calendar]"),
    keys,
    (day) => {
      touched = true;
      selected = day;
      update();
      dates.querySelector("[data-start]").focus({ preventScroll: true });
      root.querySelector("#cost").scrollIntoView({ block: "start" });
    },
  );
  function update() {
    const { step, saving } = wizard;
    if (!form.contains(grid)) return;
    rates = readCalendar(calendar, fees.id, "13");
    const extras = selectedExtras(fees.extras, quantities, weeks);
    extraAmount = extras.reduce((sum, x) => sum + x.amount, 0);
    extrasText = extras
      .map(
        (x) =>
          x.name +
          (x.quantity > 1 ? " × " + x.quantity : "") +
          " · " +
          money(x.amount),
      )
      .join(", ");
    for (const panel of [services]) {
      panel
        .querySelectorAll("[data-extra]")
        .forEach((box) => (box.checked = !!quantities[box.dataset.extra]));
      panel.querySelectorAll("[data-qty]").forEach((sel) => {
        sel.hidden = !quantities[sel.dataset.qty];
        sel.value = String(quantities[sel.dataset.qty] || 1);
      });
      panel.querySelector("[data-hold]").checked = hold;
      panel.querySelector("[data-extra-total]").textContent = extraAmount
        ? money(extraAmount)
        : "Выбрать";
      panel.querySelector("[data-selected-extras]").textContent = extrasText;
    }
    quote = calculate(selected);
    context.final_price.value = String(quote.rent ?? "");
    const promo = root.querySelector("[data-discount]");
    promo.textContent = quote.deal
      ? " · −" +
        money(quote.deal.retail - quote.rent) +
        " от " +
        money(quote.deal.retail)
      : "";
    form.dataset.service = hold ? "yacht-charter-hold" : "yacht-charter";
    form.querySelector("[data-booking-action]").value = hold
      ? "hold_48h"
      : "booking";

    context.selected_extras.value = extrasText;
    context.estimated_extras.value = String(extraAmount + quote.skipper);
    context.mandatory_extras.value = String(fees.pack);
    context.estimated_total.value =
      quote.amount === null ? "" : String(quote.amount);
    context.hold_fee.value = hold ? "20" : "";
    context.refundable_deposit.value = hired() ? "0" : String(fees.deposit);
    context.currency.value = "EUR";
    start.value = selected;
    end.value = quote.returnDate;
    const period =
      date(selected) +
      " — " +
      date(end.value, { day: "numeric", month: "short", year: "numeric" });
    const blocked = quote.status !== "priced";
    renderSeason({
      selected,
      end: quote.returnDate,
      blocked,
      rates,
      checked:
        calendar?.sheetChecked && Object.values(rates).includes("booked")
          ? Math.min(
              Date.parse(calendar.sheetChecked),
              Date.parse(calendar.checked),
            )
          : calendar?.checked,
    });
    const amount =
      quote.amount === null
        ? blocked
          ? quote.status === "closed"
            ? "Выход закрыт"
            : quote.status==="unknown"?"Доступность не проверена":"Есть занятая неделя"
          : "Цена уточняется"
        : money(quote.amount);
    const summary =
      period + " · " + (quote.amount === null ? "" : "≈ ") + amount;
    const plan = paymentPlan({
      today: new Date().toLocaleDateString("sv-SE", {
        timeZone: "Europe/Athens",
      }),
      start: selected,
      rent: quote.rent,
      hold,
      terms: fees.terms,
    });
    context.booking_advance.value = String(plan.advance ?? "");
    context.booking_balance.value = String(plan.balance ?? "");
    context.balance_due.value = plan.due || "";
    const onBase = fees.pack + extraAmount + quote.skipper;
    const schedule = root.querySelector("[data-plan]");
    schedule.replaceChildren();
    const lines = [];
    function payment(label, value) {
      const row = document.createElement("div");
      const text = document.createElement("span");
      const sum = document.createElement("b");
      text.textContent = label;
      sum.textContent = value === null ? "По счёту" : money(value);
      row.append(text, sum);
      schedule.append(row);
      lines.push(label + " — " + sum.textContent);
    }
    schedule.hidden = blocked;
    if (!blocked) {
      payment(
        hold
          ? "Сейчас за опцию"
          : plan.balance
            ? "Сейчас · аванс " + fees.terms.advancePercent + "%"
            : plan.first === null
              ? "Первый платёж"
              : "Сейчас · вся аренда",
        plan.first,
      );
      if (plan.afterHold !== null)
        payment("При бронировании с зачётом 20 €", plan.afterHold);
      if (plan.balance)
        payment(
          "Остаток до " +
            date(plan.due, { day: "numeric", month: "long", year: "numeric" }),
          plan.balance,
        );
      payment("На базе · пакет и услуги", onBase);
    }
    root.querySelector("[data-trip-range]").textContent = period;
    root.querySelector("[data-paid-services]").hidden = !extraAmount;
    root.querySelector("[data-paid-sum]").textContent = money(extraAmount);
    root.querySelector("[data-cta]").textContent = hold
      ? "Запросить опцию"
      : "Перейти к бронированию";
    for (const panel of [dates]) {
      const picker = panel.querySelector("[data-start]");
      for (const option of picker.options) {
        const q = calculate(option.value);
        option.disabled = q.status !== "priced";
        option.textContent =
          date(option.value, {
            day: "numeric",
            month: "short",
            year: "numeric",
          }) +
          (q.status === "closed"
            ? " · закрыто"
            : option.disabled
              ? q.status==="unknown"?" · нет данных":" · занято"
              : "");
      }
      picker.value = selected;
      panel.querySelector("[data-weeks]").value = String(weeks);
      const group = panel.querySelector(".zd-days");
      if (!group.querySelector('[data-day="' + selected + '"]')) {
        const from = Math.min(keys.indexOf(selected), keys.length - 4);
        group.replaceChildren(
          ...keys.slice(from, from + 4).map((day) => {
            const button = document.createElement("button");
            button.type = "button";
            button.dataset.day = day;
            button.append(
              document.createElement("span"),
              document.createElement("strong"),
            );
            button.firstChild.textContent = date(day);
            return button;
          }),
        );
      }
      for (const b of group.children) {
        const q = calculate(b.dataset.day);
        b.disabled =
          !keys.includes(b.dataset.day) ||
          q.status !== "priced";
        b.setAttribute("aria-pressed", String(b.dataset.day === selected));
        b.lastChild.textContent = !keys.includes(b.dataset.day)
          ? "—"
          : b.disabled
            ? q.status === "closed"
              ? "Закрыто"
              : q.status==="unknown"?"Нет данных":"Занято"
            : q.amount === null
              ? "Уточнить"
              : money(q.amount);
      }
      panel.querySelector(".zd-result").textContent = summary;
      panel.querySelector("[data-source]").textContent =
        (quote.status === "unknown"
          ? ""
          : (blocked ? "" : "Свободно по данным ") +
            "Booking Manager, " +
            new Date(
              quote.status === "closed"
                ? calendar.calendarChecked
                : blocked
                  ? (calendar.sheetChecked ?? calendar.checked)
                  : calendar.checked,
            ).toLocaleString("ru-RU", {
              dateStyle: "short",
              timeStyle: "short",
            }) +
            ". ") + "Уточним цену и доступность перед бронированием.";
    }
    const format = hired() ? "skippered" : "bareboat";
    root
      .querySelectorAll("[data-open-service-form]")
      .forEach(
        (b) => (
          (b.dataset.prefillCharterFormat = format),
          (b.dataset.service = hold ? "yacht-charter-hold" : "yacht-charter")
        ),
      );
    root.querySelector('input[value="' + format + '"]').checked = true;
    root.querySelectorAll("[data-hired]").forEach((e) => (e.hidden = !hired()));
    root.querySelector("[data-own]").hidden = hired();
    root.querySelector("[data-rent]").textContent =
      quote.rent === null ? "—" : money(quote.rent);
    root.querySelector("[data-skipper]").textContent = money(quote.skipper);
    root.querySelector("[data-total]").textContent = amount;
    root.querySelector("[data-top-price]").textContent =
      quote.amount === null ? amount : "≈ " + amount;
    root.querySelector("[data-top-range]").textContent =
      period +
      " · " +
      (hired() ? "со шкипером" : "шкипер в вашей команде") +
      " · с пакетом";
    root.querySelector("[data-crew]").disabled = blocked;
    next.disabled = blocked || saving;
    review
      .querySelector(".plan")
      .replaceChildren(
        ...Array.from(schedule.children, (x) => x.cloneNode(true)),
      );
    overview.textContent = [
      +adults.value + +kids.value + " чел.",
      hired() ? "Наёмный шкипер" : level.value,
      !hired() && file.files[0] ? "Лицензия приложена" : "",
      extrasText,
      el("message").value.trim(),
    ]
      .filter(Boolean)
      .join(" · ");
    deposit.textContent = hired()
      ? "Без возвратного депозита. Питание шкипера отдельно."
      : "Отдельно на базе — возвратный депозит " + money(fees.deposit) + ".";
    el("skipper_qualification").value = hired() ? "" : level.value;
    form.querySelector("[data-submit-label]").textContent = local
      ? "Завершить предпросмотр"
      : hold
        ? "Запросить опцию"
        : "Отправить заявку";

    form.querySelector("[data-modal-intro]").textContent = blocked
      ? "Выбранный период недоступен. Вернитесь к датам."
      : step === 2
        ? hired()
          ? "Шкипер уже выбран. Укажите до 9 гостей."
          : "До 10 человек, включая вашего шкипера."
        : step === 3
          ? "Добавьте детали поездки или пропустите этот шаг."
          : summary + " · " + (hired() ? "с наёмным шкипером" : "шкипер в вашей команде");
    const limit = hired() ? 9 : 10;
    adults.setCustomValidity(
      +adults.value + +kids.value > limit
        ? "Вместе с детьми можно указать до " + limit + " человек."
        : "",
    );
    el("skipper_qualification").disabled = hired();
    labels.skipper_qualification.hidden = true;
  }
  for (const panel of [dates]) {
    const picker = panel.querySelector("[data-start]");
    picker.append(...keys.map((k) => new Option(k, k)));
    picker.onchange = () => {
      touched = true;
      selected = picker.value;
      update();
    };
    panel.querySelector("[data-weeks]").onchange = (e) => {
      touched = true;
      weeks = Number(e.target.value);
      update();
    };
    panel.querySelector(".zd-days").onclick = (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      touched = true;
      selected = b.dataset.day;
      update();
    };
  }
  root.querySelectorAll("[name=helm]").forEach((b) =>
    b.addEventListener("change", () => {
      mode.value = b.value;
      if (hired()) {
        file.value = "";
        file.onchange();
        level.value = "";
      }
      update();
    }),
  );
  showStep(1, false);
  update();
  async function refresh() {
    try {
      const response = await fetch("/charter/weeks/13/" + fees.id + ".json", {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return;
      const incoming = await response.json();
      if (incoming.yacht !== fees.id || incoming.base !== "13") return;
      if (
        calendar &&
        Date.parse(incoming.checked) < Date.parse(calendar.checked)
      )
        return;
      deals = await promotions();
      calendar = incoming;
      rates = readCalendar(calendar, fees.id, "13");
      if (!touched && !new URLSearchParams(location.search).has("s") && !modal.open && !Number.isFinite(rates[selected]))
        selected = keys.find((k) => Number.isFinite(rates[k])) || selected;
    } catch {
      /* Keep the last dated snapshot if refresh fails. */
    } finally {
      update();
    }
  }
  refresh();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  setInterval(() => {
    if (!document.hidden) refresh();
  }, 300000);
}
