import { test, expect } from '@playwright/test';

//test.describe helps to group test cases into positive and negative category.
//Ex: login with valid credentials and login with invalid credentials can be grouped into positive and negative category respectively.
//test.describe.skip("Positive Scenarios", () => {
//test.describe.Only("Positive Scenarios", () => {
//This will skip all the tests in this file from chromium browser. This is useful when we want to temporarily disable a group of tests on a specific browser without deleting them from the codebase.
//test.skip(({browserName}) => browserName === "chromium", "This test is skipped on Chromium browser");

test.describe("Positive Scenarios", () => {
//This syntax will skip all the tests inside the describe block. This is useful when we want to temporarily disable a group of tests without deleting them from the codebase.
//test.skip(({browserName}) => browserName === "chromium", "This test is skipped on Chromium browser");
//test.fail(({browserName}) => browserName === "chromium"
test("Practice test1", async ({ page }) => {
    console.log("Starting practice test1");
     console.log("Ending practice test1");
});

test("Practice test2", async ({ page }) => {
    console.log("Starting practice test2");
     console.log("Ending practice test2");
});

test("Practice test3", async ({ page }) => {
    console.log("Starting practice test3");
     console.log("Ending practice test3");
});
});


//test.only runs only that particular test and ignores the rest of the tests in the file. This is useful when we want to run a specific test during development or debugging.
// test.only("Practice test4", async ({ page }) => {
//     console.log("Starting practice test4");
//      console.log("Ending practice test4");
// });

//test.skip skips the execution of that particular test. This is useful when we want to temporarily disable a test without deleting it from the codebase.
test.skip("Practice test5", async ({ page }) => {
    console.log("Starting practice test5");
     console.log("Ending practice test5");
});

test("Practice test6", async ({ page }) => {
//test.skip();
test.setTimeout(5000); // This will set the timeout for this particular test to 5 seconds. This is useful when we have a test that is expected to take longer than the default timeout, and we want to prevent it from being marked as failed due to a timeout.
    console.log("Starting practice test6");
     console.log("Ending practice test6");
});

test("Practice test7", async ({ page, browserName}) => {
//    test.skip(browserName === "chromium", "This test is skipped on Chromium browser");
    console.log("Starting practice test7");
     console.log("Ending practice test7");
});

//fixme is used to mark a test as expected to fail. This is useful when we have a known issue that is causing the test to fail, and we want to acknowledge it without causing the entire test suite to fail.
test.fixme("Practice test8", async ({ page, browserName}) => {
//    test.skip(browserName === "chromium", "This test is skipped on Chromium browser");
    console.log("Starting practice test8");
     console.log("Ending practice test8");
});

test("Practice test9", async ({ page}) => {
//    test.skip(browserName === "chromium", "This test is skipped on Chromium browser");
test.fail(); // This will mark this test as expected to fail. This is useful when we have a known issue that is causing the test to fail, and we want to acknowledge it without causing the entire test suite to fail.   
console.log("Starting practice test9");
     console.log("Ending practice test9");
});

test("Practice test10", async ({ page, browserName}) => {
//    test.skip(browserName === "chromium", "This test is skipped on Chromium browser");
test.fail(browserName === "chromium"); // This will mark this test as expected to fail. This is useful when we have a known issue that is causing the test to fail, and we want to acknowledge it without causing the entire test suite to fail.   
console.log("Starting practice test10");
     console.log("Ending practice test10");
});

//test.slow() is used to mark a test as slow. It is useful for login or place where tests are expected to take more time than usual. 
// This will help to identify slow tests in the test suite and optimize them if needed.
//It increases time by 3times the default timeout for that particular test. This is useful when we have a test that is expected to take longer than the default timeout, and we want to prevent it from being marked as failed due to a timeout.
// test("Successful Login", async ({ page }) => {
//     test
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByTestId("username").fill("standard_user");
//     await page.getByTestId("password").fill("secret_sauce");
//     await page.getByTestId("login-button").click();
//     await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
// });

// test("Successful Login", async ({ page,browserName }) => {
//     //In this case it will wait for 3 times chrome but for FF it will timeout after 2 seconds as we have set the global timeout to 2000ms in the config file. This is useful when we have a test that is expected to take longer than the default timeout on a specific browser, and we want to prevent it from being marked as failed due to a timeout.
//     test.slow(browserName === "chromium");
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByTestId("username").fill("standard_user");
//     await page.getByTestId("password").fill("secret_sauce");
//     await page.getByTestId("login-button").click();
//     await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
// });

//3rd test.slow(({browserName}) => browserName === "chromium", "This test is expected to be slow on Chromium browser"); --- IGNORE ---