import {test,expect} from "@playwright/test"


test('Mouse Actions' , async({page})=> {

          await page.goto("https://vinothqaacademy.com/mouse-event/");

          await page.locator("button#doubleBtn").dblclick();

          await page.locator("#rightBtn").click({ button: 'right' });


         await page.locator("#dragItem").dragTo(page.locator("#dropZone"))


          await page.waitForTimeout(10000);
});