const {test, expect} = require('@playwright/test');
const { captureRejectionSymbol } = require('events');
const {MoreValidations} = require('../pageObjects/MoreValidations');

//

//syntax to define a test
test("Popup Validations",async({page})=>
{
    
    //load web  
   
    const moreValidations = new MoreValidations(page);
    await moreValidations.goTo();
    //await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await expect(page.locator("#displayed-text")).toBeVisible();
    await expect(moreValidations.displayedText).toBeVisible();
    //now click on the hide button
    moreValidations.hideText.click();
    //await page.locator("#hide-textbox").click();
    await expect ((moreValidations.displayedText)).toBeHidden();
   // await expect(page.locator("#displayed-text")).toBeHidden();
    await page.pause();
    //how to handle java pop-up - how to accept or dismiss
    page.on('dialog',dialog => dialog.accept()); //listener to handle pop-ups
    //await page.locator("#confirmbtn").click() //handling of dialog is automatic; doesn't need to be after clicking the 
    await moreValidations.confirmBtn.click();
    await moreValidations.mouseOver.hover();
    //await page.locator("#mousehover").hover();
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click(); //focus only on visible elements
    //validation
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
    
            
})

test("Screenshot & Visual Comparison",async({page})=>
{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  
   //await expect(page.locator("#displayed-text")).toBeVisible();
   await expect(moreValidations.displayedText).toBeVisible();
   await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'}); //screenshot of page element
   //now click on the hide button
   await page.locator("#hide-textbox").click();
   //verify hidden by capturing screen shot
   await page.screenshot({path: 'screenshot.png'});//capture screenshot of entire page
   await expect(page.locator("#displayed-text")).toBeHidden();
});
//screenshot -store -> screenshot ->visual testing

test.only('visual',async({page})=>
{
  //await page.goto("https://www.flightaware.com/"); //fails because this page has time on it and it keeps changing
  await page.goto("https://google.com/");
  expect(await page.screenshot()).toMatchSnapshot('landing-win32.png');

});  