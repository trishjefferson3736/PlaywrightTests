const {test, expect} = require('@playwright/test');
const { captureRejectionSymbol } = require('events');
const { Calendar} = require('../pageObjects/Calendar'); //adding a reference/importing the class
//

//syntax to define a test
test("Playwright Calendar test",async({page})=>
{
    const monthNumber ="6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber,date,year];

    const newCalendar = new Calendar(page);
    await newCalendar.goTo();
    //await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await newCalendar.datePicker.click();


    await newCalendar.clickNavLabel()
    await newCalendar.clickNavLabel()

   
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click()
    //now select date
    await page.locator("//abbr[text()='"+date+"']").click();
    const inputs =page.locator(".react-date-picker__inputGroup input");
    for (let index = 0; index <inputs.length; index++)
    {
        const value = inputs[index].getAttribute("value");
        expect(value).toEqual(expectedList(index));

    }
            
});
    