import { chromium } from "playwright";
import assert from "node:assert/strict";
const origin = process.env.YACHT_TEST_ORIGIN || "http://127.0.0.1:45913";
const browser = await chromium.launch({channel:"chrome"});
try {
  for (const width of [390,1440]) {
    const page=await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(12000);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message.slice(0,120)));
    const local=origin.includes("127.0.0.1");
    if(local) await page.route("**/api/phone-country",r=>r.fulfill({json:{country:"FR"}}));
    await page.goto(origin+"/ru/yachts/10022081340500241/",{waitUntil:"domcontentloaded"});
    const cookie=page.getByRole("button",{name:/Отклонить все|Только необходимые|Отказаться от всех/}).first();
    await cookie.waitFor({state:"visible",timeout:1700}).catch(()=>{});
    if(await cookie.isVisible())await cookie.evaluate(b=>b.click());
    const faq=page.locator("[data-trip-question]");
    await faq.first().scrollIntoViewIfNeeded();
    await page.locator("[data-trip-question][open]").first().waitFor();
    assert.doesNotMatch(await faq.filter({hasText:"Где забрать яхту?"}).innerText(),/Оператор —/);
    await page.locator('[data-season="2028"]').click();
    assert(!await page.locator('[data-season-panel="2027"]').isVisible());
    assert.equal(await page.locator('[data-season-panel="2028"] .weeks>div').count(),53);
    await page.locator('[data-next-date="2028-01-01"]').click();
    const f=page.locator("dialog[open] [data-order-boat]");
    assert.equal(await f.locator("[name=start]").inputValue(),"2028-01-01");
    await f.locator("[name=weeks]").selectOption("2");
    assert.match((await f.locator("[data-invoice]").innerText()).replace(/\s/g,""),/8460€/);
    assert(await f.locator("[value=hold]").isDisabled());
    await f.locator("[data-go]").click();
    const code=f.locator("[name=phoneRegion]");
    if(local) await page.waitForFunction(()=>document.querySelector("dialog[open] [name=phoneRegion]").value==="FR");
    await code.selectOption("IT");
    assert.equal(await code.inputValue(),"IT");
    assert.equal(await f.locator(".consent span").evaluate(el=>getComputedStyle(el).fontSize),"13px");
    await page.keyboard.press("Escape");
    await page.locator('[data-next-date="2028-01-08"]').click();
    assert.equal(await f.locator("[name=start]").inputValue(),"2028-01-08");
    await page.keyboard.press("Escape");
    await page.locator('[data-season="2027"]').click();
    assert.deepEqual(errors,[]);
    assert(await page.locator('[data-season-panel="2027"]').isVisible());
    assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth));
    console.log(width,"year change, FAQ, two weeks, country override, consent OK");
    await page.close();
  }
} finally { await browser.close(); }
