const {test, expect} = require('@playwright/test');
const { captureRejectionSymbol } = require('events');
//

//syntax to define a test
test('Playwright Special locators', async ({page})=>
{
//use the getByLabel for check boxes and radio buttons not for text fields
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("abc123");
await page.getByRole("button", {name: 'Submit'}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); //can hadd const bool and get isVisible value here and do an expect statement
await page.getByRole("link",{name : "Shop"}).click();
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click(); //using the filter is another way to use getByText; click on button in that card


            
});
    