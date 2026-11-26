import {test,expect} from "@playwright/test"


test('Hover action' , async({page})=>{
          await page.goto("https://www.bigbasket.com/")

          await page.locator("//span[text()='Shop by']").last().click();

          await page.locator("//a[text()='Electronics']").last().hover();

         await page.locator("//a[text()='Fashion']").last().hover();

         await page.locator("//a[text()='Food Court']").last().hover();

         await page.locator("//a[text()='Pharmacy & Wellness']").last().hover();

          await page.waitForTimeout(5000);


})