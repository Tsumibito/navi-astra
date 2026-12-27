// The group's own skipper is already included in the guest count.
export function guestLimit(berths, hired) {
  return Number.isInteger(berths) && berths > 0
    ? berths - Number(hired === true)
    : 0;
}
export function fitsGuests(berths, hired, guests) {
  return Number.isInteger(guests) && guests > 0 && guests <= guestLimit(berths, hired);
}
