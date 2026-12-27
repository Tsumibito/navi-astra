import { days } from "./fleet.mjs";
const key = "navi.charter.dates";
export function savedDates() {
  try {
    const value = JSON.parse(sessionStorage.getItem(key));
    if (days.includes(value?.day) && [1, 2, 3, 4].includes(value.weeks))
      return value;
  } catch {}
  return {};
}
export function rememberDates(day, weeks) {
  try {
    if (day)
      sessionStorage.setItem(
        key,
        JSON.stringify({ day, weeks: Number(weeks) }),
      );
    else sessionStorage.removeItem(key);
  } catch {}
}
