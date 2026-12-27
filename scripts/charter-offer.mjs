import { describe, breakdown, issue } from "./offer-choice.mjs";
import { documentHTML } from "./offer-document.mjs";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { chromium } from "playwright";
import { proposals } from "../src/lib/charter/preview.js";
import {
  days,
  feesFor,
  euro,
  short,
  zeusId,
} from "../src/lib/charter/fleet.mjs";
import { plusWeeks } from "../src/lib/charter/zeus-quote.mjs";

const json = (path) =>
  JSON.parse(readFileSync("dist/charter/" + path + ".json", "utf8"));
const region = "Афины и Саронический залив";
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const site = "https://navi.training";
export function calculate(data, crew) {
  const { start, weeks, guests, type, tier, ids, consent, name, email, plan } =
    data;
  if (
    start <= new Date().toISOString().slice(0, 10) ||
    !days.includes(start) ||
    ![1, 2].includes(weeks) ||
    !Number.isInteger(guests) ||
    guests < 1 ||
    guests > 12 ||
    !["", "Catamaran", "Sailing boat"].includes(type) ||
    ![
      "Купание и бухты",
      "Города и таверны",
      "Активный отдых",
      "Семейный отдых",
    ].includes(plan) ||
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 70 ||
    typeof email !== "string" ||
    email.length > 200 ||
    !/^[-+.\w]+@[\w.-]+\.[a-z]{2,}$/i.test(email) ||
    consent !== true
  )
    throw Error("Invalid request");
  const { boats, deals, region: area } = json("packs/v1-2027/saronic-gulf");
  if (area !== region) throw Error("Region mismatch");
  const choice = proposals(boats, deals, crew, {
    start,
    weeks,
    guests,
    type,
  }).find((c) => c.label === tier);
  if (
    choice?.picks.length !== 3 ||
    JSON.stringify(ids) !==
      JSON.stringify(choice.picks.map((x) => x.b?.id || x.id))
  )
    throw Error("Recalculate");
  const end = plusWeeks(start, weeks);
  const rows = choice.picks.map((q) =>
    describe(
      q,
      q.b && q.b.id !== zeusId
        ? json("fleet/profiles/" + q.b.id.slice(0, 2))[q.b.id].info
        : null,
      data,
    ),
  );
  return {
    rows,
    dates: short(start) + " — " + short(end) + " " + end.slice(0, 4),
    tier,
    guests,
    plan,
    region,
    name: name.trim().split(/\s+/)[0],
    type:
      tier === "Эксклюзив"
        ? "Яхта с экипажем"
        : type === "Catamaran"
          ? "Катамаран"
          : type === "Sailing boat"
            ? "Парусная яхта"
            : "Любой тип яхты",
    expires: new Date(
      Math.min(Date.now() + 604800000, Date.parse(start)),
    ).toLocaleDateString("ru-RU"),
  };
}
export async function makePDF(offer, linkRoot = site) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.route("**/*", async (route) => {
      const u = new URL(route.request().url());
      if (
        u.origin === "https://pub-c14094474319495887321b74b5186100.r2.dev" &&
        route.request().resourceType() === "image"
      ) {
        try {
          const source = await route.fetch({ timeout: 8000, maxRedirects: 0 });
          if (!source.ok()) return route.abort();
          const body = await sharp(await source.body())
            .rotate()
            .resize(630, 480, { fit: "cover" })
            .jpeg({ quality: 82 })
            .toBuffer();
          return route.fulfill({ body, contentType: "image/jpeg" });
        } catch {
          return route.abort();
        }
      }
      if (u.pathname === "/charter/zeus/4.webp")
        return route.fulfill({ path: "dist/charter/zeus/4.webp" });
      return route.abort();
    });
    await page.setContent(documentHTML(offer), { timeout: 22000 });
    await page.evaluate(() => {
      for (const section of document.querySelectorAll("section")) {
        const foot = section.querySelector("footer");
        const prev = foot.previousElementSibling;
        const height = foot.offsetTop - 14;
        if (prev.offsetTop + prev.offsetHeight > height) {
          const box = document.createElement("main");
          while (section.firstElementChild !== foot)
            box.append(section.firstElementChild);
          section.prepend(box);
          const scale = (height - 38) / box.offsetHeight;
          box.style.zoom = String(scale);
        }
      }
    });
    return await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
  } finally {
    await browser.close();
  }
}
export async function prepareOffer(data, crew, deliver, linkRoot = site) {
  const offer = calculate(data, crew);
  for (const row of offer.rows) {
    row.url = linkRoot + "/ru/charter-offer/#" + issue(row, data, offer.dates);
    const first = breakdown(row, data).pay[1][1];
    row.first =
      first === "Аванс по счёту"
        ? "Сейчас 0 €. Размер аванса уточним по счёту оператора."
        : row.crew
          ? "Аванс и бюджет на расходы согласуем с оператором."
          : "После подтверждения · " + first;
  }
  const pdf = await makePDF(offer, linkRoot);
  const message = {
    to: [data.email],
    subject: "Три яхты · " + offer.dates + " · Navi.training",
    text:
      "Здравствуйте, " +
      data.name.trim() +
      "!\n\nВо вложении три варианта для поездки по Сароническому заливу. Нажмите «Забронировать» на странице выбранной яхты. По персональной ссылке можно уточнить состав услуг и направить запрос на проверку.",
    attachments: [{ filename: "Navi.pdf", content: pdf.toString("base64") }],
  };
  if (deliver) await deliver(message);
  return { pdf, message };
}
// Only a trusted backend may inject this transport after consent and abuse checks.
export function emailTransport({ key, from }) {
  if (!key || !from) throw Error("Mail provider unavailable");
  return async (message) => {
    const body = JSON.stringify({ ...message, from });
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + key,
        "Idempotency-Key": createHash("sha256")
          .update(
            JSON.stringify([
              from,
              message.to,
              message.subject,
              message.text,
              message.attachments[0].content,
            ]),
          )
          .digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok || !(await response.json()).id)
      throw Error("Mail not accepted");
  };
}
