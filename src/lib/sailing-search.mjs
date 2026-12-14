const islands = {
  'antigua-sailing-coast': ['Антигуа','Антигуа','Antigua','Antigua','Antigua'],
  'martinique-sailing-coast': ['Мартиника','Мартиніка','Martinique','Martinique','Martinique'],
  'grenada-carriacou-sailing': ['Гренада','Гренада','Grenada','Grenade','Grenada'],
  'st-vincent-grenadines-sailing': ['Сент-Винсент и Гренадины','Сент-Вінсент і Гренадини','St Vincent & the Grenadines','Saint-Vincent-et-les-Grenadines','St. Vincent und die Grenadinen'],
};
const languages = ['ru','ua','en','fr','de'];
const topics = {
  basin: ['яхтенные районы и побережья','яхтові райони й узбережжя','Sailing Guide to Coasts & Islands','Navigation et escales','Segelreviere und Küsten'],
  liguria: ['порты, погода и приливы','порти, погода й припливи','Sailing Guide, Ports & Weather','Ports, météo et marées','Häfen, Wetter und Gezeiten'],
  park: ['морской парк и правила стоянки','морський парк і правила стоянки','Moorings & Park Rules','Mouillages et réglementation','Bojen und Parkregeln'],
  lookout: ['вид на English Harbour','краєвид на English Harbour','View over English Harbour','Vue sur English Harbour','Blick auf English Harbour'],
  marina: ['стоянка и контакты','стоянка й контакти','Berthing & Contacts','Amarrage et contacts','Liegeplätze und Kontakt'],
  coast: ['где оставить яхту','де залишити яхту','Nearby Harbours','Ports à proximité','Häfen in der Nähe'],
  stop: ['погода и приливы','погода й припливи','Weather & Tides','Météo et marées','Wetter und Gezeiten'],
};

export function sailingTitle(path, title, kind) {
  const [,lang,area,group,id,coast] = path.split('/');
  const i = languages.indexOf(lang);
  if (area !== 'sailing-regions' || i < 0 || !title) return title;
  if (group === 'basins') {
    if (id === 'western-mediterranean' && coast === 'italy' && path.endsWith('/italy/')) return title + ' – ' + topics.liguria[i];
    if (coast || !['adriatic-sea','baltic','mediterranean','tyrrhenian-sea','lesser-antilles'].includes(id)) return title;
    return title + ' – ' + topics.basin[i];
  }
  if (!id || !islands[group] || !kind) return title;
  const island = islands[group][i];
  const base = title.toLowerCase().includes(island.toLowerCase()) || title.includes(',') ? title : title + ', ' + island;
  const subject = id === 'shirley-heights' ? 'lookout' : id === 'tobago-cays-marine-park' ? 'park' : kind;
  const full = base + ' – ' + topics[subject][i];
  return full.length <= 74 ? full : title + ' – ' + topics[subject][i];
}
