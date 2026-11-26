import {test,expect} from "@playwright/test"


test('Multiple context test', async({browser})=>{

          const browserContext1 = await browser.newContext();
          const page1 = await browserContext1.newPage();

          await page1.goto("https://www.amazon.in");

          const browserContext2 = await browser.newContext();
          const page2 = await browserContext2.newPage();

          await page2.goto("https://www.flipkart.com");

          await browserContext1.close();
          await browserContext2.close();
});