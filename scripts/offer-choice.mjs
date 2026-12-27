import { randomBytes, createHash } from "node:crypto";
import {
  feesFor,
  euro,
  short,
  today,
  zeusId,
} from "../src/lib/charter/fleet.mjs";
import { paymentPlan, plusWeeks } from "../src/lib/charter/zeus-quote.mjs";
import { crewRate } from "../src/lib/charter/crew-rate.mjs";
import { zeus } from "../src/data/charter/zeus.ts";

const translations = [
  [/^a reduced refundable/i, "Снижение депозита · невозвратный взнос"],
  [/^obligatory insurance/i, "Обязательная страховка"],
  [/^free bed linen/i, "Бельё и полотенца"],
  [/^altair cleaning/i, "Финальная уборка"],
  [
    /^service pack .*cleaning, bed linen/i,
    "Сервисный пакет с уборкой и бельём",
  ],
  [/^service pack/i, "Сервисный пакет"],
  [/^charter pack/i, "Чартерный пакет"],
  [/^outboard/i, "Подвесной мотор"],
  [/^hostess/i, "Хостес"],
  [/^cook/i, "Повар"],
  [/^skipper/i, "Шкипер"],
  [/^crew change/i, "Смена экипажа"],
  [/^early/i, "Ранняя приёмка"],
  [/^extra linen/i, "Дополнительное бельё"],
  [/^pets/i, "Питомец на борту"],
  [/^provisioning/i, "Закупка продуктов"],
  [/^(railing|safety|saftey) net/i, "Защитная сетка"],
  [/^internet/i, "Интернет на борту"],
  [/^kayak/i, "Каяк"],
  [/^gennaker/i, "Геннакер"],
  [/^beach towels/i, "Пляжные полотенца"],
  [/^snorkeling/i, "Маска и трубка"],
  [/^sunday check/i, "Приёмка в воскресенье"],
];
const label = (s) => translations.find(([re]) => re.test(s))?.[1] || s;
const amount = (n) => (n == null ? "Уточняется" : euro(n));
const unit = ([, name, value, rate], data) => {
  const calc = feesFor([[false, name, value, rate]], data.weeks, data.guests);
  const stale = /\b202[0-6]\b/.test(name);
  const cost = calc.unknown || stale ? null : calc.amount;
  return {
    name: label(name),
    cost,
    detail: name + (value ? " · " + value : ""),
  };
};
export function describe(q, info, data) {
  const { weeks, guests, start } = data;
  if (!q.b) {
    const guide = crewRate(q, start, weeks);
    return {
      id: q.id,
      crew: true,
      image: q.photos[0],
      photos: q.photos,
      title: q.name + " · " + q.model,
      location: "Афины · Алимос",
      meta:
        q.length + " м · " + q.cabins + " каюты · до " + q.guests + " гостей",
      description: q.intro,
      benefits: [q.cabin, q.water],
      cost: guide.label,
      fees: "Сезонный ориентир за весь срок. Налоги и расходы маршрута уточним отдельно.",
      package:
        "Чартер с экипажем. Ставку, состав команды, питание и аванс на расходы маршрута уточним у " +
        q.operator +
        ".",
      mandatory: [],
      extras: [],
      equipment: [],
      checked: "16.12.2026",
      guide,
    };
  }
  const b = q.b,
    z = b.id === zeusId;
  const mandatory = z
    ? [{ name: "Обязательный пакет", cost: zeus.pack }]
    : info.extras.filter((x) => x[0]).map((x) => unit(x, data));
  const rawExtras = z
    ? [
        { name: "Шкипер", cost: zeus.skipper * weeks },
        ...zeus.extras.map((x) => ({
          name: x.name + (x.unit ? " · за 1 " + x.unit : ""),
          cost: x.price * (x.weekly ? weeks : 1),
        })),
      ]
    : info.extras.filter((x) => !x[0]).map((x) => unit(x, data));
  const extras =
    data.tier === "Эконом"
      ? rawExtras.filter(
          (x) =>
            !/(?:\b(?:cook|chef|hostess|host|steward(?:ess)?)\b|повар|хостес|стюард|стюарт)/iu.test(
              x.name + " " + (x.detail || ""),
            ),
        )
      : rawExtras;
  const pack =
    mandatory.length && mandatory.every((x) => x.cost != null)
      ? mandatory.reduce((n, x) => n + x.cost, 0)
      : null;
  const deposit = z
    ? euro(zeus.deposit)
    : info.deposit?.replace(/^([0-9,]+)\.00 €$/, (_, v) =>
        euro(Number(v.replaceAll(",", ""))),
      );
  const description = z
    ? "Открытая планировка объединяет салон и кокпит. Четыре гостевые каюты подходят для четырёх пар."
    : info.intro.split(/База — [^.]+\. /).at(-1);
  const equipment = z
    ? ["Автопилот", "Генератор", "Кондиционер", "Электрические лебёдки"]
    : Object.values(info.sections).flat();
  const cap = z ? 8 : b.berths;
  const benefits = [
    cap > guests
      ? "Для вашей группы из " +
        guests +
        " человек есть запас по спальным местам. Уточним размещение по каютам."
      : "Ваша группа занимает все спальные места. Для наёмного экипажа нужно отдельно проверить размещение.",
    b.type === "Catamaran"
      ? "Два корпуса дают больше личного пространства. Вечером удобно собраться вместе в кокпите."
      : "Однокорпусная яхта занимает меньше места у причала, что удобно на островных стоянках.",
  ];
  return {
    id: b.id,
    title: b.model + " · " + b.name,
    location: b.marina,
    image: b.cover,
    photos: z ? [b.cover] : info.photos,
    meta:
      b.year +
      " г. · кают " +
      b.cabins +
      " · мест " +
      cap +
      " · санузлов " +
      (z ? 4 : info.heads),
    description,
    benefits,
    equipment,
    mandatory,
    extras,
    pack,
    deposit,
    rent: q.rent,
    retail: q.retail,
    checked: b.checked.split("-").reverse().join("."),
    cost: amount(pack == null ? q.rent : q.rent + pack),
    fees: "Депозит отдельно · " + deposit,
    package:
      mandatory.map((x) => x.name + " · " + amount(x.cost)).join(" / ") ||
      "Обязательные платежи уточнит оператор.",
  };
}
export function breakdown(row, data, indices = []) {
  if (
    !Array.isArray(indices) ||
    indices.length > row.extras.length ||
    new Set(indices).size !== indices.length ||
    indices.some((i) => !Number.isInteger(i) || !row.extras[i])
  )
    throw Error("Invalid selection");
  const selected = indices.map((i) => row.extras[i]);
  if (row.crew)
    return {
      totals: [
        ["Аренда с экипажем · ориентир", row.cost],
        ["Расходы по маршруту", "По согласованию"],
      ],
      pay: [
        ["До проверки", "0 €"],
        ["Аванс и APA", "По счёту оператора"],
      ],
    };
  const plan = paymentPlan({
    today: today(),
    start: data.start,
    rent: row.rent,
    hold: false,
    terms: row.id === zeusId ? zeus.terms : null,
  });
  const total =
    row.rent +
    (row.pack || 0) +
    selected.reduce((sum, x) => sum + (x.cost || 0), 0);
  const totals = [
    ["Аренда за весь срок", euro(row.rent)],
    ["Обязательные доплаты", amount(row.pack)],
    ...selected.map((x) => [x.name, amount(x.cost)]),
    [
      "Стоимость без депозита",
      (row.pack == null || selected.some((x) => x.cost == null) ? "от " : "") +
        euro(total),
    ],
    ["Депозит отдельно", row.deposit],
  ];
  const pay = [
    ["До проверки", "0 €"],
    ...(data.hold ? [["Опция после подтверждения", "20 € в счёт аренды"]] : []),
    [
      "После подтверждения",
      plan.advance == null ? "Аванс по счёту" : euro(plan.advance),
    ],
  ];
  if (plan.balance)
    pay.push([
      "Остаток до " + plan.due.split("-").reverse().join("."),
      euro(plan.balance),
    ]);
  if (plan.advance == null) pay.push(["График платежей", "Уточнит оператор"]);
  pay.push(["Доплаты и депозит", "Срок уточним на базе или по счёту"]);
  return { totals, pay };
}
// Each capability identifies a single immutable offer and recipient. The preview has no persistent client store.
const sessions = new Map(),
  key = (t) => createHash("sha256").update(t).digest("hex");
export function issue(row, data, dates) {
  for (const [id, s] of sessions)
    if (s.until <= Date.now()) sessions.delete(id);
  if (sessions.size >= 3000) throw Error("Preview at capacity");
  const token = randomBytes(32).toString("base64url");
  sessions.set(key(token), {
    row,
    data: { ...data },
    dates,
    until: Math.min(Date.now() + 7 * 86400000, Date.parse(data.start)),
    request: null,
  });
  return token;
}
export function resolveChoice(token, action, options = []) {
  const session = sessions.get(key(token));
  if (
    !session ||
    session.until <= Date.now() ||
    !["read", "quote", "request"].includes(action)
  )
    throw Error("Unavailable");
  const { row, data, dates } = session;
  const chosen =
    session.request?.options ??
    (action === "read" ? data.selected || [] : options);
  const bill = breakdown(row, data, chosen);
  if (action === "request" && !session.request)
    session.request = {
      options: [...chosen],
      yacht: row.id,
      created: Date.now(),
    };
  return {
    ...bill,
    client: data.name + " · " + data.tier,
    title: row.title,
    image: row.image,
    description: row.description,
    package: row.package,
    dates: dates + " · гостей " + data.guests + " · " + row.location,
    extras: row.extras.map((x) => [
      x.name + (x.detail && x.name !== x.detail ? " · " + x.detail : ""),
      amount(x.cost),
    ]),
    done: !!session.request,
    options: chosen,
    message: session.request
      ? "Выбор сохранён локально. Оператору запрос не отправлен."
      : "",
  };
}
