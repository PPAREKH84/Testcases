import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 
 */
// import dotenv from 'dotenv';
// import path from 'path';
//  dotenv.config({ 
//   path: process.env.ENVIRONMENT ? `./env-Files/.env.${process.env.ENVIRONMENT}` : './env-Files/.env.dev'

//   });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

 // grep: [/@Positive/],
// grepInvert: /@Sanity/,

 // globalSetup: './global-setup.ts',
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: [['html',{open: 'always', outputFolder:'./CustomReport'}]],
 // reporter: [['html',{open: 'always'}]],
 //reporter: [["junit", { outputFile: 'testjunit-results.xml' }]],
 //reporter: process.env.CI ? 'github' : [['html',{open: 'always'}]],
 //reporter: "allure-playwright",
 reporter: [["allure-playwright", {outputFolder: 'Projectallureresults'}], ['html',{open: 'always', outputFolder:'Projecthtmlreport'}]  ],
 //multiple reporters can be used as well
 // reporter: process.env.CI ? [['github'], ['junit', { outputFile: 'test-results.xml' }]] : [['html',{open: 'always'}], ['junit', { outputFile: 'test-results.xml' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
 // timeout: 2000,
 //expect: {
  //timeout: 7000, // 7 seconds
  // },
  timeout: 30000, // 30 seconds
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
   // testIdAttribute: 'data-test',
    

    /* Artifacts folder where screenshots, videos and traces are stored. See https://playwright.dev/docs/artifacts */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    
  //  headless: false,
 //  storageState : "./playwright/.auth/storageauth.json",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name:"setup",
      //testMatch: "/.*\.setup\.ts", //there can be more than one setup file, so we can use regex to match all the files with .setup.ts extension
      testMatch: "project.setup.ts",
      
    },
    {
      name: 'Chrome',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'],
        storageState : "./playwright/.auth/projectauth.json"
       },
    },

    // {
    //   name: 'Firefox',
    //   dependencies: ['setup'],
    //   use: { ...devices['Desktop Firefox'], storageState : "./playwright/.auth/projectauth.json" },
    // },

    // // {
    // //   name: 'Safari',
    // //   use: { ...devices['Desktop Safari'] },
    // // },
    // {
    //   name: 'IE',
    //   use: { ...devices['Desktop IE'] },
    // },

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
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
