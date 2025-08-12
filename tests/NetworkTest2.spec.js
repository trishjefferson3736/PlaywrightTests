const { test,expect } = require('@playwright/test');

test('Security Test request intercept', async (page)=>
{
  await page.goto("https://rahulshettyacademy.com/client");
  console.log(await page.title());
  const userName = page.locator('#userEmail');
  const userPassword = page.locator('#userPassword');
  const logIn = page.locator('#login');
  const products = page.locator('#products');
  //step 2 - enter username
  //use css ir xpath use fill to enter text into field
  await userName.fill("trish_jefferson@verizon.net");
  await userPassword.fill("Dyk4Hdr$WxATb9H7g9KZ")
  //step 3 - click
  await logIn.click();
  //wait for page contents to load until network is idle- may be flakey
  await page.waitForLoadState('networkidle');
 //or use - this didn'y work for me:
  await page.locator(".card-body b").first().waitFor();
  //mocking the request call
  await page.locator("button[routerlink*='myorders']").click();
  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' })) //passing in a url that has an id that does not belong to logged in user
  await page.locator("button:has-text('View')").first().click();
  await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");

  
  

  
})