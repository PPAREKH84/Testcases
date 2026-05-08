import { test, expect } from '@playwright/test';

// //it will run before each test in the file
// test.beforeEach("Practice before each hook", async ({ page }) => {
//     console.log("Starting before each hook");
// });

test("Practice test1", async ({ page }) => {
    console.log("Starting practice test1");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test1");
});
//It will run before all the tests in the file.Only once before the first test in the file
// test.beforeAll("Practice before all hook", async () => {
//     console.log("Starting before all hook");
     
// });

test("Practice test2", async ({ page }) => {
    console.log("Starting practice test1");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test2");
});

test("Practice test3", async ({ page }) => {
    console.log("Starting practice test1");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test3");
});

//it will run after all the tests in the file.Only once after the last test in the file
test.afterAll("Practice after all hook", async () => {
     console.log("Ending after all hook");
});

//it will run after each test in the file
// test.afterEach("Practice after each hook", async ({ page }) => {
//     console.log("Ending after each hook");
// });

test.describe("Group of tests", () => {

// test.beforeEach("Practice before each hook", async ({ page }) => {
//     console.log("Starting before each hook");
// });

// test.afterEach("Practice after each hook", async ({ page }) => {
//     console.log("Ending after each hook");
// });

// test.beforeAll("Practice before all hook", async () => {
//      console.log("Starting before all hook");
// });
// test.afterAll("Practice after all hook", async () => {
//      console.log("Ending after all hook");
// });

test("Practice test4", async ({ page }) => {
    console.log("Starting practice test4");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test4");
});
test("Practice test5", async ({ page }) => {
    console.log("Starting practice test5");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test5");
});

test("Practice test6", async ({ page }) => {
    console.log("Starting practice test6");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test6");
});
});

test("Practice test7", async ({ page }) => {
    console.log("Starting practice test7");
     await page.goto("https://www.saucedemo.com/");
     console.log(await page.title());
     console.log("Ending practice test7");
});