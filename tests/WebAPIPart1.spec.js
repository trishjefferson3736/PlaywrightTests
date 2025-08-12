const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils');
const loginPayLoad = {userEmail:"anshika@gmail.com",userPassword:"Iamking@000"};
let token;

const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6581ca399fd99c85e8ee7f45"}]};
const productName = 'ZARA COAT 3';

//const products = page.locator(".card-body");  
//let token;  //makes token accessible to all tests
//let orderId; //use let if you aren't assigning a value right away
//do the two things above in one variable
let response;
//syntax to define a function to run before tests(example: login)


test.beforeAll( async()=>
{
    //Login API
    //create context in actual test
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext,loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);
   
})
    

/*test('Client App login', async ({page})=>
{
  page.addInitScript(value => {
    window.localStorage.setItem('token',value);
  }, token);
  const email = "";
  //const productName = 'ZARA COAT 3';
  const products = page.locator(".card-body");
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
})*/

test('Place the order', async ({page})=>
{
  //no longer needed because we do this in the Beforeall
  //const apiUtils = new APIUtils(apiContext);
  //const orderId = createOrder(orderPayLoad);
  
  page.addInitScript(value => {

    window.localStorage.setItem('token',value);
}, response.token );
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");


for(let i =0; i<await rows.count(); ++i)
{
  const rowOrderId =await rows.nth(i).locator("th").textContent();
  if (response.orderId.includes(rowOrderId))
  {
      await rows.nth(i).locator("button").first().click();
      break;
  }
}
const orderIdDetails =await page.locator(".col-text").textContent();
//await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();

});

//Verify if order created is showing in history page
// Precondition - create order -