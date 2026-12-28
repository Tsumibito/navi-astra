import { days, find, json, promotions, today } from "./fleet.mjs";
import { fleetPage } from "./fleet-pages.mjs";
import { rememberDates, savedDates } from "./trip-dates.js";
import { plusWeeks } from "./zeus-quote.mjs";
import { matchesLocation, regionKeys } from "./locations.mjs";
import {
  destinationIndex,
  languageTag,
  marinaLabel,
} from "./search-labels.mjs";
import { searchCopy } from "./search-copy.mjs";

function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

const sizeKey = "navi-fleet-page-size";
export async function mountSearch(root) {
  const locale = root.dataset.internationalSearch;
  const lang = languageTag(locale);
  const t = searchCopy(locale);
  const date = new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const euro = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  });
  const get = (selector) => root.querySelector(selector);
  const form = get("form"),
    field = (k) => form.elements.namedItem(k);
  const result = get("[data-result]"),
    pager = get("[data-pages]"),
    size = get("[data-page-size]");
  const special = get("[data-specials]"),
    regular = get("[data-regular]");
  const params = new URLSearchParams(location.search);
  const start = field("start"),
    weeks = field("weeks"),
    where = field("where"),
    base = field("base");
  const saved = savedDates();
  const requested = params.get("s") || params.get("start");
  const now = today();
  const earliest = days.find(
    (day) => Date.parse(day) - Date.parse(now) >= 604800000,
  );
  if (!earliest) {
    result.textContent = t.unavailable;
    form.hidden = true;
    return;
  }
  for (const opt of start.options) opt.disabled = opt.value < earliest;
  const defaultDay =
    days.find((d) => d >= earliest && d >= "2027-04-10") || earliest;
  const selected = requested || saved.day;
  start.value =
    days.includes(selected) && selected >= earliest ? selected : defaultDay;
  const end = params.get("e");
  const duration =
    params.get("weeks") ||
    (end
      ? String((Date.parse(end) - Date.parse(start.value)) / 604800000)
      : !requested && saved.weeks
        ? String(saved.weeks)
        : "1");
  if (["1", "2", "3", "4"].includes(duration)) weeks.value = duration;
  let invalid =
    (requested && requested !== start.value) ||
    duration !== weeks.value ||
    Boolean(end && end !== plusWeeks(start.value, +weeks.value));
  const loc = params.get("loc") || "";
  const area = Object.keys(regionKeys).find(
    (a) => loc === "region:" + regionKeys[a],
  );
  where.value =
    params.get("where") ||
    params.get("city") ||
    params.get("country") ||
    area ||
    {
      "locality:athens": "Athens",
      "country:greece": "Greece",
      "country:italy": "Italy",
      "country:croatia": "Croatia",
    }[loc] ||
    "";
  const filterValues = {
    type:
      params.get("type") ||
      {
        catamaran: "Catamaran",
        "sailing-yacht": "Sailing boat",
        "sailing-boat": "Sailing boat",
      }[params.get("t")] ||
      params.get("t"),
    guests: params.get("guests") || params.get("g"),
    format: params.get("format") || params.get("sv"),
    cabins: params.get("cabins"),
    max: params.get("max"),
    q: params.get("q"),
    sort: params.get("sort"),
  };
  for (const [k, v] of Object.entries(filterValues)) {
    const input = field(k);
    if (v && (!input.options || [...input.options].some((o) => o.value === v)))
      input.value = v;
  }
  field("deal").checked = ["on", "1", "true"].includes(params.get("deal"));
  let preferred = params.get("limit");
  try {
    preferred ||= localStorage.getItem(sizeKey);
  } catch {}
  if (["50", "100", "200"].includes(preferred)) size.value = preferred;
  let page = Number(params.get("page")) || 1;
  let boats, deals;
  // Only entries in the generated international profile index have full detail URLs.
  let timer;
  try {
    [boats, deals] = await Promise.race([
      Promise.all([json("fleet/fleet"), promotions()]),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error("Calendar timeout")), 20000);
      }),
    ]);
  } catch {
    result.textContent = t.error;
    return;
  } finally {
    clearTimeout(timer);
  }
  let crewedBoats, crewRequest;
  const index = destinationIndex(boats, locale);
  where.value = index.display(where.value);
  get("datalist").replaceChildren(
    ...index.choices.map((label) => new Option(label, label)),
  );
  const marinas = [...new Map(boats.map((b) => [b.base, b])).values()].sort(
    (a, b) => a.marina.localeCompare(b.marina, lang),
  );
  function refreshBases(value) {
    const q = index.resolve(where.value);
    const available = marinas.filter((b) => matchesLocation(b, q));
    base.replaceChildren(
      new Option(t.marinas, ""),
      ...available.map(
        (b) => new Option(marinaLabel(b.marina, locale), b.base),
      ),
    );
    if (available.some((b) => b.base === value)) base.value = value;
  }
  const requestedBase =
    params.get("base") || (loc === "marina:alimos-marina" ? "13" : "");
  refreshBases(requestedBase);
  if (requestedBase && requestedBase !== base.value) invalid = true;
  const panel = get("[data-filter-panel]");
  panel.open = Boolean(
    base.value ||
    field("deal").checked ||
    Object.keys(filterValues).some((k) => k !== "sort" && field(k).value),
  );
  function card(row, filters) {
    const { b, deal, rent, retail } = row;
    const name = b.model + " · " + b.name;
    const article = element("article", "", "fleet-card");
    article.dataset.yachtCard = b.id;
    article.dataset.boatType = b.type;
    const image = element("img");
    Object.assign(image, {
      src: b.cover,
      alt: name,
      width: 600,
      height: 400,
      loading: "lazy",
      decoding: "async",
    });
    const body = element("div", "", "fleet-body");
    body.append(
      element("small", marinaLabel(b.marina, locale)),
      element("h3", name),
      element("span", [t.types[b.type] || b.type, b.year].join(" · ")),
      element(
        "span",
        t.cabins + " " + b.cabins + " · " + t.berths + " " + b.berths,
      ),
    );
    article.append(image, body);
    const price = element("div", "", "fleet-price");
    if (deal) {
      article.append(
        element(
          "b",
          "−" + Math.round(100 * (1 - rent / retail)) + "%",
          "fleet-badge",
        ),
      );
      price.append(element("del", euro.format(retail)));
      if (deal.bookBy)
        body.append(
          element("small", t.bookBy + " " + date.format(new Date(deal.bookBy))),
        );
    }
    price.append(element("strong", row.enquiry ? t.check : euro.format(rent)));
    const link = element("a", t.view + " →");
    link.setAttribute("aria-label", t.view + " · " + name);
    const query = new URLSearchParams({
      s: row.start,
      e: row.end,
      weeks: filters.weeks,
      departure: b.base,
      g: filters.guests || 2,
      sv: row.format,
    });
    if (!b.base) query.delete("departure");
    link.href = "/" + locale + "/yachts/" + b.id + "/?" + query;
    body.append(price, link);
    return article;
  }
  function requests(filters) {
    const text = filters.q.trim().toLowerCase();
    return crewedBoats
      .filter(
        (b) =>
          matchesLocation(b, filters.where) &&
          (!filters.base || b.base === filters.base) &&
          (!filters.type || b.type === filters.type) &&
          b.cabins >= Number(filters.cabins || 0) &&
          b.berths >= Number(filters.guests || 1) &&
          [b.model, b.name, b.marina].join(" ").toLowerCase().includes(text),
      )
      .map((b) => ({
        b,
        enquiry: true,
        format: "crewed",
        start: filters.start,
        end: plusWeeks(filters.start, +filters.weeks),
      }));
  }
  async function render(updateURL = true) {
    const crewed = field("format").value === "crewed";
    get("[data-sort]").hidden = crewed;
    field("max").disabled = field("deal").disabled = crewed;
    if (crewed && !crewedBoats) {
      result.textContent = t.loading;
      regular.replaceChildren();
      special.hidden =
        pager.hidden =
        get("[data-note]").hidden =
        get("[data-more]").hidden =
          true;
      try {
        crewRequest ??= json("crewed");
        const rows = await crewRequest;
        const byName = new Map(marinas.map((b) => [b.marina, b.base]));
        crewedBoats = rows.map((b) => ({
          ...b,
          base: byName.get(b.marina) || "",
        }));
      } catch {
        crewRequest = undefined;
        if (field("format").value === "crewed") result.textContent = t.error;
        return;
      }
      if (field("format").value !== "crewed") return;
    }
    const filters = Object.fromEntries(new FormData(form));
    const query = new URLSearchParams(
      Object.entries(filters).filter(([, v]) => v),
    );
    filters.where = index.resolve(filters.where);
    const rows =
      invalid || !form.checkValidity()
        ? []
        : crewed
          ? requests(filters)
          : find(boats, deals, filters);
    const batch = fleetPage(rows, page, true, Number(size.value));
    page = batch.page;
    result.textContent = invalid
      ? t.unavailable
      : rows.length
        ? t.results +
          " · " +
          rows.length +
          " · " +
          date.formatRange(new Date(rows[0].start), new Date(rows[0].end))
        : t.empty;
    special.hidden = !batch.deals.length;
    get("[data-specials] .fleet-list").replaceChildren(
      ...batch.deals.map((q) => card(q, filters)),
    );
    get("[data-more]").hidden = !batch.deals.length || !batch.regular.length;
    regular.hidden = !batch.regular.length;
    regular.replaceChildren(...batch.regular.map((q) => card(q, filters)));
    get("[data-note]").textContent = crewed ? t.crewNote : t.note;
    get("[data-note]").hidden = !rows.length;
    pager.hidden = !rows.length;
    get("[data-page]").textContent = page + " / " + batch.pages;
    get("[data-prev-page]").disabled = page === 1;
    get("[data-next-page]").disabled = page === batch.pages;
    if (updateURL) {
      if (page > 1) query.set("page", String(page));
      if (size.value !== "50") query.set("limit", size.value);
      for (const [k, v] of params) if (k.startsWith("utm_")) query.set(k, v);
      history.replaceState(null, "", "?" + query);
    }
  }
  function focusResults() {
    result.tabIndex = -1;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: "start" });
  }
  function turn(n) {
    page = n;
    render();
    focusResults();
  }
  get("[data-prev-page]").onclick = () => turn(page - 1);
  get("[data-next-page]").onclick = () => turn(page + 1);
  size.onchange = () => {
    try {
      localStorage.setItem(sizeKey, size.value);
    } catch {}
    turn(1);
  };
  form.oninput = (event) => {
    invalid = false;
    page = 1;
    if (event.target === where) refreshBases("");
    if (event.target === start || event.target === weeks)
      rememberDates(start.value, weeks.value);
    render();
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    invalid = false;
    rememberDates(start.value, weeks.value);
    panel.open = false;
    turn(1);
  };
  form.onreset = (event) => {
    event.preventDefault();
    for (const k of Object.keys(filterValues))
      field(k).value = k === "sort" ? "asc" : "";
    field("deal").checked = false;
    base.value = "";
    invalid = false;
    page = 1;
    render();
  };
  render(false);
}
