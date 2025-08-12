const {test, expect} = require('@playwright/test');
const { captureRejectionSymbol } = require('events');

//use test.only when you want to run a single test at a time
//test.only('Browser Context Playwright test', async ({browser})=>
test('Browser Context Playwright test', async ({browser})=>
    {
        //playwright code NOTE: when using js there is no guarantee that steps will execute in the exact order.  Need to use asyncronous by using the await keyword to specify that code is executed in sequence; need to add async to function to use await keyword
        //fixture called browser; must wrap in {} to have playwright identify it as a fixture
        //use ()=> instead of the word 'function' next to async
        //chrome - plugins/ cookies

        //step 1 - open browser that doesnt' have cookies and pass properties but can inject cookies
        const context = await browser.newContext(); // add page to the statement above and then don't need the context or page lines below; page is global variable
        const page = await context.newPage();
        await page.goto("https://google.com");
        //get title of page and assert
        console.log(await page.title());
       await expect(page).toHaveTitle("Google");

     
        //step 3 - click
    
    });

//syntax to define a test
test('Page Playwright test', async ({page})=>
{
    //playwright code NOTE: when using js there is no guarantee that steps will execute in the exact order.  Need to use asyncronous by using the await keyword to specify that code is executed in sequence; need to add async to function to use await keyword
    //fixture called browser; must wrap in {} to have playwright identify it as a fixture
    //use ()=> instead of the word 'function' next to async
   
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //step 2 - enter username
    //use css ir xpath use fill to enter text into field
    await page.locator('#username').fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning");
    //step 3 - click
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent);
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");

});

//browser context validating error login
//syntax to define a test
test('Browser Context-Validating Error login test', async ({browser})=>
    {
        //playwright code NOTE: when using js there is no guarantee that steps will execute in the exact order.  Need to use asyncronous by using the await keyword to specify that code is executed in sequence; need to add async to function to use await keyword
        //fixture called browser; must wrap in {} to have playwright identify it as a fixture
        //use ()=> instead of the word 'function' next to async
        //step 1 - open browser that doesnt' have cookies and pass properties but can inject cookies
        //create variables for fields
       
        const context = await browser.newContext(); 
        // add page to the statement above and then don't need the context or page lines below; page //is global variable
        const page = await context.newPage();

        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        const userName = page.locator('#username');
        const signIn = page.locator('#signInBtn');
        const cardTitles = page.locator('.card-body a');
        //step 2 - enter username
        //use css ir xpath use fill to enter text into field
        await userName.fill("rahulshetty");
        await page.locator("[type='password']").fill("learning");
        //step 3 - click
        //await page.locator('#signInBtn').click();
        await signIn.click();
        console.log(await page.locator("[style*='block']").textContent);
        await expect(page.locator("[style*='block']")).toContainText("Incorrect");
        //to clear the field use the fill method and pass in an empty string
        await userName.fill("");
        await userName.fill("rahulshettyacademy");
        await signIn.click();
        //now verify that page loads by finding element
    
        console.log(await cardTitles.first().textContent()); //two different ways to get an element in an array
        console.log(await cardTitles.nth(1).textContent()); //get second element
   
        //to grab titles of all the cards on the page
        const allTitles = await cardTitles.allTextContents();
        console.log(allTitles);
        
        
    });

    //practice
    //browser context validating error login
//syntax to define a test
test.only('Practice Browser Context-Validating Error login test', async ({browser})=>
    {
        //playwright code NOTE: when using js there is no guarantee that steps will execute in the exact order.  Need to use asyncronous by using the await keyword to specify that code is executed in sequence; need to add async to function to use await keyword
        //fixture called browser; must wrap in {} to have playwright identify it as a fixture
        //use ()=> instead of the word 'function' next to async
        //step 1 - open browser that doesnt' have cookies and pass properties but can inject cookies
        //create variables for fields
       
        const context = await browser.newContext(); 
        // add page to the statement above and then don't need the context or page lines below; page //is global variable
        const page = await context.newPage();
       // page.route('**/*.css',route=> route.abort()); //use this to abort the network call and simulate site being down
        //page.route('**/*.{jpg,png,jpeg}',route=> route.abort());  //block images from loading
        page.on('request',request=> console.log(request.url()));//captures all request calls 
        page.on('response',response=> console.log(response.url(), response.status())); //captures response url and status codes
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
        //await page.locator('#signInBtn').click();
        await logIn.click();
       // console.log(await page.locator("[style*='block']").textContent);
       await products.isVisible()
    
        //now verify that page loads by finding element
        //await cardTitles.textContent();
        console.log(await products.first().textContent()); //two different ways to get an element in an array
        //console.log(await cardTitles.nth(1).textContent()); //get second element
   
        //to grab titles of all the cards on the page
      //  const allTitles = await cardTitles.allTextContents();
        //await cardTitles.allTextContents();
      //  console.log(allTitles);*/
        
        
    });