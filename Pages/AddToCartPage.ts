import { Locator, Page } from "@playwright/test";

export class AddToCartPage {

    readonly page1: Page
    readonly backpackaddtocartbutton: Locator;
    readonly backpackremovebutton: Locator;
    readonly cartlink: Locator;
    readonly homepageheading: Locator;


    constructor(page2: Page) {
        this.page1 = page2;
        this.backpackaddtocartbutton = page2.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.backpackremovebutton = page2.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartlink = page2.locator('[data-test="shopping-cart-link"]');
        this.homepageheading = page2.getByText('Swag Labs');
    }

    async backpackaddtocart() {
       await this.backpackaddtocartbutton.click();
           }

           async gotocart() {
            await this.cartlink.click();
           }

}   