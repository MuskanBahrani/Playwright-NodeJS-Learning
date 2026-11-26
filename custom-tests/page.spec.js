import {test,expect} from "@playwright/test"


test('Multiple pages' , async({ browser})=> {

          const browserContext = await browser.newContext();

          const page1 = await browserContext.newPage();
          await page1.goto("https://www.amazon.in");

          const page2 = await browserContext.newPage();
          await page2.goto("https://www.flipkart.com");

          await page1.close();
          await page2.close();
})