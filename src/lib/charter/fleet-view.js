import { operatorName } from "./operator-offers.mjs";
import { fleetPage } from "./fleet-pages.mjs";
import { savedDates, rememberDates } from "./trip-dates.js";
import { regionalInventory } from "./regional-inventory.mjs";
import {
  regions,
  countries,
  destinations,
  matchesLocation,
} from "./locations.mjs";
import {
  days,
  feesFor,
  inventory,
  json,
  quote,
  find,
  euro,
  short,
  today,
  zeusId,
} from "./fleet.mjs";
import { paymentPlan, plusWeeks } from "./zeus-quote.mjs";
import { setupBooking } from "./booking.js";

function node(tag, text = "", cls = "") {
  const e = document.createElement(tag);
  e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function photo(src, title) {
  const img = node("img");
  Object.assign(img, {
    src,
    alt: title,
    width: 600,
    height: 400,
    loading: "lazy",
    decoding: "async",
  });
  return img;
}
const period = (q) => short(q.start) + " — " + short(q.end) + " 2027";
const name = (b) => b.model + " · " + b.name;
function card(q, f) {
  const { b, deal, rent, retail } = q;
  const el = node("article", "", "fleet-card"),
    body = node("div", "", "fleet-body");
  el.append(photo(b.cover, name(b)), body);
  const place = b.base === "13" ? "Афины · Алимос" : b.marina.split(", ")[0];
  body.append(
    ...(f.base === b.base ? [] : [node("small", place)]),
    node("h3", name(b)),
    node("span", b.year + " · кают " + b.cabins + " · мест " + b.berths),
  );
  const price = node("div", "", "fleet-price");
  if (deal) {
    el.append(
      node(
        "b",
        "−" + Math.round(100 * (1 - rent / retail)) + "%",
        "fleet-badge",
      ),
    );
    price.append(node("del", euro(retail)));
    if (deal.bookBy)
      body.append(
        node("small", "Бронь до " + deal.bookBy.split("-").reverse().join(".")),
      );
  }
  price.append(node("strong", (q.variants ? "от " : "") + euro(rent)));
  if (operatorName(b)) body.append(node("small", q.variants
    ? "Предложения операторов · " + q.variants.length
    : operatorName(b)));
  const link = node("a", q.variants ? "Сравнить условия →" : "Посмотреть →");
  link.setAttribute("aria-label", (q.variants ? "Сравнить условия аренды " : "Посмотреть ") + name(b));
  body.append(price);
  const params = new URLSearchParams({
    ...Object.fromEntries(Object.entries(f).filter(([, v]) => v)),
    boat: b.id,
    departure: b.base,
    s: q.start,
    e: q.end,
    g: f.guests || 2,
    sv: q.format,
  });
  link.href =
    (b.id === zeusId
      ? "/ru/yacht-charter/greece/bali-41-zeus/"
      : "/ru/yachts/" + b.id + "/") +
    "?" +
    params;
  body.append(link);
  return el;
}
export async function mountFleet(root) {
  const get = (s) => root.querySelector(s),
    form = get("form"),
    field = (k) => form.elements.namedItem(k);
  const result = get("[data-result]"),
    list = get("[data-regular]"),
    pager = get("[data-pages]"),
    detail = get("[data-detail]");
  const full = root.dataset.search === "yes",
    params = new URLSearchParams(full ? location.search : "");
  try {
    if (!params.has("s") && !params.has("start")) {
      const saved = savedDates();
      if (saved.day) {
        params.set("s", saved.day);
        if (!params.has("weeks")) params.set("weeks", String(saved.weeks));
      }
    }
    const requested = params.getAll("s").sort()[0] || params.get("start");
    if (params.getAll("s").length > 1) {
      params.set("s", requested);
      history.replaceState(null, "", "?" + params);
    }
    const region =
      !full &&
      (root.dataset.area ||
        regions[root.dataset.base] ||
        (root.dataset.city === "Athens" && regions["13"]));
    let timeout;
    const { boats, deals } = await Promise.race([
      region ? regionalInventory(region) : inventory(),
      new Promise((_, reject) => {
        timeout = setTimeout(() => reject(Error("Calendar timeout")), 15000);
      }),
    ]).finally(() => clearTimeout(timeout));
    const boat = boats.find(
      (b) =>
        b.id === params.get("boat") &&
        b.id !== zeusId &&
        (!params.has("departure") || params.get("departure") === b.base),
    );
    if (full && params.has("boat") && !boat) {
      result.textContent =
        "Эта база больше не указана для яхты. Вернитесь к поиску.";
      const link = node("a", "Выбрать другую яхту →");
      link.href = "/ru/yacht-search/";
      result.append(link);
      form.hidden = true;
      return;
    }
    const earliest = days.find(
      (d) => Date.parse(d) - Date.parse(today()) >= 604800000,
    );
    if (!earliest) {
      result.textContent = "Сезон завершён.";
      form.hidden = true;
      return;
    }
    for (const option of field("start").options)
      option.disabled = option.value < earliest;
    const defaultDay =
      days.find((d) => d >= earliest && d >= "2027-04-10") || earliest;
    if (get("datalist"))
      get("datalist").replaceChildren(
        ...destinations(boats).map((x) => new Option(x, x)),
      );
    function bases() {
      if (!field("base")) return;
      const previous = field("base").value;
      const all = new Map(
        boats
          .filter((b) =>
            matchesLocation(
              b,
              field("where")?.value || root.dataset.area || root.dataset.city,
            ),
          )
          .map((b) => [b.base, b.marina]),
      );
      field("base").replaceChildren(
        new Option("Все марины", ""),
        ...[...all]
          .sort((a, b) => a[1].localeCompare(b[1]))
          .map(([k, v]) => new Option(v, k)),
      );
      if (all.has(previous)) field("base").value = previous;
    }
    function set(k, v) {
      const input = field(k);
      if (!input || !v) return;
      if (input.type === "checkbox") input.checked = v === "on";
      else if (
        !input.options ||
        Array.from(input.options).some((o) => o.value === v && !o.disabled)
      )
        input.value = v;
    }
    field("start").value = defaultDay;
    const old = params.get("loc");
    set(
      "where",
      params.get("where") ||
        params.get("city") ||
        countries[params.get("country")] ||
        {
          "country:greece": "Греция",
          "country:croatia": "Хорватия",
          "country:italy": "Италия",
          "locality:athens": "Афины",
          "region:saronic-gulf": "Саронический залив",
        }[old],
    );
    bases();
    for (const k of [
      "base",
      "weeks",
      "q",
      "type",
      "guests",
      "cabins",
      "max",
      "format",
      "deal",
      "sort",
    ])
      set(k, params.get(k));
    if (old === "marina:alimos-marina") set("base", "13");
    set("start", requested);
    set("format", params.get("sv"));
    set("guests", params.get("g"));
    set(
      "type",
      {
        catamaran: "Catamaran",
        "sailing-yacht": "Sailing boat",
        "sailing-boat": "Sailing boat",
      }[params.get("t")],
    );
    if (params.get("e"))
      set(
        "weeks",
        String(
          (Date.parse(params.get("e")) - Date.parse(field("start").value)) /
            604800000,
        ),
      );
    const invalidDates =
      (requested && requested !== field("start").value) ||
      (params.has("weeks") && params.get("weeks") !== field("weeks").value) ||
      (params.has("e") &&
        params.get("e") !==
          plusWeeks(field("start").value, Number(field("weeks").value)));
    if (invalidDates && boat) {
      form.hidden = true;
      result.textContent = "На эти даты нет проверенного предложения. ";
      const link = node("a", "Выбрать неделю в календаре →");
      link.href = "/ru/yachts/" + boat.id + "/#availability";
      result.append(link);
      return;
    }
    let page = Number(params.get("page")),
      selected = boat,
      booking;
    const filters = () => ({
      where: root.dataset.area || "",
      city: root.dataset.city,
      base: root.dataset.base,
      ...Object.fromEntries(new FormData(form)),
    });
    const panel = get("[data-filter-panel]");
    const size = get("[data-page-size]");
    const sizeKey = "navi-fleet-page-size";
    if (size) {
      let preferred = params.get("limit");
      try { preferred ||= localStorage.getItem(sizeKey); } catch {}
      size.value = ["50","100","200"].includes(preferred) ? preferred : "50";
    }
    if (boat) {
      detail.id = "choice";
      root.classList.add("is-detail");
      const backParams = filters();
      if (!params.get("format")) backParams.format = "";
      if (!params.get("guests")) backParams.guests = "";
      for (const key of ["format", "guests"]) {
        const input = field(key);
        get(".fleet-main").append(input.closest("label"));
      }
      const crew = field("format");
      crew.closest("label").firstChild.textContent = "Кто управляет яхтой?";
      crew.replaceChildren(new Option("В команде есть шкипер", "bareboat"));
      if (boat.skipper) crew.add(new Option("Нужен шкипер", "skippered"));
      if (boat.skipper && (params.get("sv") || params.get("format")) === "skippered") crew.value = "skippered";
      field("guests").value ||= "2";
      if (!field("format").value) field("format").value = "bareboat";
      const { info } = (await json("fleet/profiles/" + boat.id.slice(0, 2)))[
        boat.id
      ];
      booking = prepare(root, boat, info, deals, filters);
      get("[data-back]").onclick = () => {
        location.href = "/ru/yacht-search/?" + new URLSearchParams(backParams);
      };
    }
    const note = get("[data-note]");
    function render() {
      const f = filters();
      if (selected) {
        history.replaceState(
          null,
          "",
          "?" +
            new URLSearchParams({
              ...f,
              boat: selected.id,
              departure: selected.base,
            }) +
            "#choice",
        );
        detail.hidden = false;
        booking();
        return;
      }
      const count = [
        "type",
        "format",
        "guests",
        "cabins",
        "max",
        "q",
        "deal",
        "base",
      ].filter((k) => field(k) && f[k]).length;
      panel.querySelector("summary").textContent = count
        ? "Фильтры · " + count
        : "Фильтры";
      const rows = find(boats, deals, f);
      const batch = fleetPage(rows, page, full, Number(size?.value));
      const { deals: specials, regular: normal } = batch;
      const query = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
      if (full) {
        page = batch.page;
        if (size.value !== "50") query.set("limit", size.value);
        if (page > 1) query.set("page", String(page));
        history.replaceState(null, "", "?" + query);
        pager.hidden = !rows.length;
        for (const control of pager.querySelectorAll("button,[data-page]")) control.hidden = batch.pages <= 1;
        get("[data-page]").textContent = page + " из " + batch.pages;
        get("[data-prev-page]").disabled = page === 1;
        get("[data-next-page]").disabled = page === batch.pages;
      } else {
        const all = get("[data-all]");
        all.href = "/ru/yacht-search/?" + query;
        all.textContent = rows.length ? "Все яхты на эти даты (" + rows.length + ") →" : "Изменить условия в поиске →";
      }
      const promo = get("[data-specials]");
      promo.hidden = !specials.length;
      if (specials.length) {
        promo.querySelector("h3").textContent =
          "Скидки · " + period(specials[0]);
        promo
          .querySelector(".fleet-list")
          .replaceChildren(...specials.map((q) => card(q, f)));
      }
      result.hidden = rows.length > 0 && !normal.length;
      result.textContent = normal.length
        ? (specials.length ? "Другие яхты" : "Яхты") +
          " · " +
          period(normal[0]) +
          " (" +
          batch.regularTotal +
          ")"
        : f.format === "crewed"
          ? "На эти даты нет подтверждённых предложений с экипажем. Для аренды со шкипером выберите Bareboat и укажите шкипера при оформлении."
          : "Подходящих яхт нет. Измените дату, направление или фильтры.";
      list.replaceChildren(...normal.map((q) => card(q, f)));
      note.textContent = rows.length
        ? "Аренда за выбранный срок без доплат и услуг шкипера. Цену и доступность уточним перед бронированием. Данные от " +
          rows
            .map((q) => q.b.checked)
            .sort()[0]
            .split("-")
            .reverse()
            .join(".") +
          "."
        : "";
    }
    if (pager) {
      function turn(delta) {
        page += delta;
        render();
        const top = get("[data-specials]").hidden ? result : get("[data-specials] h3");
        top.tabIndex = -1;
        top.focus({ preventScroll: true });
        top.scrollIntoView({ block: "start" });
      }
      size.onchange = () => {
        try { localStorage.setItem(sizeKey, size.value); } catch {}
        page = 1;
        turn(0);
      };
      get("[data-prev-page]").onclick = () => turn(-1);
      get("[data-next-page]").onclick = () => turn(1);
    }
    form.oninput = (e) => {
      if (e.target === field("start") || e.target === field("weeks"))
        rememberDates(field("start").value, field("weeks").value);
      if (e.target === field("where")) bases();
      page = 1;
      render();
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      render();
      panel.open = false;
      (get("[data-specials]").hidden
        ? result
        : get("[data-specials]")
      ).scrollIntoView({ block: "start" });
    };
    form.onreset = (e) => {
      e.preventDefault();
      page = 1;
      for (const el of panel.querySelectorAll("input,select")) {
        if (el.type === "checkbox") el.checked = false;
        else el.value = "";
      }
      render();
    };
    if (invalidDates) {
      result.textContent =
        "Эти даты недоступны. Выберите другую неделю и нажмите «Найти яхту».";
      return;
    }
    render();
    if (boat) root.scrollIntoView({ block: "start" });
  } catch (error) {
    result.textContent = "Не удалось загрузить данные яхт. Обновите страницу.";
    console.error(error);
  }
}

function prepare(root, b, info, deals, filters) {
  const get = (s) => root.querySelector(s),
    infoBox = get("[data-info]"),
    options = get("[data-options]"),
    cta = get("[data-open-service-form]");
  function panel(parent, title) {
    const e = node("details");
    e.append(node("summary", title));
    parent.append(e);
    return e;
  }
  function check(parent, title) {
    const label = node("label", "", "fleet-check"),
      box = node("input");
    box.type = "checkbox";
    label.append(box, node("span", title));
    parent.append(label);
    return box;
  }
  const guide = get("[data-guide]");
  const port = JSON.parse(guide.dataset.ports)[b.base];
  if (port) {
    const link = (name, url) => {
      const a = node("a", name);
      a.href = url;
      return a;
    };
    guide.append(
      node("h3", "База отправления"),
      link(port.name + " →", port.href),
      node("p", port.lead),
    );
    if (port.stops.length) {
      guide.append(
        node("h3", "Куда сходить на яхте"),
        node(
          "small",
          "До 80 морских миль по прямой. Путь по воде может быть длиннее.",
        ),
      );
      const ul = node("ul");
      for (const stop of port.stops) {
        const li = node("li");
        li.append(
          link(stop.name, stop.href),
          node("span", Math.round(stop.nm) + " мор. м."),
        );
        ul.append(li);
      }
      guide.append(ul);
    }
    if (port.route)
      guide.append(
        node("h3", "Маршрут на неделю"),
        link(port.route.name + " →", port.route.href),
      );
  } else guide.hidden = true;
  const gallery = node("div", "", "fleet-gallery");
  gallery.append(...info.photos.map((src) => photo(src, name(b))));
  infoBox.append(
    node("h2", name(b)),
    node(
      "p",
      b.marina + " · " + b.year + " · кают " + b.cabins + " · мест " + b.berths,
    ),
    gallery,
  );
  const kit = panel(infoBox, "Оснащение и условия");
  for (const [k, v] of [
    ...Object.entries(info.sections),
    ...(b.temporary ? [] : info.faq),
  ])
    kit.append(node("b", k), node("p", Array.isArray(v) ? v.join(", ") : v));
  const calendar = node("div", "", "fleet-calendar");
  panel(infoBox, "Календарь на 2027 год").append(calendar);
  const mandatory = info.extras
    .filter((x) => x[0])
    .map((x) => x[1] + " · " + x[2]);
  const pack = panel(options, "Обязательные доплаты · " + mandatory.length);
  pack.append(...mandatory.map((x) => node("p", x)));
  if (!mandatory.length)
    pack.append(node("p", "Состав и стоимость уточним у оператора."));
  const required = info.extras.filter((x) => x[0]);
  const skipperRates = info.extras.filter(
    (x) => !x[0] && /^skipper\b/i.test(x[1]),
  );
  const optional = info.extras.filter(
    (x) => !x[0] && !skipperRates.includes(x),
  );
  const helmInfo = node("p");
  options.append(helmInfo);
  const extra = panel(options, "Дополнительные услуги · " + optional.length);
  extra.hidden = !optional.length;
  const boxes = optional.map(([, label, price]) =>
    check(extra, label + " · " + price),
  );
  const security = node("p");
  options.append(security);
  const hold = check(
    options,
    "Опция на 48 часов за 20 € с зачётом в стоимость бронирования",
  );
  let valid = false;
  const w = setupBooking(root, update, () => (valid ? "priced" : "closed"));
  const { form, el, context, mode, adults, kids, level, file } = w;
  w.modal.addEventListener("close", () => {
    update();
    if (!form.contains(w.grid))
      cta.textContent = w.local ? "Предпросмотр завершён" : "Заявка отправлена";
  });
  options.onchange = ({ target }) => {
    const arrival = (i) => /^(early|late) check[- ]?in/i.test(optional[i][1]);
    const selected = boxes.indexOf(target);
    if (selected >= 0 && target.checked && arrival(selected)) {
      boxes.forEach((box, i) => {
        if (i !== selected && arrival(i)) box.checked = false;
      });
    }
    update();
  };
  function update() {
    if (!form.contains(w.grid)) {
      cta.disabled = true;
      return;
    }
    const f = filters(),
      now = today(),
      weeks = +f.weeks,
      hired = f.format === "skippered";
    if (mode.value !== f.format) {
      mode.value = f.format;
      file.value = "";
      file.onchange();
      level.value = "";
    }
    if (!w.modal.open && +adults.value + +kids.value !== +f.guests) {
      adults.value = f.guests;
      kids.value = "0";
    }
    if (w.modal.open)
      root.querySelector("[name=guests]").value = String(
        +adults.value + +kids.value,
      );
    const q = quote(b, f.start, weeks, deals, f.format, now);
    const limit = b.berths - Number(hired);
    adults.setCustomValidity(
      +adults.value + +kids.value > limit ? "Максимум гостей — " + limit : "",
    );
    const chosen = optional.filter((_, i) => boxes[i].checked);
    const people = +adults.value + +kids.value;
    const mandatorySum = feesFor(required, weeks, people);
    const services = feesFor(chosen, weeks, people);
    const skipper = hired && skipperRates.length === 1 ? skipperRates[0] : null;
    const crew = feesFor(skipper ? [skipper] : [], weeks, people);
    const deposit =
      skipper && /refundable security deposit will not apply/i.test(skipper[1])
        ? "Не требуется при найме шкипера"
        : info.deposit;
    security.textContent = "Депозит · " + deposit;
    helmInfo.textContent = hired
      ? skipper
        ? skipper[1] + " · " + skipper[2]
        : "Стоимость шкипера уточним у оператора."
      : "";
    helmInfo.hidden = !hired;
    pack.querySelector("summary").textContent =
      "Обязательные доплаты · " +
      (mandatorySum.unknown || !required.length
        ? "уточняются"
        : euro(mandatorySum.amount));
    extra.querySelector("summary").textContent =
      "Дополнительные услуги · " +
      (chosen.length
        ? euro(services.amount) + (services.unknown ? " + по запросу" : "")
        : "Выбрать");
    const picks = boxes
      .filter((x) => x.checked)
      .map((x) => x.parentNode.textContent)
      .join(", ");
    valid =
      !!q &&
      (w.modal.open ||
        (Number.isInteger(+f.guests) &&
          +f.guests >= 1 &&
          +f.guests <= limit)) &&
      picks.length <= 500;
    cta.disabled = !valid;
    w.next.disabled = !valid || w.saving;
    calendar.replaceChildren(
      ...days.map((d, i) => {
        const rate = quote(b, d, weeks, deals, f.format, now);
        const button = node(
          "button",
          short(d) +
            " · " +
            (rate
              ? euro(rate.rent)
              : b.rates[i] === "booked"
                ? "Занято"
                : "Недоступно"),
        );
        button.disabled = !rate;
        button.setAttribute("aria-pressed", String(f.start === d));
        button.onclick = () => {
          root.querySelector("[name=start]").value = d;
          root
            .querySelector("[name=start]")
            .dispatchEvent(new Event("input", { bubbles: true }));
          get("[data-summary]").scrollIntoView({ block: "center" });
        };
        return button;
      }),
    );
    get("[data-result]").textContent =
      "Календарь проверен " + b.checked.split("-").reverse().join(".");
    if (!valid) {
      get("[data-summary]").textContent = !q
        ? "На этот срок нет предложения. Измените даты."
        : picks.length > 500
          ? "Сократите список услуг и укажите остальные в пожеланиях."
          : "Укажите от 1 до " + limit + " гостей.";
      return;
    }
    const plan = paymentPlan({
      today: now,
      start: q.start,
      rent: q.rent,
      hold: hold.checked,
    });
    const partial =
      mandatorySum.unknown ||
      !required.length ||
      services.unknown ||
      crew.unknown ||
      (hired && !skipper);
    const total =
      Math.round(
        (q.rent + mandatorySum.amount + services.amount + crew.amount) * 100,
      ) / 100;
    const summary =
      period(q) +
      " · аренда " +
      euro(q.rent) +
      (q.deal ? " вместо " + euro(q.retail) : "") +
      (hired ? " · наёмный шкипер" : " · шкипер в вашей команде") +
      (partial ? " · без неуточнённых доплат от " : " · с доплатами ≈ ") +
      euro(total);
    const due = hold.checked
      ? "После подтверждения опции — 20 € в счёт бронирования."
      : plan.first
        ? "После подтверждения вся аренда — " + euro(plan.first) + "."
        : "Размер аванса определит оператор в счёте.";
    get("[data-summary]").textContent = summary + ". " + due;
    form.dataset.service = cta.dataset.service = hold.checked
      ? "yacht-charter-hold"
      : "yacht-charter";
    cta.textContent = hold.checked
      ? "Запросить опцию →"
      : "Перейти к бронированию →";
    el("booking_action").value = hold.checked ? "hold_48h" : "booking";
    w.start.value = q.start;
    w.end.value = q.end;
    el("requested_base").value = b.marina;
    el("skipper_qualification").value = hired ? "" : level.value;
    for (const [key, value] of Object.entries({
      yacht_id: b.id,
      yacht_name: name(b),
      base: b.base,
      final_price: q.rent,
      currency: "EUR",
      hold_fee: hold.checked ? 20 : "",
      selected_extras: picks,
      mandatory_extras: mandatorySum.unknown ? "" : mandatorySum.amount,
      estimated_extras: services.amount + crew.amount,
      estimated_total: partial ? "" : total,
      refundable_deposit: deposit,
      booking_advance: plan.advance ?? "",
    }))
      context[key].value = value;
    w.overview.textContent = [
      +adults.value + +kids.value + " чел.",
      hired ? "Наёмный шкипер" : level.value,
      "Обязательные доплаты · " +
        (mandatorySum.unknown || !required.length
          ? "уточним"
          : euro(mandatorySum.amount)),
      skipper ? "Шкипер · " + euro(crew.amount) : "",
      picks,
      el("message").value,
    ]
      .filter(Boolean)
      .join(" · ");
    w.review.querySelector(".plan").textContent = due;
    w.deposit.textContent = "Депозит · " + deposit;
    form.querySelector("[data-modal-intro]").textContent = summary;
    form.querySelector("[data-submit-label]").textContent = w.local
      ? "Завершить предпросмотр"
      : hold.checked
        ? "Запросить опцию"
        : "Отправить заявку";
  }
  w.showStep(1, false);
  return update;
}
