const {test, expect, request} = require('@playwright/test');
//const {APIUtils} = require('./utils/APIUtils');
const loginPayLoad = {userEmail:"anshika@gmail.com",userPassword:"Iamking@000"};

const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6581ca399fd99c85e8ee7f45"}]};
const fakePayLoadOrders = {data:[],message:"No Orders"};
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
    

test.afterEach( ()=>
{
      
    
              
});

test('Place the order', async ({page})=>
{
  //no longer needed because we do this in the Beforeall
  //const apiUtils = new APIUtils(apiContext);
  //const orderId = createOrder(orderPayLoad);
  
  page.addInitScript(value => {

    window.localStorage.setItem('token',value);
  }, response.token);
  await page.goto("https://rahulshettyacademy.com/client/");

  page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
  async route=>
  {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePayLoadOrders); //convert javascript object to json object
      route.fulfill( //give response to browser
      {
        response,
        body,
      }
    )
      //intercepting response - API response->{playwright fake response}->browser
  }
  )
  await page.waitForLoadState('networkidle');

  await page.locator("button[routerlink*='myorders']").click();
  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

  //await page.locator("tbody").waitFor();
 //https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6661cd46ae2afd4c0bf44240
 console.log(await page.locator(".mt-4").textContent());
  

  
});