import { chromium } from "playwright";
import assert from "node:assert/strict";
const origin = process.env.YACHT_TEST_ORIGIN || "http://127.0.0.1:45913";
const browser = await chromium.launch({channel:"chrome"});
try {
  for (const width of [390,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(12000);
    await page.goto(origin+"/ru/yachts/7621691290000108736/",{waitUntil:"domcontentloaded"});
    const cookie=page.getByRole("button",{name:/Отклонить все|Только необходимые|Отказаться от всех/}).first();
    await cookie.waitFor({state:"visible",timeout:1400}).catch(()=>{});
    if(await cookie.isVisible())await cookie.evaluate(b=>b.click());
    assert.equal(await page.locator("body").evaluate(b=>b.scrollWidth<=innerWidth),true);
    assert.equal(await page.locator("#base").getByText(/вид с парома/).count(),0);
    assert.doesNotMatch(await page.locator(".booking-note summary").innerText(),/Booking Manager/);
    assert.match(await page.locator(".booking-note").textContent(),/Booking Manager/);
    await page.locator(".enlarge").click();
    const viewer=page.locator(".photo-view[open]");
    await viewer.locator("[data-next]").click();
    assert.match(await viewer.locator(".tools span").innerText(),/^2 /);
    await viewer.locator("[data-scale]").click();
    assert(await viewer.locator(".canvas").evaluate(c=>c.scrollWidth>c.clientWidth));
    await page.keyboard.press("ArrowLeft");
    assert.match(await viewer.locator(".tools span").innerText(),/^1 /);
    await viewer.locator(".rail button").nth(1).click();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("[data-gallery-thumb]").nth(1).getAttribute("aria-current"),"true");
    assert(await page.locator("#equipment svg").count()>=3);
    await page.locator("#equipment summary").first().click();
    assert(await page.locator("#equipment details[open] li").first().isVisible());
    await page.locator("[data-enquire]:enabled").first().click();
    const f=page.locator("dialog[open] [data-order-boat]");
    const start=f.locator('[name="start"]'), go=f.locator("[data-go]");
    await start.selectOption("");
    assert.match(await go.innerText(),/Выбрать дату/);
    assert(await f.locator("[data-date-help]").isVisible());
    await go.click();
    assert(await start.evaluate(el=>el===document.activeElement));
    await start.selectOption("2027-04-10");
    assert.match(await go.innerText(),/Контакты/);
    await go.click();
    assert(await f.locator("[name=phone]").isVisible());
    console.log(width,"gallery, equipment, terms, date guidance, contacts OK");
    await page.close();
  }
} finally { await browser.close(); }
