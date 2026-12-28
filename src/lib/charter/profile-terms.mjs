const index = { en: 0, ua: 1, fr: 2, de: 3 };
const choose = (locale, ...words) => words[index[locale]];
const units = {
  "за весь чартер": [
    "per charter",
    "за весь чартер",
    "par location",
    "pro Charter",
  ],
  "в неделю": ["per week", "за тиждень", "par semaine", "pro Woche"],
  "за ночь": ["per night", "за ніч", "par nuit", "pro Nacht"],
  "в день": ["per day", "за день", "par jour", "pro Tag"],
  "с человека": ["per person", "за особу", "par personne", "pro Person"],
  "с человека за ночь": [
    "per person per night",
    "за особу за ніч",
    "par personne et par nuit",
    "pro Person und Nacht",
  ],
  "с человека в неделю": [
    "per person per week",
    "за особу за тиждень",
    "par personne et par semaine",
    "pro Person und Woche",
  ],
  "с человека в день": [
    "per person per day",
    "за особу за день",
    "par personne et par jour",
    "pro Person und Tag",
  ],
  "per hour": ["per hour", "за годину", "par heure", "pro Stunde"],
  "per week started": [
    "per week started",
    "за кожен розпочатий тиждень",
    "par semaine entamée",
    "pro angefangene Woche",
  ],
};
units["per week"] = units["в неделю"];
export function feeAmount(value, locale) {
  const direct = value.match(/^(.+? €) (.+)$/);
  const inverse = value.match(/^(per [a-z ]+?) (-?[0-9., ]+ €)$/);
  const sum = direct?.[1] || inverse?.[2];
  const unit = direct?.[2] || inverse?.[1];
  if (sum && units[unit]) return sum + " " + units[unit][index[locale]];
  return /[а-яё]/i.test(value) ? pending(locale) : value;
}
const pending = (locale) =>
  choose(
    locale,
    "To be confirmed",
    "Уточнюємо",
    "À confirmer",
    "Nach Rücksprache",
  );
export function depositText(info, locale) {
  const note = info.depositNote || "";
  if (note.includes("Y Knot Yachting"))
    return choose(
      locale,
      "Refundable deposit by Visa, Mastercard or Maestro at check-in. The full deposit is released after a damage-free inspection. A non-refundable fee is available instead. We will confirm both amounts.",
      "Під час приймання яхти можна внести заставу карткою Visa, Mastercard або Maestro. Якщо після огляду пошкоджень немає, заставу повертають повністю. Замість неї можна сплатити неповоротний внесок. Суми уточнимо.",
      "Caution par carte Visa, Mastercard ou Maestro à l’embarquement. Elle est restituée intégralement si aucun dommage n’est constaté. Un forfait non remboursable est également possible. Nous confirmerons les montants.",
      "Kaution bei Übernahme per Visa, Mastercard oder Maestro. Bei schadenfreier Rückgabe wird sie vollständig erstattet. Alternativ ist eine nicht erstattbare Gebühr möglich. Wir klären beide Beträge.",
    );
  if (note.includes("Le Boat")) {
    const amount = note.match(/группы ([^—]+ — [0-9  ]+[€£])/u)?.[1];
    return (
      (amount ? "2027 · " + amount + ". " : "") +
      choose(
        locale,
        "Le Boat blocks the deposit on your card. Damage Risk Reduction lowers it for a non-refundable fee. The fuel advance is separate.",
        "Le Boat блокує заставу на картці. Послуга Damage Risk Reduction зменшує заставу за неповоротну плату. Аванс за пальне окремо.",
        "Le Boat bloque la caution sur votre carte. L’option Damage Risk Reduction la réduit contre des frais non remboursables. La provision carburant est distincte.",
        "Le Boat reserviert die Kaution auf Ihrer Karte. Damage Risk Reduction reduziert sie gegen eine nicht erstattbare Gebühr. Der Treibstoffvorschuss ist separat.",
      )
    );
  }
  const sums = note.match(/\d[\d  ]*€/gu);
  if (note.startsWith("Для застрахованного") && sums?.length === 3) {
    const [a, b, c] = sums;
    return choose(
      locale,
      `Depending on skipper insurance, either a ${a} refundable deposit or a ${b} refundable deposit plus the non-refundable ${c} fee listed below.`,
      `Залежно від страхування шкіпера діє поворотна застава ${a} або застава ${b} і неповоротний внесок ${c}, зазначений у доплатах.`,
      `Selon l’assurance du skipper, caution remboursable de ${a} ou caution de ${b} avec les frais non remboursables de ${c} indiqués ci-dessous.`,
      `Je nach Skipperversicherung eine erstattbare Kaution von ${a} oder eine Kaution von ${b} und die unten aufgeführte nicht erstattbare Gebühr von ${c}.`,
    );
  }
  const deposit = info.deposit?.match(/^([0-9,.]+) (€|£|CAD)$/);
  return deposit
    ? Number(deposit[1].replaceAll(",", "")).toLocaleString(
        locale === "ua" ? "uk" : locale,
      ) +
        " " +
        deposit[2]
    : pending(locale);
}
const labels = {
  "boat cleaning": [
    "Boat cleaning",
    "Прибирання яхти",
    "Nettoyage du bateau",
    "Bootsreinigung",
  ],
  "end cleaning": [
    "Final cleaning",
    "Фінальне прибирання",
    "Nettoyage final",
    "Endreinigung",
  ],
  "bed linen": ["Bed linen", "Постільна білизна", "Draps", "Bettwäsche"],
  "tourist tax": [
    "Tourist tax",
    "Туристичний збір",
    "Taxe de séjour",
    "Kurtaxe",
  ],
  "navigation instruction": [
    "Boat handling instruction",
    "Інструктаж з керування",
    "Initiation au pilotage",
    "Einweisung",
  ],
  skipper: ["Skipper", "Шкіпер", "Skipper", "Skipper"],
  hostess: ["Hostess", "Стюардеса", "Hôtesse", "Hostess"],
  cook: ["Cook", "Кухар", "Cuisinier", "Koch"],
  "safety net": [
    "Safety net",
    "Захисна сітка",
    "Filet de sécurité",
    "Relingsnetz",
  ],
  dinghy: ["Dinghy", "Тузик", "Annexe", "Beiboot"],
  "outboard engine": [
    "Outboard engine",
    "Підвісний мотор",
    "Moteur hors-bord",
    "Außenborder",
  ],
  "outboard engine / dinghy": [
    "Outboard motor / dinghy",
    "Підвісний мотор / тузик",
    "Hors-bord / annexe",
    "Außenborder / Beiboot",
  ],
  "standard charter pack": [
    "Standard charter pack",
    "Стандартний чартерний пакет",
    "Forfait de base",
    "Standard-Charterpaket",
  ],
  "transit log": [
    "Transit log",
    "Транзитний журнал",
    "Transit log",
    "Transitlog",
  ],
  "gr: service pack catamarans up to 42ft": [
    "Service pack for catamarans up to 42 ft",
    "Сервісний пакет для катамаранів до 42 футів",
    "Forfait de service pour catamarans jusqu’à 42 pieds",
    "Servicepaket für Katamarane bis 42 Fuß",
  ],
};
labels["final cleaning"] = labels["end cleaning"];
// Retain the operator's wording whenever an exact translation is unavailable.
export function feeLabel(label, locale) {
  return labels[label.trim().toLowerCase()]?.[index[locale]] || label;
}
