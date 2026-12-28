import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { operatorName } from "./operator-offers.mjs";
import { parseContact } from "./order-lead.mjs";
import { plusWeeks } from "./zeus-quote.mjs";
import { guestLimit } from "./guest-limit.mjs";
import { feesFor, today } from "./fleet.mjs";
import { orderCopy } from "./international-order-copy.mjs";

export function initInternationalOrder() {
  const template = document.querySelector("[data-international-order]");
  const modal = document.querySelector("[data-service-modal]");
  if (!template || !modal) return;
  const card = modal.querySelector(".service-modal__card");
  const label = modal.getAttribute("aria-labelledby");
  const form = template.content.querySelector("form");
  const { locale } = form.dataset,
    t = orderCopy[locale],
    language = locale === "ua" ? "uk" : locale;
  const boat = JSON.parse(form.dataset.boat),
    extras = JSON.parse(form.dataset.extras);
  const el = (k) => form.querySelector("[data-" + k + "]"),
    field = (k) => form.elements.namedItem(k);
  const panes = Array.from(form.querySelectorAll("fieldset"));
  const country = field("phoneRegion"),
    phone = field("phone"),
    guests = field("guests"),
    crew = field("crew");
  const query = new URLSearchParams(location.search);
  const preview = ["localhost", "127.0.0.1"].includes(location.hostname);
  const currency = new Intl.NumberFormat(language, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  });
  const money = (n) => currency.format(n);
  const output = el("result");
  const options = [];
  let step = 0,
    trip,
    priced,
    hold,
    key,
    pending = false,
    done = false;
  for (const item of extras) {
    if (item[0] || item[2] || /\b202[0-6]\b/.test(item[1])) continue;
    const label = document.createElement("label"),
      check = document.createElement("input"),
      note = document.createElement("span");
    label.className = "choice";
    check.type = "checkbox";
    label.append(check, note);
    el("options").querySelector("div").append(label);
    options.push({ item, check, note });
  }
  function loadCodes() {
    if (country.options.length > 1) return;
    const names = new Intl.DisplayNames([language], { type: "region" });
    const codes = getCountries().sort((a, b) =>
      names.of(a).localeCompare(names.of(b), language),
    );
    for (const code of codes)
      country.add(
        new Option(
          "+" + getCountryCallingCode(code) + " · " + names.of(code),
          code,
        ),
      );
    const local = navigator.language.split("-")[1]?.toUpperCase();
    if (codes.includes(local)) country.value = local;
    let touched = false;
    country.addEventListener("input", () => {
      touched = true;
    });
    phone.addEventListener("input", () => {
      touched = true;
    });
    fetch("/api/phone-country", {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!touched && !phone.value && codes.includes(data?.country))
          country.value = data.country;
      })
      .catch(() => {});
  }
  phone.oninput = () => {
    phone.setCustomValidity("");
    const number = parseContact(phone.value, country.value);
    if (/^(\+|00)/.test(phone.value.trim()) && number?.country)
      country.value = number.country;
  };
  country.onchange = () => {
    phone.setCustomValidity("");
    const number = parseContact(phone.value, country.value);
    if (
      /^(\+|00)/.test(phone.value.trim()) &&
      number?.country !== country.value &&
      number
    )
      phone.value = number.nationalNumber;
  };
  function capacity(n) {
    const limit = guestLimit(boat.berths, crew.value === "hire");
    guests.replaceChildren();
    for (let i = 1; i <= limit; i++)
      guests.add(new Option(String(i), String(i)));
    guests.value = String(
      Math.min(limit, Number.isInteger(n) && n > 0 ? n : 2),
    );
    el("limit").textContent =
      t.max + " · " + limit + (crew.value === "hire" ? " · " + t.berth : "");
  }
  function row(label, value) {
    const div = document.createElement("div"),
      price = document.createElement("b");
    div.className = "cost";
    price.textContent = value;
    div.append(label, price);
    el("summary").append(div);
  }
  function render() {
    const { weeks } = trip;
    const rent =
      crew.value === "hire"
        ? (trip.hiredRent ?? trip.retail ?? trip.rent)
        : trip.rent;
    el("summary").replaceChildren();
    row(t.guests, guests.value);
    row(t.crew, crew.selectedOptions[0].textContent);
    row(t.rent, rent > 0 ? money(rent) : t.check);
    if (!priced) return { rent };
    const fees = (items) => feesFor(items, weeks, +guests.value);
    const required = extras.filter((x) => x[0]);
    const mandatory = fees(required);
    if (!required.length) mandatory.unknown = true;
    const selected = options.filter((x) => x.check.checked).map((x) => x.item);
    const skipper = extras.find((x) => x[2]);
    if (crew.value === "hire" && skipper) selected.unshift(skipper);
    const optional = fees(selected);
    if (crew.value === "hire" && !skipper) optional.unknown = true;
    for (const { item, note } of options) {
      const price = fees([item]);
      note.textContent =
        item[1] + " · " + (price.unknown ? t.check : money(price.amount));
    }
    const display = (cost) =>
      cost.unknown
        ? cost.amount
          ? t.from + " " + money(cost.amount)
          : t.check
        : money(cost.amount);
    row(t.required, display(mandatory));
    if (selected.length || optional.unknown) row(t.extras, display(optional));
    const total =
      Math.round((rent + mandatory.amount + optional.amount) * 100) / 100;
    const partial = mandatory.unknown || optional.unknown;
    row(t.total, (partial ? t.from + " " : "") + money(total));
    row(t.deposit, form.dataset.deposit);
    return { selected, mandatory, optional, total, partial, rent };
  }
  function show(i) {
    step = i;
    if (i === 1) loadCodes();
    panes.forEach((f, j) => {
      f.hidden = f.disabled = i !== j;
    });
    el("stage").textContent = i + 1 + "/3 · " + t.steps[i];
    el("back").hidden = i === 0;
    el("next").textContent = (i === 2 ? t.send : t.next) + " →";
    output.textContent = "";
    card.scrollTop = 0;
    render();
    if (modal.open) el("stage").focus({ preventScroll: true });
  }
  form.oninput = (ev) => {
    if (pending) return;
    key = undefined;
    if (ev.target === crew) capacity(+guests.value);
    if (step === 0) render();
  };
  el("back").onclick = () => show(step - 1);
  el("dates").onclick = () => modal.close();
  modal.addEventListener("close", () => {
    if (!card.contains(form)) return;
    template.content.append(form);
    modal.classList.remove("has-intl-order", "is-open");
    modal.setAttribute("aria-labelledby", label);
  });
  window.addEventListener("yacht-inquiry", (event) => {
    if (pending || modal.open) return;
    const { start, weeks, base, marina, rent, retail, hiredRent } =
      event.detail;
    if (![1, 2, 3, 4].includes(weeks) || !/^\d{4}-\d\d(-\d\d)?$/.test(start))
      return;
    const month = start.length === 7;
    const end = month ? "" : plusWeeks(start, weeks);
    const dates = month
      ? new Intl.DateTimeFormat(language, {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(start + "-01T12:00Z"))
      : new Intl.DateTimeFormat(language, {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }).formatRange(new Date(start), new Date(end));
    card.append(form);
    if (done) {
      const currentCountry = country.value;
      form.reset();
      country.value = currentCountry;
      crew.selectedIndex = 0;
      guests.replaceChildren();
      done = false;
      el("next").hidden = false;
    }
    trip = {
      start,
      weeks,
      base,
      retail,
      hiredRent,
      marina: marina || boat.marina,
      rent,
      end,
      dates,
    };
    key = undefined;
    priced =
      !month && start.startsWith("2027-") && Number.isFinite(rent) && rent > 0;
    hold = priced && crew.options.length > 1;
    el("hold").hidden = !hold;
    field("method").value = "offer";
    el("options").hidden = !priced || !options.length;
    el("period").textContent = dates + " · " + t.weeks + " " + weeks;
    el("location").textContent = trip.marina;
    if (!guests.options.length) {
      if (crew.options.length > 1 && query.get("sv") === "skippered")
        crew.value = "hire";
      capacity(Number(query.get("g")));
    }
    show(0);
    modal.classList.add("has-intl-order", "is-open");
    modal.setAttribute("aria-labelledby", "intl-order-title");
    modal.showModal();
    card.scrollTop = 0;
    el("stage").focus({ preventScroll: true });
  });
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    if (done || pending || !trip) return;
    const { start, weeks, marina, base, end, dates, retail } = trip;
    if (end && start < plusWeeks(today(), 1)) {
      output.textContent = t.unavailable;
      return;
    }
    const number = parseContact(phone.value, country.value);
    if (step === 1 && !number) {
      phone.setCustomValidity(t.invalid);
      phone.reportValidity();
      return;
    }
    if (step < 2) return show(step + 1);
    if (
      !number ||
      !field("consent").checked ||
      !field("firstName").value.trim()
    )
      return show(1);
    const option = hold && field("method").value === "hold";
    const { mandatory, optional, selected, total, partial, rent } = render();
    const context = {
      charter_operator: operatorName({ ...boat, base }),
      yacht_id: boat.id,
      yacht_model: boat.model,
      yacht_name: boat.title,
      requested_base: marina,
      departure_marina: base,
      ...(end
        ? { requested_start: start, requested_end: end }
        : { party_context: dates + " · " + t.weeks + " " + weeks }),
      adults: guests.value,
      children: "0",
      booking_action: option ? "hold_48h" : "offer",
      charter_format: { own: "bareboat", hire: "skippered", crewed: "crewed" }[
        crew.value
      ],
      ...(rent > 0 ? { final_price: String(rent), currency: "EUR" } : {}),
      ...(priced
        ? {
            quote_flow: "yacht_order",
            rent_discount: String(
              retail > rent ? Math.round((retail - rent) * 100) / 100 : 0,
            ),
            deposit_terms: form.dataset.deposit,
            selected_extras: selected.map((item) => item[1]).join(", "),
            estimated_extras: optional.unknown
              ? t.check
              : String(optional.amount),
            mandatory_extras: mandatory.unknown
              ? t.check
              : String(mandatory.amount),
            hold_fee: option ? "20" : "0",
            estimated_total: (partial ? t.from + " " : "") + total,
          }
        : {}),
    };
    const service = option
      ? "yacht-charter-hold"
      : priced
        ? "yacht-charter"
        : "charter";
    const payload = {
      submissionId: (key ??= crypto.randomUUID()),
      kind: "contact",
      service,
      locale,
      context,
      firstName: field("firstName").value.trim(),
      email: field("email").value.trim(),
      phone: number.number,
      message: [
        option ? t.hold : t.offer,
        boat.title,
        marina,
        el("period").textContent,
        el("summary").innerText,
        field("wishes").value.trim(),
      ]
        .filter(Boolean)
        .join("\n"),
      sourceUrl: location.origin + location.pathname + location.search,
      utm: location.search.slice(1),
      company: field("company").value,
      consent: true,
    };
    pending = true;
    panes[2].disabled = el("back").disabled = el("next").disabled = true;
    output.textContent = t.pending;
    try {
      const r = await fetch(
        preview
          ? "/api/preview-yacht-mail"
          : "https://forms.navi.training/api/public/leads",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(20000),
        },
      );
      const response = await r.json();
      if (
        !r.ok ||
        !response.ok ||
        (!preview && (!response.queued || response.submissionId !== key))
      )
        throw Error();
      done = true;
      panes[2].hidden = el("back").hidden = el("next").hidden = true;
      output.textContent = t.success;
      if (!preview && query.get("utm_source") !== "navi-control") {
        for (const event of ["generate_lead", "booking_request_submit"])
          window.naviAnalytics?.track(event, {
            form_name: "yacht_booking_request",
            locale,
            service,
            booking_action: context.booking_action,
          });
      }
    } catch {
      output.textContent = t.error;
    } finally {
      pending = false;
      panes[2].disabled = el("back").disabled = el("next").disabled = false;
    }
  };
}
