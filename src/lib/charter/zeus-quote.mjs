export const plusWeeks = (day, count) => {
  const d = new Date(day + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + 7 * count);
  return d.toISOString().slice(0, 10);
};

export function estimate(rates, start, count, hired, fees) {
  const weeks = Array.from(
    { length: count },
    (_, i) => rates[plusWeeks(start, i)],
  );
  const status = weeks.includes("booked")
    ? "booked"
    : weeks.includes("closed")
      ? "closed"
      : weeks.every(Number.isFinite)
        ? "priced"
        : "unknown";
  const rent = status === "priced" ? weeks.reduce((a, b) => a + b, 0) : null;
  const skipper = hired ? fees.skipper * count : 0;
  return {
    status,
    rent,
    skipper,
    returnDate: plusWeeks(start, count),
    amount: rent === null ? null : rent + fees.pack + skipper,
  };
}

export function readCalendar(data, yacht, base, now = Date.now()) {
  if (data?.yacht !== yacht || data.base !== base) return {};
  const age = now - Date.parse(data.checked);
  if (!Number.isFinite(age) || age < 0) return {};
  const sheetAge = now - Date.parse(data.sheetChecked ?? data.checked);
  const gridAge = now - Date.parse(data.calendarChecked);
  const validSheet = Number.isFinite(sheetAge) && sheetAge >= 0;
  return Object.fromEntries(
    Object.entries(data.rentEUR || {}).filter(
      ([day, value]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(day) &&
        ((value === "closed" && Number.isFinite(gridAge) && gridAge >= 0) ||
          (value === "booked" && validSheet) ||
          (Number.isFinite(value) && value > 0)),
    ),
  );
}

export function selectedExtras(items, quantities, weeks) {
  return items.flatMap(({ name, price, weekly }, i) => {
    const quantity = quantities[i] || 0;
    return quantity
      ? [{ name, quantity, amount: price * quantity * (weekly ? weeks : 1) }]
      : [];
  });
}

// Navi requires full rent inside two calendar months. Operator terms apply earlier.
export function paymentPlan({ today, start, rent, hold, terms }) {
  const d = new Date(today + "T12:00Z");
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 3, 0));
  target.setUTCDate(Math.min(d.getUTCDate(), target.getUTCDate()));
  const full = start < target.toISOString().slice(0, 10);
  const pct = full ? 100 : terms?.advancePercent;
  const advance = rent == null || !pct ? null : Math.round(rent * pct) / 100;
  const balance =
    advance === null ? null : Math.round((rent - advance) * 100) / 100;
  const due = new Date(start + "T12:00Z");
  if (balance) due.setUTCDate(due.getUTCDate() - terms.balanceDays);
  return {
    advance,
    balance,
    due: balance ? due.toISOString().slice(0, 10) : null,
    first: hold ? 20 : advance,
    afterHold:
      hold && advance !== null
        ? Math.max(0, Math.round((advance - 20) * 100) / 100)
        : null,
  };
}
