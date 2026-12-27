// Run against the local 2027 charter preview. Never create an order or send a lead.
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const origin = process.env.YACHT_TEST_ORIGIN || "http://127.0.0.1:4378";
const boat = origin + "/ru/yachts/10544580656201019/";
const day = "2027-04-10";
const browser =
  process.env.BROWSER === "webkit"
    ? await webkit.launch()
    : await chromium.launch({ channel: "chromium" });
try {
  for (const width of [1440, 1024, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" && !m.text().includes("resource"))
        errors.push(m.text());
    });
    await page.route("**/*", (route) => {
      const request = route.request();
      if (!request.url().startsWith(origin + "/")) return route.abort();
      if (
        request.method() !== "GET" ||
        request.url().startsWith(origin + "/api/")
      ) {
        errors.push(request.method() + " " + request.url());
        return route.abort();
      }
      return route.continue();
    });
    const first = (s) => page.locator(s).first();
    const form = page.locator("dialog[open] [data-order-boat]");
    const visit = async (url) => {
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await first("[data-estimate]:not(:empty)").waitFor();
      assert.equal(await first("[data-week-status]").textContent(), "");
    };
    await visit(boat + "#cost");
    assert.equal(await first("[data-depart]").inputValue(), "");
    assert.match(
      await first("[data-estimate]").innerText(),
      /€ – .*€ за неделю/,
    );
    assert(await first("details.vextras[open]").isVisible());
    await first("#cost [data-open-order]").click();
    await form.waitFor();
    assert(await form.locator("[data-go]").isDisabled());
    await page.keyboard.press("Escape");
    await form.waitFor({ state: "hidden" });
    await first('[data-saturday="' + day + '"] button').click();
    await form.waitFor();
    assert.equal(await form.locator('[name="start"]').inputValue(), day);
    assert.match(await form.locator("[data-invoice]").innerText(), /3\s240 €/);
    await form.locator('[name="weeks"]').selectOption("2");
    assert(await form.locator("[data-go]").isEnabled());
    await form.locator('[name="weeks"]').selectOption("1");
    assert(await form.locator("[data-go]").isEnabled());
    assert(
      await first(".service-modal__card").evaluate(
        (e) => e.scrollWidth <= e.clientWidth,
      ),
    );
    await first("[data-close-service-form]").click();
    await form.waitFor({ state: "hidden" });
    assert.equal(new URL(page.url()).pathname, new URL(boat).pathname);
    for (const select of await page.locator("[data-depart]").all())
      assert.equal(await select.inputValue(), day);
    assert.equal(
      await page.locator('[data-saturday="2027-05-15"] button').count(),
      0,
    );
    assert.equal(await page.locator("[data-alternatives] a").count(), 3);
    const link = first("[data-alternatives] a");
    const url = new URL(await link.getAttribute("href"), origin);
    assert.equal(url.searchParams.get("departure"), "13");
    assert.equal(url.searchParams.get("s"), day);
    await link.click();
    await page.waitForURL(url.href);
    await first("[data-estimate]:not(:empty)").waitFor();
    assert.equal(await first("[data-depart]").inputValue(), day);
    await first("[data-primary]").click();
    await form.waitFor();
    await page.keyboard.press("Escape");
    await form.waitFor({ state: "hidden" });

    await visit(boat);
    assert.equal(await first("[data-depart]").inputValue(), day);
    await visit(boat + "?s=2027-05-15");
    assert(await first("[data-primary]").isDisabled());
    await first("#cost [data-depart]").selectOption("2027-07-03");
    await first("#cost [data-duration]").selectOption("2");
    assert.equal(await first("[data-duration]").inputValue(), "2");
    assert(await first("[data-primary]").isEnabled());
    await first("[data-primary]").click();
    await form.waitFor();
    assert.equal(await form.locator('[name="weeks"]').inputValue(), "2");
    await form.locator('[name="crew"]').selectOption("hire");
    assert.match(await form.locator("[data-invoice]").innerText(), /Шкипер/);
    await form.locator("[data-go]").click();
    await form.locator('[name="name"]').fill("Test");
    await form.locator('[name="email"]').fill("test@example.invalid");
    await form.locator('[name="phone"]').fill("+33100000000");
    await form.locator('[name="consent"]').check();
    await form.locator("[data-go]").click();
    await form.locator('[value="hold"]').check();
    assert.match(await form.locator("[data-payment]").innerText(), /20 €/);
    await page.keyboard.press("Escape");
    await form.waitFor({ state: "hidden" });
    await visit(boat);
    assert.equal(await first("[data-duration]").inputValue(), "2");
    assert.equal(await first("[data-depart]").inputValue(), "2027-07-03");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
