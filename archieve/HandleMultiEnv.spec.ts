import {test} from '@playwright/test';

test('Handle multiple environment', async ({ page }) => {  
    console.log(process.env.URL);
    console.log(process.env.Username1);
    console.log(process.env.Password1);
    const urltag = process.env.URL as string;
    await page.goto(urltag);
    await page.locator("#user-name").fill(process.env.Username1 as string);
    await page.locator("#password").fill(process.env.Password1 as string);   
    await page.locator("#login-button").click();
    await page.waitForTimeout(7000);

})