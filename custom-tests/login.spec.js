import {test,expect} from "@playwright/test"


test('Login Test' , async({page})=>{
          await page.goto("https://practicetestautomation.com/practice-test-login/");

          await page.locator("#username").fill("student");
          await page.locator("#password").fill("Password123");
          await page.locator("#submit").click();

          await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");

          await page.screenshot({path : 'screenshot.png'});
          page.close();
});