// Persistent state and uniform sampling. DOM updates belong to app.js and views.js.
const districts = Object.values(regions);
const prefectures = districts.flatMap((region) => region.prefectures);
const ids = prefectures.map((p) => p.id);
const byId = Object.fromEntries(prefectures.map((p) => [p.id, p]));
const versions = new Map();
function read(key) {
  try {
    const raw = localStorage.getItem(key);
    versions.set(key, raw);
    return raw;
  } catch {
    return null;
  }
}
function save(key, value) {
  try {
    const raw = typeof value === 'string' ? value : JSON.stringify(value);
    localStorage.setItem(key, raw);
    versions.set(key, raw);
  } catch {
    notify(t('storage'));
  }
}
function array(key, fallback = []) {
  try {
    const data = JSON.parse(read(key));
    if (Array.isArray(data)) return data;
  } catch {}
  return fallback;
}
let lang = read('preferredLanguage');
if (!languages.includes(lang)) lang = 'ja';
const nameOf = (item) => item.name[lang];
const known = (id) => ids.includes(id);
let selected = new Set(array('selectedPrefectures', ids).filter(known));
let visited = new Set(array('visitedPrefectures').filter(known));
let unvisited = read('unvisitedOnly') === 'true';
let saved = new Map(
  array('favoriteTrips')
    .filter((row) => known(row?.id))
    .map((row) => [row.id, row.date])
);
function readTrips() {
  const dates = array('rouletteDates');
  return array('rouletteHistory')
    .map((id, i) => ({ id, date: dates[i]?.id === id ? dates[i].date : null }))
    .filter((row) => known(row.id));
}
let trips = readTrips();
// Avoid overwriting a newer tab's work. Do not discard in-memory changes if storage is unavailable.
function synchronize() {
  const changed = (key) => versions.get(key) !== localStorage.getItem(key);
  try {
    if (changed('rouletteHistory') || changed('rouletteDates')) trips = readTrips();
    if (changed('favoriteTrips'))
      saved = new Map(
        array('favoriteTrips')
          .filter((row) => known(row?.id))
          .map((row) => [row.id, row.date])
      );
    if (changed('visitedPrefectures')) visited = new Set(array('visitedPrefectures').filter(known));
    if (changed('selectedPrefectures'))
      selected = new Set(array('selectedPrefectures', ids).filter(known));
    if (changed('unvisitedOnly')) unvisited = read('unvisitedOnly') === 'true';
  } catch {}
}
function storeTrips() {
  save(
    'rouletteHistory',
    trips.map((r) => r.id)
  );
  save('rouletteDates', trips);
}
function toggle(set, id) {
  if (set.has(id)) set.delete(id);
  else set.add(id);
}
function eligible(set = selected, only = unvisited) {
  return ids.filter((id) => set.has(id) && (!only || !visited.has(id)));
}
// Reject the incomplete final block so each eligible index has equally many draws.
function choose(pool, random = () => crypto.getRandomValues(new Uint32Array(1))[0]) {
  if (!pool.length) return null;
  const ceiling = 2 ** 32 - (2 ** 32 % pool.length);
  let value;
  do {
    value = random();
  } while (value >= ceiling);
  return pool[value % pool.length];
}
// Interior points of the main land masses in the SVG viewBox.
const points = {
  okinawa: [294, 229],
  kagoshima: [101, 896],
  miyazaki: [140, 890],
  oita: [160, 823],
  kumamoto: [120, 865],
  nagasaki: [66, 802],
  saga: [79, 803],
  fukuoka: [119, 785],
  kochi: [238, 823],
  ehime: [224, 800],
  kagawa: [294, 756],
  tokushima: [314, 777],
  yamaguchi: [150, 748],
  hiroshima: [232, 727],
  okayama: [287, 710],
  shimane: [222, 704],
  tottori: [314, 679],
  wakayama: [367, 773],
  nara: [396, 765],
  hyogo: [348, 707],
  osaka: [375, 745],
  kyoto: [371, 688],
  shiga: [409, 707],
  mie: [422, 729],
  aichi: [460, 704],
  shizuoka: [512, 714],
  gifu: [459, 658],
  nagano: [513, 631],
  yamanashi: [539, 668],
  fukui: [422, 644],
  ishikawa: [438, 627],
  toyama: [463, 606],
  niigata: [553, 563],
  kanagawa: [572, 683],
  tokyo: [567, 656],
  chiba: [619, 689],
  saitama: [579, 641],
  gunma: [563, 610],
  tochigi: [601, 597],
  ibaraki: [623, 634],
  fukushima: [635, 549],
  yamagata: [616, 475],
  akita: [627, 383],
  miyagi: [656, 475],
  iwate: [676, 419],
  aomori: [638, 337],
  hokkaido: [729, 154],
};
