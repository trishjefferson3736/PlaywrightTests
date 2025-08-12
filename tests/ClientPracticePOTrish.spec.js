const {test, expect} = require('@playwright/test');
const { captureRejectionSymbol } = require('events');
//const {LoginPage} = require('../pageObjects/loginPage');
//const {DashboardPage} = require('../pageObjects/DashboardPage');
const {POManager} = require('../pageObjects/POManager');  //use this class because it contains the other pages
//Json->string->js object
const dataSet = JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")));
const {customtest} = require('../utils/test-base');

    //practice
    //page context validating error login
//syntax to define a test
test('Practice login test2', async ({page})=>
    {
        //playwright code NOTE: when using js there is no guarantee that steps will execute in the exact order.  Need to use asyncronous by using the await keyword to specify that code is executed in sequence; need to add async to function to use await keyword
        //fixture called browser; must wrap in {} to have playwright identify it as a fixture
        //use ()=> instead of the word 'function' next to async
        //step 1 - open browser that doesnt' have cookies and pass properties but can inject cookies
        //create variables for fields
       
        //const context = await browser.newContext(); 
        // add page to the statement above and then don't need the context or page lines below; page //is global variable
        //const page = await context.newPage();
        //js file-login js, Dashboard page
        //const userName = "trish_jefferson@verizon.net";
        //const password = "Dyk4Hdr$WxATb9H7g9KZ";
        const productName = 'ZARA COAT 3';
        await page.goto("https://rahulshettyacademy.com/client");
        console.log(await page.title());
        ///const userName = page.locator('#userEmail');
        //const userPassword = page.locator('#userPassword');
        ///const logIn = page.locator('#login');
        const products = page.locator('#products');
        const loginPage = new loginPage(page);
        const dashboardPage = POManager.getDashboardPage();
     
        //step 2 - enter username
        //use css ir xpath use fill to enter text into field
     ///   await userName.fill("trish_jefferson@verizon.net");
    ///    await userPassword.fill("Dyk4Hdr$WxATb9H7g9KZ")
        //step 3 - click
    ///   await logIn.click();
        //wait for page contents to load until network is idle- may be flakey
     ///   await page.waitForLoadState('networkidle');
       await loginPage.goTo();
       await loginPage.validLogin(dataSet.userName,dataSet.password);
      //  await this.page.waitForLoadState('networkidle');
      //  await loginPage.waitForLoadState('networkidle');
    // await page.goto("https://rahulshettyacademy.com/client");
        console.log(await page.title());
       //or use - this didn'y work for me:
      // await page.locator(".card-body").waitFor();
       // console.log(await page.locator("[style*='block']").textContent);
       await products.isVisible()
    
        //now verify that page loads by finding element
        //await cardTitles.textContent();
        const cardTitles =  await page.locator(".card-body").allTextContents();
        console.log(cardTitles);
        
        //console.log(await cardTitles.nth(0).textContent); //get first element
       // const firstItem = await cardTitles.nth(0).textContent;
        //console.log(firstItem);
        //to grab titles of all the cards on the page
        const allTitles = await cardTitles.allTextContents;
       // await cardTitles.allTextContents();
        console.log(allTitles);
        
        
    });

    test('UI Controls', async({page})=>
    {
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        const userName = page.locator('#username');
        const signIn = page.locator('#signInBtn');
        const documentLink = page.locator("[href*='documents-request']");
       // const user = page.locator('#user');
        const dropdown = page.locator("select.form-control"); //using tag and class name here to get item
        //const rbtn = 
        //select an item from dropdown by value
        await dropdown.selectOption("consult");
        await page.locator(".radiotextsty").last().click();
        await page.locator("#okayBtn").click();
        //verify that it has been checked successfully
        console.log(await page.locator(".radiotextsty").last().isChecked());
        await expect(page.locator(".radiotextsty").last()).toBeChecked();
        await page.locator("#terms").click();
        await expect(page.locator("#terms").last()).toBeChecked();
        //now uncheck the checkbox
        await page.locator("#terms").uncheck();
        //verify that it is not checked
        expect(await page.locator("#terms").isChecked()).toBeFalsy();
        //check an attribute value for blinking text using toHaveAttribute
        await expect(documentLink).toHaveAttribute("class","blinkingText"); 
        //pause execution
       // await page.pause();

    });

    test('Child windows handle', async ({browser})=>
    {
        const context = await browser.newContext();  //need to create new browser context to handle new page opened
        const page = await context.newPage();
        //const userName = page.locator('#username');
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const documentLink = page.locator("[href*='documents-request']");
        //create a variable to hold an array of pages
        const [newPage] = await Promise.all([
        //opening a new page 
        context.waitForEvent('page'),  //listen for any new page pending,rejected,fulfilled
        documentLink.click(),
        
        //const page2 = await context.waitForEvent('page');
        //use Promise when you need to execute steps to only go once the next steps are executed.  Use steps to be executed in a Promise
    
        ])
       const text = await newPage.locator(".red").textContent();
       //now get just the email address in the red text
       const arrayText = text.split("@");
       const domain = arrayText[1].split(" ")[0];
       console.log(domain);
       //now go back to the parent page
       await page.locator("#username").type(domain);
       await page.pause();
       console.log(await page.locator("#username").textContent());

    });

    test.only('dynamically find product test', async ({page})=>
    {
            //find element by text in this test
           
            //const context = await browser.newContext(); 
            // add page to the statement above and then don't need the context or page lines below; page //is global variable
            //const page = await context.newPage();
    const poManager = new POManager(page); 
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage(); 
    //const userName = "trish_jefferson@verizon.net";
    //const password = "Dyk4Hdr$WxATb9H7g9KZ";
    //const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");  
    const countryCode = "Ind";
    const countryName =" India";
    //const loginPage = new loginPage(page);
    loginPage.goTo();
    loginPage.validLogin(dataSet.userName,dataSet.password);
   // await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());
   // const userName = page.locator('#userEmail');
    //const userPassword = page.locator('#userPassword');
    //const logIn = page.locator('#login');
   
    //const products = page.locator('#products');
    //step 2 - enter username
    //use css ir xpath use fill to enter text into field
    //await userName.fill(email);
    //await userPassword.fill("Dyk4Hdr$WxATb9H7g9KZ")
    //step 3 - click
    //await logIn.click();
    //wait for page contents to load until network is idle- may be flakey
    //await page.waitForLoadState('networkidle');
           //or use - this didn'y work for me:
          // await page.locator(".card-body").waitFor();
           // console.log(await page.locator("[style*='block']").textContent);
    //await products.isVisible()
        
    //now verify that page loads by finding element
    //how to handle drop downs and select the item that you want
    const titles =  await page.locator(".card-body b").allTextContents();
    console.log(titles);  
    const count = await products.count(); 
    console.log(count);
 
    for (let i = 0; i < count; ++i) 
    {
    if (await products.nth(i).locator("b").textContent() === dataSet.productName) 
    {
        console.log(dataSet.productName)
        //add to cart
        await products.nth(i).locator("text= Add To Cart").click();
        break;
     }
    }
          
    await page.locator("[routerlink*='cart']").click();
    //await page.pause(); //use this to stop the test and see where you are
    //wait for list of items to display before checking for visible
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('zara coat 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    /***** this goes in the method*/
    await page.locator("[placeholder*='Country']").pressSequentially("Ind",{delay:100});//this allows to enter letters 1 by 1 to drop down opens
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0;i<optionsCount;i++ )
    {
       const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " India")
        {
            //click on that option whose text matches
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    /**** */
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order.");
    //.em-spacer-1 .ng-star-inserted
    const orderId = await(page.locator(".em-spacer-1 .ng-star-inserted")).textContent();
    console.log(orderId);
    //now verify that the order is displayed in the list of orders
    await page.locator(".fa.fa-handshake-o").click(); //click on the orders button
    //now find the orders column
    const numOrders = await page.locator(".table .tr:nth-child(i)").count();  // tr:nth-child(2) th:nth-child(1)
    console.log(numOrders);
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    //now loop through the list to find the order id
    for(let i=0;i<await rows.count();i++ )
    {
        //const rows = await page.locator(".tbody .tr:nth-child(i)").textContent();
       
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            //click the view button for the order
            await rows.nth(i).locator("button").first.click();
            break;
        }

    //now check that the order id is correct
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    }
    




            
    });
      


for(const data of dataSet)
{
    //test(`@Webs Client App login for ${data.productName}`, async ({page})=>
    test(`@revised Webs Client App login for ${data.productName}`, async ({page})=>
    {
        const poManager = new POManager(page); 
        const loginPage = poManager.getLoginPage();
        const dashboardPage = poManager.getDashboardPage();
    
       
        //const userName = "trish_jefferson@verizon.net";
        //const password = "Dyk4Hdr$WxATb9H7g9KZ";
        //const productName = 'ZARA COAT 3';
        
        const products = page.locator(".card-body");
        //const loginPage = new LoginPage(page);  
        //get page objects from class 
        
       
        //step 2 - enter username
        //use css or xpath use fill to enter text into field
        await loginPage.goTo();
        await loginPage.validLogin(dataSet.userName,dataSet.password);
    
        //const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProduct(dataSet.productName);
        await dashboardPage.navigateToCart();
    
        const cartPage = poManager.getCartPage();
        await cartPage.VerifyProductIsDisplayed(dataSet.productName);   
            
});
}

customtest(`Trish Client App login`, async ({page,testDataForOrder})=>
{
    const poManager = new POManager(page); 
    const products = page.locator(".card-body");
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
    const dashboardPage = poManager.getDashboardPage();         
    await dashboardPage.searchProduct(testDataForOrder.productName);
    await dashboardPage.navigateToCart();
        
    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();
    
    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind"," India");
    const orderId = ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrderHistoryPage();
    ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();               
});

    