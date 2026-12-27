// Confirmed by hull ID in Booking Manager and by operator, model and name at
// https://vernicosyachts.com/crewed-yacht/{wish,atrato,dream}/, 2026-12-16.
// Seasonal guides only. No dated quotes, deposits or availability inferred.
import pilot from "./athens-alimos-pilot.json" with {type:"json"};
const fleet = [
  {
    id: "7503412530000106096",
    name: "Wish",
    slug: "alfamarine-90-wish",
    model: "Alfamarine 90",
    length: "27,2",
    guests: 10,
    crew: 5,
    refit: 2025,
    speed: 18,
    rates: [30000, 32000, 35000],
    intro:
      "Для большой семьи или компании друзей. На флайбридже можно вместе пообедать с видом на залив, а в корме удобно собраться перед купанием.",
    cabin:
      "Четыре гостевые каюты на десять человек. В главной каюте большая двуспальная кровать king-size. На борту четыре санузла, кондиционер и Wi-Fi.",
    water:
      "Для тихой бухты есть каяк, две SUP-доски и маски с трубками. Для активного отдыха — гидроцикл, две подводные буксировочные машины, вейкборд и водные лыжи. На берег доставит тендер длиной 4,2 м.",
  },
  {
    id: "7503482390000106096",
    name: "Atrato",
    slug: "arno-leopard-27-atrato",
    model: "Arno Leopard 27",
    length: "27",
    guests: 10,
    crew: 4,
    refit: 2026,
    speed: 26,
    rates: [26500, 29000],
    intro:
      "Для тех, кто хочет посмотреть несколько островов за неделю. На открытой палубе есть место для солнечных ванн и ужина всей компанией.",
    cabin:
      "Десять гостей размещаются в четырёх каютах. Если едете несколькими семьями, запросите схему основных и дополнительных мест.",
    water:
      "На якорной стоянке можно взять SUP, маски и ласты. Есть водные лыжи и надувные круги. Для высадки на берег предусмотрен четырёхметровый тендер.",
  },
  {
    id: "7503534190000106096",
    name: "Dream",
    slug: "arno-leopard-27-dream",
    model: "Arno Leopard 27",
    length: "26,6",
    guests: 9,
    crew: null,
    refit: 2025,
    speed: 20,
    rates: [37000, 42000],
    intro:
      "Для активной недели на воде. Утром можно выйти на SUP, днём исследовать остров на электровелосипеде, а закат встретить на флайбридже.",
    cabin:
      "Четыре каюты для девяти гостей, включая VIP-каюту и дополнительное откидное место. Есть кондиционер, Wi-Fi и тренажёрный зал.",
    water:
      "Гидроцикл, два подводных буксировщика, SUP и вейкборд. На берег можно взять электровелосипеды.",
  },
  // https://www.istionluxuryyachts.com/fleet/motor-yachts/sea-ya
  {
    id: "7436501220000103842",
    name: "Sea Ya",
    slug: "azimut-66-sea-ya",
    model: "Azimut 66",
    length: "20,3",
    guests: 6,
    crew: 3,
    cabins: 3,
    operator: "Istion Luxury Yachts",
    refit: 2024,
    speed: 24,
    rates: [24000, 28000],
    seasons: ["С сентября по июнь", "Июль и август"],
    intro:
      "Моторная яхта для шести гостей. На флайбридже можно пообедать под выдвижным тентом. Стабилизаторы работают на ходу и на якоре.",
    cabin:
      "В главной и VIP-каютах стоят двуспальные кровати, в третьей — две отдельные. У каждой каюты свой санузел. На борту работают капитан, матрос и повар-стюард.",
    water:
      "С купальной платформы удобно спускаться в воду. На борту две SUP-доски, подводный буксировщик, маски и трубки, снасти для рыбалки и надувной круг. Для высадки на берег есть тендер.",
  },
];
export const crewed = fleet.map((y) => ({
  ...y,
  cabins: y.cabins ?? 4,
  operator: y.operator ?? "Vernicos Yachts",
  href: "/ru/yacht-charter/greece/" + y.slug + "/",
  photos: pilot.public_yacht_images
    .filter((i) => i.source_id === y.id)
    .map((i) => i.r2_url)
    .filter((url, i, urls) => urls.indexOf(url) === i),
}));
