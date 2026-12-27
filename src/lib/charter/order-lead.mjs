import { operatorName } from "./operator-offers.mjs";
import { parsePhoneNumberFromString } from "libphonenumber-js/min";
export function parseContact(value, region) {
  const number = parsePhoneNumberFromString(value.trim().replace(/^00/, "+"), {
    defaultCountry: region || undefined, extract: false
  });
  return number?.isPossible() && !number.ext ? number : null;
}

export function orderLead({ f, quote, enquiry, end:requestedEnd, contact, extras, deposit, url, submissionId }) {
  if (enquiry) {
    const {id,model,name,year,marina}=enquiry;
    const title = [model,name,year].join(" · ");
    const crew = {hire:"Нужен шкипер",own:"В команде есть шкипер",crewed:"Экипаж оператора",check:"Уточнить формат чартера"}[f.crew];
    return {
      submissionId, kind:"contact", service:"charter", locale:"ru", ...contact,
      sourceUrl:url.origin+url.pathname+url.search, utm:url.search.slice(1),
      message:["Уточнить цену и доступность",title,marina,enquiry.month || f.start+" — "+requestedEnd,
        "Недель — "+f.weeks, "Гостей — "+f.guests,crew, enquiry.alternatives?"Если занята, подобрать аналог из той же марины":"Только выбранная яхта"].join("\n"),
      context:{yacht_id:id,yacht_model:model,yacht_name:title,requested_base:marina,
        departure_marina:enquiry.base,
        ...(enquiry.month ? {party_context:enquiry.month} : {requested_start:f.start,requested_end:requestedEnd}), adults:String(f.guests),children:"0",
        booking_action:"offer",charter_format:{hire:"skippered",own:"bareboat",crewed:"crewed"}[f.crew]}
    };
  }
  const { b, mandatory, services, captain, partial, total, rent, retail, end } = quote;
  const title = [b.model,b.name,b.year].join(" · ");
  const action = f.hold ? "Опция на 48 часов" : "Расчёт аренды";
  const selected = f.options.map(i => extras[i][1]);
  if (f.hired) selected.unshift("Шкипер");
  const required = mandatory.unknown || !extras.some(x=>x[0]) ? "уточнить" : String(mandatory.amount);
  const optional = services.unknown || captain.unknown || f.options.some(i=>/\b202[0-6]\b/.test(extras[i][1])) ? "уточнить" : String(services.amount + captain.amount);
  const estimate = (partial ? "от " : "") + total;
  return {
    submissionId, kind:"contact", service:f.hold ? "yacht-charter-hold" : "yacht-charter",
    locale:"ru", ...contact, sourceUrl:url.origin+url.pathname+url.search, utm:url.search.slice(1),
    message:[action, title, b.marina, f.start+" — "+end, "Гостей — "+f.guests,
      f.hired ? "Нужен шкипер" : "В команде есть шкипер",
      "Аренда — "+rent+" €", retail>rent && "Скидка — "+(retail-rent)+" €",
      "Обязательные платежи (EUR) — "+required,
      selected.length && "Услуги — "+selected.join(", ")+" (EUR — "+optional+")",
      "Итого без депозита — "+estimate+" €", deposit && "Депозит — "+deposit,
      f.hold && "Опция — 20 € после подтверждения, в зачёт аренды."
    ].filter(Boolean).join("\n"),
    context:{
      quote_flow:"yacht_order", deposit_terms:deposit || "уточнить", rent_discount:String(retail-rent), ...(operatorName(b) ? {charter_operator:operatorName(b)} : {}), yacht_id:b.id, yacht_model:b.model, yacht_name:title, requested_base:b.marina,
      departure_marina:b.base, requested_start:f.start, requested_end:end,
      adults:String(f.guests), children:"0", charter_format:f.hired?"skippered":"bareboat",
      booking_action:f.hold?"hold_48h":"offer", hold_fee:f.hold?"20":"0",
      selected_extras:selected.join(", "), estimated_extras:optional, mandatory_extras:required,
      final_price:String(rent), estimated_total:estimate, currency:"EUR"
    }
  };
}
