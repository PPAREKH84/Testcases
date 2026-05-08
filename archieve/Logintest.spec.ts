import { test, expect } from '@playwright/test';

//test.slow(({browserName}) => browserName === "chromium");

test("Title Verification", async ({ page }) => {
     await page.goto("https://www.saucedemo.com/");
     await expect(page).toHaveTitle("Swag Labs");
});

test("Successful Login", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.getByTestId("username").fill("standard_user");
    await page.getByTestId("password").fill("secret_sauce");
    await page.getByTestId("login-button").click();
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
});


// test("UnSuccessful Login", async ({ page }) => {
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByTestId("username").fill("standard_user_wrong");
//     await page.getByTestId("password").fill("secret_sauce");
//     await page.getByTestId("login-button").click();
//     await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
// });

