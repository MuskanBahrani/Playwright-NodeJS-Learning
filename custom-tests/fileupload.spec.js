import{test,expect} from "@playwright/test"

test.use({
          actionTimeout:10000
})


test('File Upload' , async({page})=> {
          await page.goto("https://demoqa.com/upload-download");

          await page.locator("#uploadFile").setInputFiles("screenshot.png");


          await page.waitForTimeout(5000);
})