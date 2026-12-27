import { enquiryPort, portLabel } from "./enquiry.mjs";
import { guestLimit, fitsGuests } from "./guest-limit.mjs";
import { plusWeeks } from "./zeus-quote.mjs";
import { operatorName } from "./operator-offers.mjs";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { orderLead, parseContact } from "./order-lead.mjs";
import { days, euro, feesFor, short, quote, today } from "./fleet.mjs";
import { directPrice, skipper } from "./direct-price.mjs";
let countryLookup;
export function mountOrder(offers, query, onDates, form = document.querySelector("[data-order-boat]")) {
  if (!form) return;
  const get = (k) => form.querySelector("[data-" + k + "]"),
    field = (k) => form.elements.namedItem(k);
  const modal = document.querySelector("[data-service-modal]");
  const card = modal.querySelector(".service-modal__card");
  const label = modal.getAttribute("aria-labelledby");
  const home = form.parentNode; // A seasonal form lives inside a template fragment.
  modal.addEventListener("close", () => {
    if (!modal.classList.contains("is-yacht") || !card.contains(form)) return;
    home.append(form);
    modal.classList.remove("is-yacht", "is-open");
    modal.setAttribute("aria-labelledby", label);
  });
  const enquiry = JSON.parse(form.dataset.enquiry || "null");
  const extras = JSON.parse(form.dataset.services);
  const checks = [];
  const go = get("go"),
    back = get("back");
  const steps = [get("config"), get("person"), get("method")];
  let step = 0, pending = false, submissionId;
  const region = field("phoneRegion"), phone = field("phone");
  function loadCodes() {
    if (region.options.length > 1) return;
    const names = new Intl.DisplayNames(["ru"], {type:"region"});
    for (const code of getCountries().sort((a,b)=>names.of(a).localeCompare(names.of(b),"ru"))) {
      const flag = Array.from(code,c=>String.fromCodePoint(127397+c.charCodeAt(0))).join("");
      const dial = "+" + getCountryCallingCode(code);
      const option = new Option(flag+" "+names.of(code)+" ("+dial+")",code);
      option.dataset.short = flag+" "+dial;
      region.add(option);
    }
    const local = navigator.language.split("-")[1]?.toUpperCase();
    if (getCountries().includes(local)) region.value = local;
    let touched = false;
    region.addEventListener("input",()=>{touched=true});
    region.addEventListener("change",()=>{touched=true});
    phone.addEventListener("input",()=>{touched=true});
    countryLookup ??= fetch("/api/phone-country",{cache:"no-store",signal:AbortSignal.timeout(3000)})
      .then(r=>r.ok?r.json():null).catch(()=>null);
    countryLookup.then(data=>{
      if (touched || phone.value || !getCountries().includes(data?.country)) return;
      region.value=data.country;
      syncPhone();
    });
    syncPhone();
  }
  function syncPhone() {
    phone.setCustomValidity("");
    const parsed = parseContact(phone.value, region.value);
    if (/^(\+|00)/.test(phone.value.trim()) && parsed?.country)
      region.value = parsed.country;
    get("dial").textContent = region.selectedOptions[0]?.dataset.short || "Код";
    return parsed;
  }
  region.addEventListener("change", () => {
    const n=parseContact(phone.value, region.value);
    if (n && /^(\+|00)/.test(phone.value.trim()) && n.country!==region.value)
      phone.value=n.nationalNumber;
    syncPhone();
  });
  phone.addEventListener("input", syncPhone);
  phone.addEventListener("blur", () => {
    const n = syncPhone();
    if (n?.country && n.country === region.value) phone.value = n.formatNational();
  });
  syncPhone();
  const flexible = enquiry && !enquiry.ports.length;
  const firstDay = plusWeeks(today(),1);
  const months = [...new Set(days.filter(d=>d>=firstDay).map(d=>d.slice(0,7)))];
  const monthLabel = m => new Date(m+"-01T12:00Z").toLocaleDateString("ru-RU",{month:"long",year:"numeric"});
  function updateStarts(selected) {
    const startField=field("start");
    startField.replaceChildren(new Option(flexible?"Выберите месяц":"Выберите дату",""));
    if(flexible) {
      for (const m of months) startField.add(new Option(monthLabel(m),m));
      startField.value=selected?.slice(0,7)||"";
      return;
    }
    for (const day of enquiry?.rates ? Object.keys(enquiry.rates) : days) {
      const port=enquiry && enquiryPort(enquiry.ports,day,+field("weeks").value);
      if(enquiry && (!port || day<firstDay)) continue;
      const opt = new Option("Сб, " + short(day) + " " + day.slice(0,4)+(port?" · "+portLabel(port):""), day);
      opt.disabled = !enquiry && !offers.some(({ b, deals }) => quote(b, day, 1, deals));
      startField.add(opt);
    }
    startField.value = selected || "";
    if (!startField.value) startField.value="";
  }
  const requested = query.get("s");
  field("weeks").value = query.get("weeks") || "1";
  updateStarts(requested);
  if (field("crew").options.length > 1)
    field("crew").value = query.get("sv") === "skippered" ? "hire" : "own";
  const guests = field("guests");
  const berths = Number(form.dataset.limit);
  function refreshCapacity(requested) {
    const hired = field("crew").value === "hire";
    const limit = guestLimit(berths, hired);
    guests.replaceChildren();
    for (let i=1; i<=limit; i++) guests.add(new Option(String(i), String(i)));
    guests.value = String(Math.min(limit, Number.isInteger(requested) && requested > 0 ? requested : 2));
    get("capacity").textContent =
      (requested > limit ? "Количество гостей уменьшено до " + limit + ". " : "") +
      (hired ? "Одно место для шкипера. Максимум гостей — " + limit + "."
        : "Максимум гостей — " + limit + (field("crew").value === "own" ? ", включая вашего шкипера." : "."));
  }
  refreshCapacity(Number(query.get("g")));
  const aliases = [
    [/^Extra set/i, "Дополнительный комплект белья"],
    [/^Outboard/i, "Подвесной мотор"],
    [/^Early access/i, "Ранняя приёмка"],
    [/^Late access/i, "Поздняя приёмка"],
    [/^Crew change/i, "Смена экипажа"],
    [/^Internet/i, "Интернет на борту"],
    [/^Automatic life/i, "Автоматический спасательный жилет"],
    [/^Provisioning/i, "Закупка продуктов"],
    [/^Pet on board/i, "Питомец на борту"],
    [/^Beach towels/i, "Пляжное полотенце"],
    [/^Safety net/i, "Защитная сетка"],
  ];
  extras.forEach((x, i) => {
    if (x[0] || skipper(x)) return;
    const label = document.createElement("label"),
      check = document.createElement("input"),
      note = document.createElement("span");
    label.className = "opt";
    check.type = "checkbox";
    check.value = i;
    label.append(check, note);
    get("services-list").append(label);
    checks.push({ check, note, x });
  });
  if (!checks.length) get("services-list").parentElement.hidden = true;
  const invoice = get("invoice"),
    pay = get("payment");
  function line(a, b) {
    const row = document.createElement("div"),
      value = document.createElement("b");
    row.className = "amount";
    value.textContent = b;
    row.append(a, value);
    invoice.append(row);
  }
  function render() {
    const f = {
      start: field("start").value,
      weeks: +field("weeks").value,
      guests: +field("guests").value,
      crew: field("crew").value,
      hired: field("crew").value === "hire",
      options: checks.filter((c) => c.check.checked).map((c) => +c.check.value),
      hold: !enquiry && step === 2 && field("method").value === "hold",
    };
    const max = guestLimit(berths, f.hired);
    if (enquiry) {
      go.disabled = true;
      const port=flexible ? null : enquiryPort(enquiry.ports,f.start,f.weeks);
      get("period").textContent = port ? portLabel(port) : enquiry.ports.length>1 ? "Порт зависит от даты" : enquiry.marina;
      if ((flexible ? !months.includes(f.start) : (!port || f.start<firstDay)) ||
          ![1,2,3,4].includes(f.weeks) || !fitsGuests(enquiry.berths, f.hired, f.guests)) {
        invoice.textContent = flexible ? "Выберите месяц поездки." :
          field("start").options.length<=1 ? "Нет подходящих недель подряд. Выберите более короткий срок." :
          "Выберите неделю для запроса. Если нужной даты нет, посмотрите другие яхты в этом регионе.";
        return;
      }
      const end = flexible ? "" : plusWeeks(f.start, f.weeks);
      invoice.replaceChildren();
      if(flexible) line("Месяц", monthLabel(f.start));
      else line("Даты", short(f.start) + " — " + short(end) + " " + end.slice(0,4));
      line("Недель", f.weeks);
      line("Гостей", f.guests);
      line("Управление", field("crew").selectedOptions[0].textContent);
      if (enquiry.rates) {
        const rent = Array.from({length:f.weeks},(_,i)=>enquiry.rates[plusWeeks(f.start,i)]).reduce((a,b)=>a+b,0);
        line("Аренда без доплат · ориентир", euro(rent));
        line("Тариф и доплаты", "Уточним у оператора");
      } else line("Цена и свободные даты", "По запросу");
      go.disabled = false;
      return {f, enquiry:{...enquiry, marina:port?.marina || enquiry.marina, base:port?.base,
        month:flexible ? monthLabel(f.start) : "", alternatives:field("alternatives").checked}, end};
    }
    const result = offers
      .filter(
        ({ b }) =>
          !query.get("departure") ||
          f.start !== requested ||
          query.get("departure") === b.base,
      )
      .map(({ b, deals }) => directPrice(b, deals, extras, f))
      .find(Boolean);
    for (const { note, x } of checks) {
      const val = feesFor([x], f.weeks, f.guests);
      note.textContent =
        (aliases.find(([re]) => re.test(x[1]))?.[1] || x[1]) +
        " · " +
        (val.unknown || /\b202[0-6]\b/.test(x[1])
          ? "по запросу"
          : euro(val.amount));
    }
    invoice.replaceChildren();
    pay.replaceChildren();
    get("period").textContent = "";
    go.disabled = !result;
    const hint = get("crew-note");
    hint.hidden = true;

    if (!f.start) {
      invoice.textContent = "Выберите субботу выхода, чтобы увидеть расчёт.";
      return;
    }
    if (!result) {
      invoice.textContent =
        f.guests > max
          ? "С учётом шкипера максимум гостей — " + max
          : "На этот срок нет проверенного предложения. Выберите другую субботу или сократите срок.";
      return;
    }
    get("period").textContent =
      short(f.start) +
      " — " +
      short(result.end) +
      " " +
      result.end.slice(0, 4) +
      " · " +
      (result.b.base === "13" ? "Алимос" : result.b.marina) +
      (operatorName(result.b) ? " · " + operatorName(result.b) : "");
    if (f.hired) {
      const base = offers.find(({ b }) => b === result.b);
      const bare = quote(base.b, f.start, f.weeks, base.deals, "bareboat");
      hint.textContent =
        (bare?.deal && !result.deal
          ? "Скидка " +
            euro(bare.retail - bare.rent) +
            " действует только при аренде со своим шкипером. "
          : "") +
        (result.captain.unknown
          ? "Стоимость услуг шкипера уточним отдельно."
          : "");
      hint.hidden = !hint.textContent;
    }
    line("Аренда", euro(result.retail));
    if (result.deal)
      line("Скидка оператора", "−" + euro(result.retail - result.rent));
    line(
      "Обязательные платежи",
      result.mandatory.unknown || !extras.some((x) => x[0])
        ? "Уточним"
        : euro(result.mandatory.amount),
    );
    if (f.hired)
      line(
        "Шкипер",
        result.captain.unknown ? "По запросу" : euro(result.captain.amount),
      );
    if (f.options.length)
      line(
        "Дополнительные услуги",
        result.services.unknown ? "По запросу" : euro(result.services.amount),
      );
    line(
      "Итого без депозита",
      (result.partial ? "от " : "") + euro(result.total),
    );
    pay.textContent = f.hold
      ? "Опция — 20 €. Оператор подтвердит её после поступления оплаты. Сумму вычтем из аренды."
      : result.plan.advance === null
        ? "Сейчас 0 €. Для бронирования потребуется аванс. Точную сумму и срок остатка подтвердит оператор в счёте."
        : "После подтверждения — 100% аренды, " + euro(result.rent) + ".";
    return {f, quote:result};
  }
  function show(i) {
    step = i;
    if (i === 1) loadCodes();
    steps.forEach((el, j) => {
      el.disabled = el.hidden = j !== i;
    });
    back.hidden = i === 0;
    get("hold-info").hidden = field("method").value !== "hold";
    get("stage").textContent = "Шаг " + (i + 1) + " из 3";
    go.textContent = [
      "Контакты →",
      "Далее →",
      field("method").value === "hold"
        ? "Запросить опцию →"
        : "Получить предложение →",
    ][i];
    const ready = render();
    const start = field("start");
    const noWeeks = start.options.length <= 1;
    const prompt = noWeeks ? "Сократить срок" : flexible ? "Выбрать месяц" : "Выбрать дату";
    const needsDate = i === 0 && !ready && !pending;
    get("date-help").textContent = !needsDate ? "" : noWeeks
      ? "Нет подходящих недель подряд. Выберите более короткий срок."
      : start.value ? "Измените дату или срок аренды."
      : flexible ? "Чтобы перейти к контактам, выберите месяц поездки."
      : "Чтобы перейти к контактам, выберите дату выхода.";
    go.type = needsDate ? "button" : "submit";
    go.onclick = null;
    if (needsDate) {
      go.disabled = false;
      go.textContent = prompt + " ↑";
      go.onclick = () => {
        const input = noWeeks ? field("weeks") : start;
        input.focus({preventScroll:true});
        input.scrollIntoView({block:"center"});
        try { input.showPicker?.(); } catch { /* Native selector still has focus. */ }
      };
    }
  }
  form.oninput = (ev) => {
    if (pending) return;
    submissionId = undefined;
    get("receipt").replaceChildren();
    if (ev.target.name === "crew") refreshCapacity(+guests.value);
    if (ev.target.name === "guests") refreshCapacity(+guests.value);
    if (enquiry && ev.target.name==="weeks") updateStarts(field("start").value);
    show(step);
    if (["start", "weeks"].includes(ev.target.name) || (enquiry && ["guests","crew"].includes(ev.target.name))) {
      const day=field("start").value, weeks=+field("weeks").value;
      if (enquiry) onDates(day, weeks, flexible ? null : enquiryPort(enquiry.ports,day,weeks), +guests.value, field("crew").value==="hire");
      else onDates(day,weeks);
    }
  };
  back.onclick = () => {
    show(step - 1);
    card.scrollTop = 0;
  };
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    if (pending || go.hidden) return;
    const calculation = render();
    if (!calculation) return;
    const number = syncPhone();
    if (step === 1 && (!number || !field("name").value.trim())) {
      const bad = !number ? phone : field("name");
      bad.setCustomValidity(!number ? "Проверьте код страны и номер телефона." : "Введите имя.");
      bad.reportValidity();
      bad.setCustomValidity("");
      return;
    }
    if (step < 2) {
      show(step + 1);
      card.scrollTop = 0;
      return;
    }
    if (!number || !field("consent").checked) return show(1);
    submissionId ||= crypto.randomUUID();
    const payload = orderLead({...calculation, extras, deposit:form.dataset.deposit,
      submissionId, url:new URL(location.href), contact:{
        firstName:field("name").value.trim(), email:field("email").value.trim(),
        phone:number.number, consent:field("consent").checked,
      }});
    const receipt = get("receipt");
    receipt.textContent = "Отправляем заявку…";
    pending = go.disabled = back.disabled = steps[2].disabled = true;
    try {
      const preview = ["127.0.0.1","localhost","[::1]"].includes(location.hostname);
      const res = await fetch(preview ? "/api/preview-yacht-mail" : "https://forms.navi.training/api/public/leads", {
        method:"POST", signal:AbortSignal.timeout(20000), headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload),
      });
      if (!res.ok) throw Error();
      const data = await res.json();
      if (preview && data.letters?.length === 2) {
        receipt.textContent = "Предпросмотр двух писем без отправки";
        for (const letter of data.letters) {
          const details = document.createElement("details"), summary = document.createElement("summary");
          summary.textContent = letter.label;
          details.append(summary, letter.text);
          receipt.append(details);
        }
      } else {
        if (enquiry ? !data.ok : (!data.ok || !data.queued || data.submissionId !== submissionId)) throw Error();
        receipt.textContent = enquiry ? "Запрос принят. Уточним цену и доступность у оператора и ответим на почту." : calculation.f.hold
          ? "Запрос опции принят. Проверим доступность и свяжемся с вами по электронной почте. Яхта пока не зарезервирована."
          : "Заявка принята. Копия придёт на почту. Менеджер проверит даты и пришлёт предложение.";
      }
      go.hidden = back.hidden = true;
      submissionId = undefined;
    } catch {
      go.disabled = back.disabled = steps[2].disabled = false;
      receipt.textContent = "Не удалось подтвердить отправку. Попробуйте ещё раз или напишите на alex@navi.training.";
    } finally {
      pending = false;
      receipt.scrollIntoView({block:"nearest"});
    }
  };
  return (day, weeks) => {
    if (pending) return;
    if (field("start").value !== day || +field("weeks").value !== weeks) submissionId = undefined;
    field("weeks").value = String(weeks);
    if (enquiry) updateStarts(day);
    else field("start").value = day;
    get("receipt").replaceChildren();
    go.hidden = false;
    back.disabled = false;
    show(0);
    card.append(form);
    modal.classList.add("is-yacht", "is-open");
    modal.setAttribute("aria-labelledby", form.querySelector("h2").id);
    modal.showModal();
    card.scrollTop = 0;
    field("start").focus({ preventScroll: true });
  };
}
