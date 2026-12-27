import { chromium } from "playwright";
import assert from "node:assert/strict";
const origin = process.env.YACHT_TEST_ORIGIN || "http://127.0.0.1:45913";
const browser = await chromium.launch({channel:"chrome"});
try {
  for (const width of [390,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(12000);
    page.on("pageerror", e=>console.log(e.message.slice(0,120)));
    for (const [id,priced,forced] of [
      ["10717681724605249",true,false],
      ["7621691290000108736",false,false],
      ["1644969730000103366",false,true]
    ]) {
      await page.goto(origin+"/ru/yachts/"+id+"/?s=2027-04-10&weeks=1&g=10",{waitUntil:"domcontentloaded"});
      const cookie=page.getByRole("button",{name:/Отклонить все|Только необходимые|Отказаться от всех/}).first();
      if(await cookie.isVisible())await cookie.evaluate(b=>b.click());
      const btn=page.locator(priced?"[data-open-order]:enabled":"[data-enquire]:enabled").first();
      await btn.click();
      const f=page.locator("dialog[open] [data-order-boat]");
      const guests=f.locator('[name="guests"]'), crew=f.locator('[name="crew"]');
      const capacity=Number(await f.getAttribute("data-limit"));
      assert.equal(await f.locator('[name="start"]').inputValue(),forced?"2027-04":"2027-04-10");
      if(!forced){
        assert.equal(await guests.inputValue(),"10");
        assert.equal(await guests.locator("option").count(),capacity);
        await crew.selectOption("hire");
      }else assert.equal(await crew.locator("option").count(),1);
      assert.equal(await crew.inputValue(),"hire");
      assert.equal(await guests.locator("option").count(),capacity-1);
      assert.equal(await guests.inputValue(),String(Math.min(10,capacity-1)));
      console.log(width,id,await f.locator("[data-capacity]").textContent());
      if(!forced){
        await guests.selectOption("6");
        await crew.selectOption("own");
        assert.equal(await guests.locator("option").count(),capacity);
        assert.equal(await guests.inputValue(),"6");
      }
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await f.locator("[data-go]").click();
      await f.locator('[name="phone"]').waitFor();
      await f.locator("[data-back]").click();
      assert.equal(await guests.inputValue(),forced?String(Math.min(10,capacity-1)):"6");
    }
    await page.close();
  }
}finally{await browser.close()}
