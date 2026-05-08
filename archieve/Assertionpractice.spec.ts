import {test, expect} from "@playwright/test";

//Auto retry assertions. Will retry the assertion for 5 seconds until it gets passed. if it fails after 5 seconds then it will throw an error.
test("practice of assertions",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    
    await expect(page.getByTestId("login-button")).toHaveCount(1);
    await expect(page.getByTestId("login-button")).toBeEnabled();
    //Soft assertion.
//await expect.soft(page.getByTestId("login-button")).toBeDisabled();
 //   await expect(page.getByTestId("login-button")).toBeDisabled();
 // await expect(page.getByTestId("login-button")).toBeVisible(); 
 //     await expect(page.getByTestId("login-button")).toBeHidden();  
    await expect(page.getByTestId("login-button")).toHaveText("Login"); 
    await expect(page.getByTestId("login-button")).toHaveAttribute("id","login-button");
    await expect(page.getByTestId("login-button")).toHaveId("login-button");
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await expect(page,"Customer Error message").not.toHaveTitle("Swag Labs1");

    //Soft assertion. It will not throw an error if the assertion fails. it will log the error in the console and continue with the next steps.
   // await expect.soft(page).toHaveTitle("Swag Labs1");
    console.log("This line will be executed even if the above assertion fails.");

})

//With .only it will execute only this test case and ignore all other test cases in the file.
// test.only("practice of assertions",async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
// })