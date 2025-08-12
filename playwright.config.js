// @ts-check
const {devices } = require('@playwright/test');

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config();

/**
 * @see https://playwright.dev/docs/test-configuration
 * @type {import('@playwright/test').PlaywrightTestConfig}
 */
//create config object
const config = {
  testDir: './tests',
  //max timout one test can run for
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  /* Configure projects for major browsers - Shared settings for all projects below*/
  use:{

    browserName : 'chromium',
   // browserName : 'firefox'
    //browserName : 'webkit', //this is safari 
    headless : false,   //add property called headless = true and then you don't need to pass in --headed or headless
    screenshot : 'on',  //creates screen shot of everything
    video: 'retain-on-failure',
    //ignoreHTTPSErrors : true,
    //permissions:['geolocation'],
    trace : 'retain-on-failure', //on, //off     //gives you more info in logging for failed tests //on will log info when tests pass 
    //...devices['iPhone 11'] //use this to do mobile testing along with webkit
    //viewport : {width:720,height:720} //adjust browser window size to make sure that page contents displays properly (example size of ipad)
  },


};

module.exports = config;


/*  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['iPhone 11'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
 // ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },*/
//});

