import { fitsGuests } from "./guest-limit.mjs";
import { quote, feesFor, today } from "./fleet.mjs";
import { paymentPlan } from "./zeus-quote.mjs";
export const skipper = (x) => !x[0] && /^skipper\b/i.test(x[1]);
export function directPrice(b, deals, extras, f) {
  const { start, weeks, guests, hired, options, hold } = f;
  if (
    !fitsGuests(b.berths, hired, guests) ||
    !Array.isArray(options) ||
    new Set(options).size !== options.length ||
    options.some(
      (i) =>
        !Number.isInteger(i) ||
        !extras[i] ||
        extras[i][0] ||
        skipper(extras[i]),
    )
  )
    return null;
  const q = quote(b, start, weeks, deals, hired ? "skippered" : "bareboat");
  if (!q) return null;
  const required = extras.filter((x) => x[0]),
    mandatory = feesFor(required, weeks, guests);
  const staff = extras.find(skipper);
  const captain =
    hired && staff
      ? feesFor([staff], weeks, guests)
      : { amount: 0, unknown: hired };
  const items = options.map((i) => extras[i]);
  const services = feesFor(
    items.filter((x) => !/\b202[0-6]\b/.test(x[1])),
    weeks,
    guests,
  );
  const partial =
    !required.length ||
    mandatory.unknown ||
    captain.unknown ||
    services.unknown ||
    items.some((x) => /\b202[0-6]\b/.test(x[1]));
  return {
    ...q,
    mandatory,
    captain,
    services,
    partial,
    total: q.rent + mandatory.amount + captain.amount + services.amount,
    plan: paymentPlan({ today: today(), start, rent: q.rent, hold }),
  };
}
