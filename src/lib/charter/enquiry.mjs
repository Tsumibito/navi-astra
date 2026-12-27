import { plusWeeks } from "./zeus-quote.mjs";

export function enquiryPort(groups, day, weeks) {
  if (!day || ![1,2,3,4].includes(weeks)) return null;
  return groups.find(group => group.days.includes(day) &&
    Array.from({length:weeks}, (_,i)=>plusWeeks(day,i)).every(d=>group.days.includes(d))) || null;
}
export function portLabel(port) {
  return ({"216":"Парикия · Парос","484660910000100000":"Порт Коса"})[port.base] || port.marina;
}
