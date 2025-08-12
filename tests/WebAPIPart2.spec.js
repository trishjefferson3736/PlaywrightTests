//log in once from UI --> json file use playwright to store login info in a json file and inject that into the browser
//test login, cart,order, order details,orderhistoryconst 
const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{
    const email = "trish_jefferson@verizon.net";
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const userName = page.locator('#userEmail');
    const userPassword = page.locator('#userPassword');
    const logIn = page.locator('#login');
    //const products = page.locator('#products');
    //step 2 - enter username
    //use css ir xpath use fill to enter text into field
    await userName.fill(email);
    await userPassword.fill("Dyk4Hdr$WxATb9H7g9KZ")
    //step 3 - click
    await logIn.click();
    //wait for page contents to load until network is idle- may be flakey
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});//injecting data to behave like logged in user

})


test('dynamically find product test', async ({})=>
{
            //find element by text in this test
           
            //const context = await browser.newContext(); 
            // add page to the statement above and then don't need the context or page lines below; page //is global variable
            //const page = await context.newPage();
      
  
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");  

   /* await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());
    const userName = page.locator('#userEmail');
    const userPassword = page.locator('#userPassword');
    const logIn = page.locator('#login');
   
    //const products = page.locator('#products');
    //step 2 - enter username
    //use css ir xpath use fill to enter text into field
    await userName.fill(email);
    await userPassword.fill("Dyk4Hdr$WxATb9H7g9KZ")
    //step 3 - click
    await logIn.click();
    //wait for page contents to load until network is idle- may be flakey
    await page.waitForLoadState('networkidle');
           //or use - this didn'y work for me:
          // await page.locator(".card-body").waitFor();
           // console.log(await page.locator("[style*='block']").textContent);
    //await products.isVisible()*/
        
    //now verify that page loads by finding element
    //how to handle drop downs and select the item that you want
    const titles =  await page.locator(".card-body b").allTextContents();
    console.log(titles);  
    const count = await products.count(); 
    console.log(count);
  //  await page.pause();
    for (let i = 0; i < count; ++i) 
    {
    if (await products.nth(i).locator("b").textContent() === productName) 
    {
        console.log(productName)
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

test('Test case 2', async ()=>
{
    const email = "";
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");  
    const titles =  await page.locator(".card-body b").allTextContents();
    console.log(titles);  
}    
    
    
)