const {test, expect} = require('@playwright/test');


class Calendar 
{

    constructor(page)
    {
        this.page = page;
    
        this.displayedText = page.locator("#displayed-text");
        this.hideText =  page.locator("#hide-textbox");
        this.confirmBtn =  page.locator("#confirmbtn");
        this.mouseOver =  page.locator("#mousehover");
        this.datePicker = page.locator(".react-date-picker__inputGroup");
        this.navLabel = page.locator(".react-calendar__navigation__label");
    }


    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    }

    async clickNavLabel()
    {
        
        await this.navLabel.click()
    }




}
module.exports = {Calendar};