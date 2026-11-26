import {test, expect} from "@playwright/test"

test('Trying locators' ,  async({page})=>{

          await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

          const firstName = await page.locator("id=input-firstname");
          await firstName.fill("Muskan");

          const lastName = await page.locator("id=input-lastname")
          await lastName.fill("Deol");

          const email = await page.getByPlaceholder("E-Mail")
          await email.fill("muskandemo@gmail.com")

          const telephone = await page.locator("//input[@class='form-control' and @name='telephone']")
          await telephone.fill("123456789")

          const password = "muskan123"

          const passwordField = page.locator("#input-password")
          await passwordField.fill(password)


          const confirmPassword = await page.locator("#input-confirm")
          await confirmPassword.fill(password)

          const newsLetterYes = await page.getByText("Yes")
          newsLetterYes.click();

          const newsLetterNo = await page.locator("//input[@value='0']")
          newsLetterNo.click()

          const privacyCheckBox = await page.locator("//input[@type='checkbox']")
          await privacyCheckBox.click()

          const continueButton = await page.locator("//input[@value='Continue']")
          await continueButton.click();


})