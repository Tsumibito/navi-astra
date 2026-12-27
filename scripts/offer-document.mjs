import { euro } from "../src/lib/charter/fleet.mjs";
const e = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const css = `
@page{size:A4;margin:0}*{box-sizing:border-box}
body{margin:0;color:#063744;font:16px/1.43 Arial}
section{position:relative;width:210mm;height:296.8mm;padding:38px 46px 62px;break-after:page}
section:last-child{break-after:auto}
header,footer,.row,.cta,.price{display:flex;align-items:center;justify-content:space-between;gap:12px}
header{margin-bottom:22px;font-weight:bold;letter-spacing:2px}
header span,small{font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase}
footer{position:absolute;bottom:22px;left:46px;right:46px;border-top:1px solid #a6c4c6;padding-top:10px;font-size:13px}
h1,h2,h3,p{margin:0 0 12px;overflow-wrap:anywhere}
h1,h2{font:40px/1.09 Georgia}
h3{font-size:18px;margin:12px 0 6px}
img{object-fit:cover;background:#d6e5e3;border-radius:14px;width:100%;height:100%;display:block}
.cover{background:#053946;color:white}
.cover h1{font-size:46px;margin:28px 0 16px}
.cover small,.cover header span{color:#ffb452}
.cover p{font-size:18px;line-height:1.55}
.cover>img{height:310px;margin:22px 0}
.cover .row{border-color:#507079}
.row{border-bottom:1px solid #c6d9d8;padding:9px 0}
.row b{text-align:right}
.gallery{display:grid;grid-template-columns:1.7fr 1fr;grid-template-rows:125px 125px;gap:8px;margin:17px 0}
.gallery img:first-child{grid-row:span 2}
.gallery img:only-child{grid-column:span 2}
.gallery img:nth-child(2):last-child{grid-row:span 2}
.two{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:12px;align-items:start}
.two div{min-width:0}
.two p,.two .row{font-size:15px}
.two .row{padding:6px 0}
.two .row b{flex-shrink:0}
.panel{background:#e8f3f1;border-radius:16px;padding:8px 18px 16px}
.price{font-weight:bold;font-size:26px;line-height:1.1;margin:13px 0}
.price span{font-size:14px;max-width:48%}
.muted{font-size:14px;color:#41646b}
a{display:inline-block;color:#053946;text-decoration:none;font-weight:bold;background:#ffb452;border-radius:28px;padding:14px 23px}
.cta{margin-top:20px;font-size:14px}
.cta a{white-space:nowrap;font-size:17px}
.end h1{margin-top:40px}
.end .row{padding:15px 0}
.end .row a{max-width:63%}
.end article{display:grid;grid-template-columns:64px 1fr;align-items:baseline;margin:12px 0}
article em{font:32px Georgia;color:#b34816}
.end .panel{padding:22px;margin-top:28px}
.end .panel p{margin:0}
`;
const row = (a, b) =>
  `<div class="row"><span>${e(a)}</span><b>${e(b)}</b></div>`;
const photo = (url) =>
  `<img src="${e(new URL(url, "https://navi.training").href)}" onerror="this.remove()">`;
const cost = (x) => (x == null ? "уточним" : euro(x));
export function documentHTML(o) {
  const header = (n, label) =>
    `<header>NAVI.TRAINING <span>${e(label)} · 0${n} / 05</span></header>`;
  const footer = `<footer>${e(o.region)}<b>${e(o.dates)}</b></footer>`;
  const names = o.rows.map((x) => x.title.split(" · ").at(-1));
  const route = {
    "Купание и бухты":
      "Оставьте день для купания у Ангистри. На обратном пути можно остановиться на Эгине и поужинать у воды.",
    "Города и таверны":
      "Запланируйте вечер у набережной Пороса и прогулку по улочкам Идры.",
    "Активный отдых":
      "У Ангистри можно провести день на воде. Заранее уточним наличие SUP и снаряжения для плавания.",
    "Семейный отдых":
      "Для отдыха с детьми подойдут короткие переходы между Эгиной, Ангистри и Поросом.",
  }[o.plan];
  const cover = `<section class="cover">${header(1, "Персональное предложение")}
 <h1>${e(o.name)}, здравствуйте!</h1>
 <p>Спасибо, что доверили Navi.training подбор яхты для путешествия по Сароническому заливу. Мы собрали три варианта для вашей компании. На следующих страницах можно сравнить условия и выбрать яхту.</p>
 ${photo(o.rows[0].image)}
 <small>Ваши пожелания</small>
 ${row("Район плавания", o.region)}${row("Даты", o.dates)}${row("Гости", o.guests)}${row("Формат", o.tier + " · " + o.type)}${row("Планы", o.plan)}
 <h3>Идея для маршрута</h3><p>${route}</p>${footer}</section>`;
  const pages = o.rows
    .map((r, i) => {
      const choices = r.extras
        .slice()
        .sort(
          (x, y) => Number(y.name === "Шкипер") - Number(x.name === "Шкипер"),
        )
        .slice(0, 4);
      const other = o.rows.filter((_, k) => k !== i);
      const lowest = !r.crew && r.rent < Math.min(...other.map((b) => b.rent));
      const diff = lowest
        ? "Самая низкая аренда в подборке. Разница с ближайшим вариантом — " +
          euro(Math.min(...other.map((b) => b.rent)) - r.rent) +
          "."
        : r.benefits[0];
      const details = r.crew
        ? `<h3>Каюты</h3><p>${e(r.benefits[0])}</p><h3>На воде</h3><p>${e(r.benefits[1])}</p>`
        : `<h3>Почему стоит рассмотреть</h3><p>${e(diff)}</p><h3>Оснащение</h3><p>${e(r.equipment.slice(0, 9).join(" · "))}</p><h3>Обязательные платежи</h3><p>${e(r.package)}</p>`;
      const price = r.crew
        ? `${row("Сезонный диапазон", euro(r.guide.low) + " – " + euro(r.guide.high))}<p>${e(r.package)}</p>`
        : `${row("Аренда", euro(r.rent))}${r.retail > r.rent ? row("Скидка уже учтена", euro(r.retail - r.rent)) : ""}${row("Обязательные услуги", cost(r.pack))}${row("Депозит отдельно", r.deposit)}
 <h3>Услуги на весь срок</h3>${choices.map((x) => row(x.name, cost(x.cost))).join("") || "Уточним у оператора"}`;
      return `<section>${header(i + 2, o.tier + " · вариант " + (i + 1))}<h2>${e(r.title)}</h2>
 <div>${e(r.location)} · ${e(r.meta)}</div><div class="gallery">${[...new Set([r.image, ...r.photos])].slice(0, 3).map(photo).join("")}</div>
 <p>${e(r.description)}</p><div class="two"><div>${details}</div><div class="panel">
 <div class="price">${e(r.cost)}<span>${r.crew ? "Ориентир за срок" : r.pack == null ? "Только аренда" : "С обязательными услугами"}</span></div>
 ${price}<h3>Первый платёж</h3><p>${e(r.first)}</p></div></div>
 <div class="cta"><div>Проверено ${e(r.checked)}. Перед бронированием заново уточним цену, условия и доступность.</div><a href="${e(r.url)}">Забронировать →</a></div>${footer}</section>`;
    })
    .join("");
  const end = `<section class="end">${header(5, "Следующий шаг")}<h1>${e(o.name)}, какая яхта вам ближе?</h1>
 <p>Откройте расчёт выбранной яхты. Ваши даты и состав группы уже в форме. Добавьте услуги и посмотрите, как изменится сумма.</p>
 ${o.rows.map((r, i) => `<div class="row"><a href="${e(r.url)}">${e(r.title)} →</a><b>${e(r.cost)}</b></div>`).join("")}
 <h2 style="margin-top:34px">Как мы поможем</h2>
 ${[
   [
     "Перепроверим даты и базу",
     "Свяжемся с оператором и проверим, где именно вы получаете и возвращаете лодку на выбранной неделе.",
   ],
   [
     "Разберём счёт до оплаты",
     "Сверим аренду, скидку и обязательные платежи. Покажем, сколько перечислить заранее, что оплачивается на базе и как оформляется депозит.",
   ],
   [
     "Подготовим вас к выходу",
     "Поможем уточнить требования к лицензии или подобрать шкипера. Обсудим маршрут с учётом интересов вашей команды.",
   ],
 ]
   .map(
     ([a, b], i) =>
       `<article><em>0${i + 1}</em><div><h3>${a}</h3><p>${b}</p></div></article>`,
   )
   .join("")}
 <div class="panel"><p>Нужно изменить даты или состав группы? Ответьте на письмо с предложением. Ссылки персональные и действуют до ${e(o.expires)}. Заявка не списывает деньги и не закрепляет яхту до подтверждения.</p></div>${footer}</section>`;
  return (
    '<!doctype html><meta charset="utf-8"><title>Navi.training · Ваше путешествие</title><style>' +
    css +
    "</style>" +
    cover +
    pages +
    end
  );
}
