const {When, Then,Given} = require('@cucumber/cucumber') //reference to cucumber
const {POManager} = require('../pageObjects/POManager');  //use this class because it contains the other pages
//const {test, expect,playwright} = require('@playwright/test');
const {test, expect,playwright} = require('@playwright/test');

Given('a login to Ecommerce application with {username} and {password}', async function (string, string2) {
    // Write code here that turns the phrase above into concrete actions
   
    //const playwright,chromium,launch();
    const context = await browser.newContext(); 
        // add page to the statement above and then don't need the context or page lines below; page //is global variable
    const page = await context.newPage();
    
    const poManager = new POManager(page); 
    const products = page.locator(".card-body");
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
  });

  When('Add {string} to Cart', function (string) {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
  });

  Then('Verify {string} is displayed in the cart', function (string) {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
  });
  When('Enter valid details and place the order', function () {
        // Write code here that turns the phrase above into concrete actions
        return 'pending';   
  });     
  Then('Verify order is present in history', function () {
            // Write code here that turns the phrase above into concrete actions
            return 'pending';
  });
  