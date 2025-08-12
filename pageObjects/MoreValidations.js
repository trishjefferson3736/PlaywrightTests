const {test, expect} = require('@playwright/test');


class MoreValidations
{

    constructor(page)
    {
        this.page = page;
    
        this.displayedText = page.locator("#displayed-text");
        this.hideText =  page.locator("#hide-textbox");
        this.confirmBtn =  page.locator("#confirmbtn");
        this.mouseOver =  page.locator("#mousehover");
    }


    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    }




}
module.exports = {MoreValidations};