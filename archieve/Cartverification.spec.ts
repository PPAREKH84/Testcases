import { test, expect, Page } from '@playwright/test';

let page:Page

// test.beforeEach(async ({ page }) => {
//      await page.goto("https://www.saucedemo.com/");
//     await page.getByTestId("username").fill("standard_user");
//     await page.getByTestId("password").fill("secret_sauce");
//     await page.getByTestId("login-button").click();
// });

// test.afterEach(async ({ page }) => {
//     //Logout
//     await page.getByRole('button', { name: 'Open Menu' }).click();
//     await page.getByTestId('logout-sidebar-link').click();
// });

test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
     await page.goto("https://www.saucedemo.com/");
    await page.getByTestId("username").fill("standard_user");
    await page.getByTestId("password").fill("secret_sauce");
    await page.getByTestId("login-button").click();
});

test.afterAll(async () => {
    //Logout
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();
});

test("Adding Item to Cart", async ({ }) => {

    

    //Add Item to Cart
    await page.getByText("Sauce Labs Backpack").click();
    await page.getByTestId("add-to-cart").click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.locator("text='Sauce Labs Backpack'")).toHaveText("Sauce Labs Backpack");  
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(page.locator("text='Sauce Labs Backpack'")).not.toBeVisible(); 

   
});

test("Empty Cart Verification", async ({ }) => {

    
    //Verify Empty Cart
       
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item')).not.toBeVisible();

    
});


