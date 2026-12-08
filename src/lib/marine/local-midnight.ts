const minute = 60_000;

// Find the first minute of the requested calendar date in the station's time zone.
export function localMidnight(key: string, localDate: Intl.DateTimeFormat) {
  const utc = Date.parse(`${key}T00:00:00Z`) / minute;
  let first = utc - 16 * 60;
  let last = utc + 16 * 60;
  while (first < last) {
    const middle = Math.floor((first + last) / 2);
    if (localDate.format(middle * minute) < key) first = middle + 1;
    else last = middle;
  }
  return first * minute;
}
