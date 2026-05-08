import { expect, test } from "@playwright/test";    
import { LoginPage } from "../../Pages/Loginpage";
import { AddToCartPage } from "../../Pages/AddToCartPage";
import { Cartpage } from "../../Pages/CartVerification";   

test ('Verify the cart functionality', async ({ page }) => {

    const loginpageobj = new LoginPage(page);  //create the object for login page class
    await loginpageobj.openapplication(); //call the method to open the application
    await loginpageobj.login("standard_user", "secret_sauce");

    //Calling Add to card page methods
    const addtocartpageobj = new AddToCartPage(page); //create the object for add to cart page class
    await expect(addtocartpageobj.homepageheading).toHaveText("Swag Labs");
    await addtocartpageobj.backpackaddtocart(); //call the method to add the backpack to cart
    await expect(addtocartpageobj.cartlink).toHaveText("1"); //verify the cart link text after adding the backpack to cart
    
await expect(addtocartpageobj.backpackremovebutton).toBeVisible(); //verify the remove button is visible after adding the backpack to cart
await addtocartpageobj.gotocart(); //call the method to go to cart page

const cartpageobj = new Cartpage(page); //create the object for cart page class
await expect(cartpageobj.verifysaucelab).toHaveText("Sauce Labs Backpack"); //verify the item in the cart

})