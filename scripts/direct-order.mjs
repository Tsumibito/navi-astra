import { readFileSync } from "node:fs";
import { describe, issue } from "./offer-choice.mjs";
import { short } from "../src/lib/charter/fleet.mjs";
import { directPrice, skipper } from "../src/lib/charter/direct-price.mjs";
let catalogue;
const read = (p) =>
  JSON.parse(readFileSync("dist/charter/fleet/" + p + ".json", "utf8"));
export function order(data, origin) {
  const {
    id,
    base,
    guests,
    hired,
    hold,
    email,
    phone,
    name,
    options,
    consent,
  } = data;
  if (
    !/^\d+$/.test(id) ||
    typeof id !== "string" ||
    typeof hired !== "boolean" ||
    typeof hold !== "boolean" ||
    consent !== true ||
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 70 ||
    typeof email !== "string" ||
    email.length > 200 ||
    !/^[-+.\w]+@[\w.-]+\.[a-z]{2,}$/i.test(email) ||
    typeof phone !== "string" ||
    !/^\+?[\d ().-]{6,32}$/.test(phone) ||
    phone.replace(/\D/g, "").length < 6
  )
    throw Error("Invalid order");
  catalogue ??= { boats: read("fleet"), deals: read("promotions") };
  const b = catalogue.boats.find((x) => x.id === id && x.base === base);
  if (!b) throw Error("Unknown departure");
  const info = read("profiles/" + id.slice(0, 2))[id].info;
  const q = directPrice(b, catalogue.deals, info.extras, data);
  if (!q || q.rent !== data.rent || q.total !== data.total)
    throw Error("No matching quote");
  const row = describe(q, info, data);
  const choices = info.extras
    .map((x, i) => ({ x, i }))
    .filter(({ x }) => !x[0]);
  const selected = choices.flatMap(({ x, i }, idx) =>
    options.includes(i) || (hired && skipper(x)) ? [idx] : [],
  );
  if (hired && !choices.some(({ x }) => skipper(x))) {
    selected.push(row.extras.length);
    row.extras.push({ name: "Шкипер", cost: null });
  }
  const token = issue(
    row,
    { ...data, selected, tier: hold ? "Запрос опции" : "Предложение" },
    short(data.start) + " — " + short(q.end) + " " + q.end.slice(0, 4),
  );
  return {
    message: hold
      ? "Запрос опции сохранён локально. Яхта не зарезервирована, оплаты не было."
      : "Персональный расчёт готов. Письмо не отправлялось.",
    url: origin + "/ru/charter-offer/#" + token,
  };
}
