import { crewRate } from "./crew-rate.mjs";
import { regionalInventory } from "./regional-inventory.mjs";
import { find, zeusId, euro, short } from "./fleet.mjs";
import { plusWeeks } from "./zeus-quote.mjs";
const where = "Афины и Саронический залив";
const load = () => regionalInventory(where);
const element = (tag, text = "") => {
  const e = document.createElement(tag);
  e.textContent = text;
  return e;
};
const search = (f) =>
  "/ru/yacht-search/?" + new URLSearchParams({ where, ...f });
const yacht = (q, f) => {
  const params = new URLSearchParams({
    ...f,
    where,
    s: q.start,
    e: q.end,
    boat: q.b.id,
    departure: q.b.base,
    sv: q.format,
    g: f.guests || 2,
  });
  return (
    (q.b.id === zeusId
      ? "/ru/yacht-charter/greece/bali-41-zeus/"
      : "/ru/yachts/" + q.b.id + "/") +
    "?" +
    params
  );
};
export function shortlist(boats, deals, filters, limit = 6) {
  const results = find(boats, deals, { ...filters, where }).filter(
    (q) => q.b.id !== zeusId || Number(filters.guests || 2) <= 8,
  );
  const unique = new Map();
  for (const q of results) if (!unique.has(q.b.id)) unique.set(q.b.id, q);
  const picks = [...unique.values()];
  // Prefer a local departure, then the same sailing area. Diversify the first six.
  const rank = (q) => (q.b.base === "13" ? 0 : 1);
  picks.sort(
    (a, b) =>
      rank(a) - rank(b) ||
      Number(!!b.deal) - Number(!!a.deal) ||
      Number(b.b.id === zeusId) - Number(a.b.id === zeusId),
  );
  const chosen = [],
    models = new Set();
  for (const q of picks)
    if (!models.has(q.b.model)) {
      chosen.push(q);
      models.add(q.b.model);
    }
  return {
    count: picks.length,
    rows: [...new Set([...chosen, ...picks])].slice(0, limit),
  };
}
// These are price comparisons within the filtered results, not vessel ratings.
export function priceTiers(offers) {
  const prices = new Map();
  for (const item of offers) {
    if (Number.isFinite(item.rent) && item.rent > 0 && !prices.has(item.rent))
      prices.set(item.rent, item);
  }
  const sorted = [...prices.values()].sort((a, b) => a.rent - b.rent);
  if (!sorted.length) return [];
  const result = [{ item: sorted[0], label: "Эконом" }];
  if (sorted.length > 1) {
    const first = sorted[0].rent;
    const higher = sorted.slice(1).filter((q) => q.rent >= first * 1.25);
    const middle = sorted[Math.floor(sorted.length / 2)];
    result.push({
      item: higher.find((q) => q.rent >= middle.rent) ?? sorted.at(-1),
      label: "Бизнес",
    });
  }
  return result;
}
export function premiumFor(crew, guests) {
  return crew
    .filter((y) => y.guests >= guests && y.rent > 0)
    .sort((a, b) => a.guests - b.guests || a.rent - b.rent)[0];
}
function syncExclusive(selected) {
  let shown = 0;
  for (const link of document.querySelectorAll("[data-exclusive]")) {
    link.hidden = link.dataset.exclusive === selected || shown >= 3;
    if (!link.hidden) shown++;
  }
}
function frame(img) {
  // Gilda has a tall mast and the hull is at the bottom of the frame.
  if (img.src.includes("/3294668220000104607/"))
    img.style.objectPosition = "50% 100%";
  else
    img.onload = () => {
      if (img.naturalHeight > img.naturalWidth)
        img.style.objectPosition = "50% 74%";
    };
}
function tile(q, f) {
  const b = q.b,
    link = element("a"),
    img = element("img"),
    body = element("div");
  link.href = yacht(q, f);
  Object.assign(img, {
    src: b.cover,
    alt: b.model + " " + b.name,
    width: 600,
    height: 400,
    loading: "lazy",
    decoding: "async",
  });
  frame(img);
  link.append(img, body);
  if (q.deal)
    link.append(
      element("em", "−" + Math.round(100 * (1 - q.rent / q.retail)) + "%"),
    );
  const title = element("h3", b.model + " · " + b.name);
  const price = element("div");
  price.className = "rate";
  const cost = element("strong", euro(q.rent));
  if (q.deal) cost.prepend(element("del", euro(q.retail) + " "));
  price.append(cost, element("span", "Смотреть →"));
  body.append(
    element(
      "small",
      b.base === "13" ? "Афины · Алимос" : b.marina.split(",")[0],
    ),
    title,
    element(
      "p",
      (b.type === "Catamaran"
        ? "Катамаран"
        : b.type === "Sailing boat"
          ? "Парусная яхта"
          : "Моторная яхта") +
        " · " +
        b.cabins +
        " кают" +
        (b.cabins === 1 ? "а" : b.cabins < 5 ? "ы" : "") +
        " · " +
        (b.id === zeusId ? 8 : b.berths) +
        " мест",
    ),
    price,
  );
  return link;
}
export async function setupRail(root) {
  const track = root.querySelector(".vtrack"),
    week = root.querySelector("[data-week]"),
    note = root.querySelector("[data-count]"),
    all = root.querySelector("[data-allregion]");
  const [prev, next] = root.querySelectorAll("[data-dir]");
  function sync() {
    prev.disabled = track.scrollLeft < 2;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 3;
  }
  for (const btn of [prev, next])
    btn.onclick = () =>
      track.scrollBy({
        left:
          Number(btn.dataset.dir) *
          (track.children[1]?.offsetLeft - track.children[0]?.offsetLeft ||
            track.clientWidth),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  track.onscroll = sync;
  new ResizeObserver(sync).observe(track);
  try {
    const { boats, deals } = await load();
    function render() {
      const f = { start: week.value, weeks: 1, format: "bareboat" };
      const { count, rows } = shortlist(boats, deals, f);
      track.replaceChildren(...rows.map((q) => tile(q, f)));
      track.scrollLeft = 0;
      sync();
      note.textContent = count
        ? "Показано " +
          rows.length +
          " из " +
          count +
          " · Афины и Саронический залив"
        : "На эту неделю предложений нет. Выберите другую субботу.";
      const checks = rows
        .flatMap((q) => [q.b.checked, q.deal?.checked])
        .filter(Boolean)
        .sort();
      const asof = root.querySelector("[data-asof]");
      if (asof)
        asof.textContent = checks.length
          ? "Проверено " +
            [...new Set([checks[0], checks.at(-1)])]
              .map((day) =>
                new Date(day + "T12:00Z").toLocaleDateString("ru-RU", {
                  timeZone: "UTC",
                }),
              )
              .join(" – ") +
            "."
          : "";
      all.href = search(f);
      const picker = document.querySelector("[data-plan] select[name=start]");
      if (picker) picker.value = week.value;
    }
    week.onchange = render;
    render();
  } catch {
    note.textContent =
      "Не удалось загрузить календарь. Откройте поиск по региону.";
  }
}
const localPreview = ["localhost", "127.0.0.1", "[::1]"].includes(globalThis.location?.hostname);
async function requestTrip(email, firstName, message, start, weeks, guests, consent) {
  const response = await fetch("https://forms.navi.training/api/public/leads", {
    method: "POST", headers: {"Content-Type":"application/json"}, signal: AbortSignal.timeout(20000),
    body: JSON.stringify({submissionId:crypto.randomUUID(), kind:"contact", service:"yacht-charter",
      locale:"ru", email, firstName, consent, message, sourceUrl:location.origin+location.pathname,
      context:{requested_start:start, requested_end:plusWeeks(start, Number(weeks)), adults:String(guests), requested_location:where}})
  });
  if (!response.ok || !(await response.json()).ok) throw Error();
}
export function setupTrip(root) {
  const form = root.querySelector("form"),
    fields = [...form.querySelectorAll("fieldset")],
    get = (s) => root.querySelector(s),
    ship = root.dataset.ship;
  const prev = get("[data-prev]"),
    next = get("[data-next]"),
    confirm = get("[data-confirm]"),
    out = get(".matches");
  const val = (k) => form.elements.namedItem(k)?.value || "";
  const crew = JSON.parse(root.dataset.crews);
  const banner = get(".vproposal");
  let timer,
    ready = false;
  let step = 0;
  function show(i) {
    clearTimeout(timer);
    ready = false;
    root.classList.toggle("show-results", i === 2 && !ship);
    if (banner) {
      banner.hidden = true;
      if (i === 2)
        timer = setTimeout(() => {
          ready = true;
          banner.hidden = false;
        }, 5000);
    }
    if (!ship && i !== 2) syncExclusive();
    step = i;
    fields.forEach((f, j) => {
      f.hidden = i !== j;
      f.disabled = i !== j;
    });
    prev.hidden = !i;
    next.hidden = i === 2;
    next.textContent =
      i === 0 ? "Далее →" : ship ? "Проверить запрос →" : "Показать яхты →";
    get("progress").value = i + 1;
    get("[data-progress]").textContent = "Шаг " + (i + 1) + " из 3";
    if (confirm) confirm.textContent = "";
    if (ship) get("details").open = false;
  }
  prev.onclick = () => show(step - 1);
  if (ship)
    get("[data-preview]").onclick = async function () {
      const mail = get("[name=mail]"), consent = get("[name=shipConsent]");
      mail.required = consent.required = true;
      if (!mail.reportValidity() || !consent.reportValidity()) return;
      if (localPreview) { confirm.textContent = "Заявка подготовлена для " + mail.value + "."; return; }
      this.disabled = true;
      try {
        await requestTrip(mail.value, "", out.innerText, val("start"), val("weeks"), val("guests"), consent.checked);
        confirm.textContent = "Заявка принята. Уточним условия и ответим по почте.";
        this.hidden = true;
      } catch {
        confirm.textContent = "Повторите отправку или напишите на alex@navi.training.";
      } finally { this.disabled = false; }
    };
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (step === 0) {
      show(1);
      return;
    }
    if (step === 2) {
      if (!ship && !get("[data-order]").hidden) get("[data-proceed]").click();
      return;
    }
    const start = val("start"),
      weeks = +val("weeks"),
      guests = +val("guests"),
      format = ship ? "crewed" : "bareboat",
      end = plusWeeks(start, weeks);
    const f = { start, weeks, guests, format, type: val("type") };
    const title = element(
      "b",
      (ship ? ship + " · " : "") +
        short(start) +
        " — " +
        short(end) +
        " 2027 · гостей " +
        guests,
    );
    const plan = val("plan");
    out.replaceChildren(
      title,
      element(
        "p",
        plan +
          " · " +
          {
            "Купание и бухты": "Эгина и бухты Ангистри",
            "Города и таверны": "Порос и набережная Эгины",
            "Активный отдых": "Купание и SUP у Ангистри",
            "Семейный отдых": "Короткие переходы между Эгиной и Поросом",
          }[plan],
      ),
    );
    const grid = element("div");
    grid.className = "vtrack vchoices";
    if (ship) {
      out.append(element("p", "Алимос, Афины · с экипажем"));
      if (val("notes")) out.append(element("p", val("notes")));
    } else {
      out.append(grid);
      let catalogue;
      try {
        catalogue = await load();
      } catch {
        catalogue = { boats: [], deals: [] };
        out.append(element("p", "Календарь временно недоступен."));
      }
      const choices = proposals(catalogue.boats, catalogue.deals, crew, f);
      const order = get("[data-order]"),
        contact = get("[data-contact]"),
        status = get("[data-send-status]"),
        proceed = get("[data-proceed]");
      const summary = get("[data-order-summary]"),
        list = get("[data-comparison]");
      let selected,
        stage = 0,
        pending = 0;
      const back = get("[data-return]");
      const inputs = [...contact.querySelectorAll("input")];
      function change(i) {
        pending++;
        stage = i;
        prev.hidden = !!i;
        banner.hidden = !!i || !ready;
        order.hidden = !i;
        contact.hidden = contact.inert = i !== 2;
        inputs.forEach((input) => (input.disabled = i !== 2));
        const oldLink = status.querySelector("a");
        if (oldLink) URL.revokeObjectURL(oldLink.href);
        status.textContent = "";
        get("[data-order-stage]").textContent = "Шаг " + i + " из 2";
        get("[data-order-title]").textContent =
          i === 1 ? "Проверьте подборку" : "Куда прислать предложение?";
        proceed.textContent = i === 1 ? "Далее · Контакты →" : localPreview ? "Получить PDF →" : "Отправить заявку →";
        proceed.hidden = selected?.picks.length !== 3;
        if (i === 1 && proceed.hidden)
          status.textContent =
            "Для трёх сопоставимых яхт на эти даты недостаточно вариантов. Измените неделю, тип яхты или класс.";
        if (i) order.scrollIntoView({ block: "center" });
      }
      function choose(choice) {
        selected = choice;
        change(0);
        for (const child of grid.children) {
          const current = child.dataset.tier === choice.label;
          child.classList.toggle("picked", current);
          const btn = child.querySelector("button");
          btn.setAttribute("aria-pressed", String(current));
          btn.textContent = current ? "✓ Выбрано" : "Выбрать";
        }
        summary.textContent =
          where +
          " · " +
          title.textContent +
          " · " +
          plan +
          " · " +
          choice.label;
        list.replaceChildren(
          ...choice.picks.map((q) =>
            element(
              "li",
              q.b
                ? q.b.model + " · " + q.b.name + " — " + euro(q.rent)
                : q.name + " · с экипажем, " + crewRate(q, start, weeks).label,
            ),
          ),
        );
        banner.querySelector("p").textContent =
          choice.label +
          " · " +
          (choice.picks.length === 3
            ? "Проверим даты и цены для трёх яхт."
            : "Для сравнения нужно три подходящие яхты.");
      }
      for (const choice of choices) {
        const q = choice.picks[0],
          exclusive = choice.label === "Эксклюзив";
        const a = exclusive ? element("a") : tile(q, f);
        if (exclusive) {
          const y = q || crew.at(0),
            img = element("img"),
            desc = element("div");
          img.src = y.cover;
          img.alt = y.name;
          a.href = y.href;
          desc.append(
            element("small", "Афины · с экипажем"),
            element(
              "h3",
              q ? y.name + " · " + y.length + " м" : "Индивидуальный подбор",
            ),
            element(
              "p",
              q
                ? "До " + y.guests + " гостей · " + y.cabins + " каюты"
                : "Для большой компании",
            ),
          );
          a.append(img, desc);
          if (!q) a.removeAttribute("href");
          else {
            const price = element("div");
            price.className = "rate";
            price.append(
              element("strong", crewRate(y, start, weeks).label),
              element("span", "Смотреть ↗"),
            );
            desc.append(price);
          }
          syncExclusive(y.href);
        } else a.querySelector(".rate span").textContent = "Смотреть ↗";
        a.target = "_blank";
        a.rel = "noopener";
        const badge = element("span", choice.label);
        badge.className = "vtier";
        a.prepend(badge);
        const box = element("div"),
          btn = element("button");
        box.dataset.tier = choice.label;
        btn.type = "button";
        btn.onclick = () => choose(choice);
        box.append(a, btn);
        grid.append(box);
      }
      const all = element("a", "Все яхты региона ↗");
      all.className = "vlink";
      all.href = search(f);
      all.target = "_blank";
      all.rel = "noopener";
      out.append(
        element(
          "small",
          "Аренда без доплат. Для яхт с экипажем указан сезонный ориентир. Даты и ставку подтвердит оператор.",
        ),
        all,
      );
      choose(choices.find((x) => x.label === "Бизнес") || choices[0]);
      banner.querySelector("button").onclick = () => change(1);
      back.onclick = () => change(stage - 1);
      proceed.onclick = async () => {
        if (stage === 1) return change(2);
        if (stage !== 2 || !form.reportValidity()) return;
        const chosen = selected;
        const revision = ++pending;
        proceed.disabled = true;
        status.textContent = "Отправляем заявку…";
        try {
          if (!localPreview) {
            await requestTrip(val("email"), val("client"), [summary.textContent,...Array.from(list.children, x=>x.textContent)].join("\n"), start, weeks, guests, get("[name=consent]").checked);
            if (pending === revision) {
              status.textContent = "Заявка принята. Проверим условия и ответим по почте.";
              proceed.hidden = true;
            }
            return;
          }
          const response = await fetch("/api/charter-offer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              start,
              weeks,
              guests,
              type: f.type,
              plan,
              tier: chosen.label,
              ids: chosen.picks.map((x) => x.b?.id || x.id),
              name: val("client"),
              email: val("email"),
              consent: get("[name=consent]").checked,
            }),
          });
          if (
            !response.ok ||
            !response.headers.get("content-type")?.includes("application/pdf")
          )
            throw Error();
          const link = element("a", "Скачать PDF ↓");
          link.href = URL.createObjectURL(await response.blob());
          link.download = "Navi.pdf";
          link.className = "vlink";
          if (pending !== revision || selected !== chosen || stage !== 2) {
            URL.revokeObjectURL(link.href);
            return;
          }
          status.replaceChildren(
            response.headers.get("X-Delivery") === "sent"
              ? "Письмо отправлено. "
              : "PDF готов. ",
            link,
          );
          proceed.hidden = true;
        } catch {
          status.textContent =
            "Не удалось подготовить предложение. Проверьте даты и повторите попытку.";
        } finally {
          proceed.disabled = false;
        }
      };
    }
    show(2);
    if (!ship) root.scrollIntoView({ block: "start", behavior: "instant" });
  };
  if (ship) {
    const params = new URLSearchParams(location.search);
    for (const k of ["start", "weeks", "guests"]) {
      const field = form.elements.namedItem(k),
        old = field.value;
      if (params.has(k)) {
        field.value = params.get(k);
        if (!field.value || !field.validity.valid) field.value = old;
      }
    }
  }
  show(0);
}

// One pricing rule for the selector and the attachment. Never fill gaps from another week.
export function proposals(boats, deals, crew, f) {
  const result = [];
  const { rows } = shortlist(
    boats,
    deals,
    { ...f, format: "bareboat" },
    Infinity,
  );
  const comparable = (item) => {
    const same = rows.filter(
      (q) =>
        q.b.type === item.b.type && Math.abs(q.rent / item.rent - 1) <= 0.3,
    );
    const score = (q) =>
      Math.abs(q.rent / item.rent - 1) +
      Math.abs(q.b.cabins - item.b.cabins) * 0.04 +
      Math.abs(q.b.year - item.b.year) * 0.004;
    const picks = [item];
    for (const q of same.sort((a, b) => score(a) - score(b))) {
      if (
        picks.some(
          (x) =>
            x.b.model === q.b.model ||
            Math.abs(x.rent - q.rent) < item.rent * 0.015,
        )
      )
        continue;
      picks.push(q);
      if (picks.length === 3) break;
    }
    return picks;
  };
  const tiers = priceTiers(rows);
  for (const {item, label} of tiers) {
    let picks = comparable(item);
    // Keep an entry-level trio within the same class and below the business tier.
    if (label === "Эконом" && picks.length < 3 && tiers.length > 1) {
      const candidates = rows.filter(q => q.b.type === item.b.type &&
        q.rent > item.rent && q.rent <= tiers[1].item.rent / 1.25)
        .sort((a,b) => a.rent - b.rent);
      for (const q of candidates) {
        const group = comparable(q);
        if (group.length > picks.length) picks = group;
        if (picks.length === 3) break;
      }
    }
    result.push({label, picks});
  }
  const yachts = crew
    .filter((y) => y.guests >= f.guests)
    .sort((a, b) => a.rates[0] - b.rates[0]);
  result.push({ label: "Эксклюзив", picks: yachts.slice(0, 3) });
  return result;
}
