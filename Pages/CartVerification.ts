import { Page, Locator } from '@playwright/test';

export class Cartpage {

    readonly page1: Page
    readonly verifysaucelab: Locator

    constructor(page2: Page) 
    {
        this.page1 = page2;
        this.verifysaucelab = page2.locator('[data-test="item-4-title-link"]');
    } 

     
}
