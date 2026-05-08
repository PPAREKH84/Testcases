import { test } from "@playwright/test";

// test("practice locators", async ({ page }) => {
//     await page.goto("https://www.saucedemo.com/");
//     await page.locator("//*[@name='user-name']").fill("standard_user");
//     await page.locator('input#password').fill('secret_sauce');
//     await page.locator('input[name="login-button"]').click();
//     await page.locator("text='Sauce Labs Backpack'").click();
//     await page.locator("id=add-to-cart").click();
// })

// test("practice locator with options",async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     await page.locator(".form_group",{has: page.locator("id=user-name")}).click();
//     await page.locator(".form_group",{has: page.locator("id=user-name")}).pressSequentially("standard_user");
    
//     await page.locator(".form_group",{hasNot: page.locator("id=user-name")}).click();
//     await page.locator(".form_group",{hasNot: page.locator("id=user-name")}).pressSequentially("secret_sauce");
//     await page.locator("#login-button").click();

//  //   await page.locator("//a",{hasText:"Sauce Labs Backpack"}).click();
//  //   await page.locator("id=add-to-cart").click();

//  await page.locator(".inventory_item_name ",{hasNotText: /Sauce.*/}).click();

// })

//7 get by method to use
test("practice of getby methods",async({page})=>{
    // await page.goto("https://demo.nopcommerce.com/login")
    // await page.getByLabel("Email:",{exact:true}).fill("test@example.com");
    // await page.getByPlaceholder("Search store").fill("Mobile");
    // console.log(await page.getByText("New Cust").textContent());
    // await page.getByAltText("nopCommerce demo store").click();
    // await page.getByTitle("Show products in category Electronics").first().click(); // it will click 1st locator out of 3. 
    // await page.getByRole('button', { name: 'Search' }).click();

    await page.goto("https://www.saucedemo.com/")
    // it wil fail because there is no data-testid attribute in the element. so we need to add data-testid attribute in the element and then we can use getByTestId method to locate the element.
    //Need to configure using data-testid attribute in the element to use getByTestId method.
    //Go to playwirght config.ts file and under use: define the key and value for userName attribute field.
    await page.getByTestId("username").fill("standard_user"); 

})