import {test,expect} from "@playwright/test"


test('Select dropdown' , async({page}) => {

          await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_select");

          const demoFrame = page.frameLocator("#iframeResult");

          const carDropDown = await demoFrame.locator("select#cars");

          await carDropDown.selectOption("Opel")

          const allValues = await carDropDown.locator("option").allTextContents();

          console.log(allValues);

          await page.waitForTimeout(5000);
})