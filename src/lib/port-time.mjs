/** @param {Date} now @param {string} timeZone @param {string} locale */
export function portTime(now,timeZone,locale) {
  const parts = new Intl.DateTimeFormat('en-GB',{
    timeZone,hourCycle:'h23',hour:'2-digit',minute:'2-digit',timeZoneName:'longOffset'
  }).formatToParts(now);
  const {hour,minute,timeZoneName} = Object.fromEntries(parts.map(p=>[p.type,p.value]));
  return {
    digital: hour+':'+minute,
    offset: timeZoneName.replace('GMT','UTC'),
    date: new Intl.DateTimeFormat(locale,{timeZone,weekday:'short',day:'numeric',month:'long'}).format(now),
    hour: (+hour%12)*30 + +minute/2,
    minute: +minute*6
  };
}
