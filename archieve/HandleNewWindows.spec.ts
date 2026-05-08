import { test, expect } from '@playwright/test';

test("Handle New Window", async ({ context }) => {
    const page = await context.newPage();
    await page.goto("https://testpages.eviltester.com/styled/windows-test.html");
    await expect(page).toHaveTitle("Windows Links Test Page | Test Pages");
    const pagepromise = context.waitForEvent('page');
    await page.getByRole('link', { name: 'External site in new tab' }).click();
    const newpage = await pagepromise;
    await newpage.waitForLoadState();
    await newpage.getByRole('link', { name: 'Open book icon Read The Blog' }).click();
     await expect(newpage).toHaveTitle("Testing and Dev Blog Posts - EvilTester.com");

     //In order to click on previous page on any button, use page.
     await page.getByLabel('breadcrumb').getByRole('link', { name: 'Pages' }).click();

 })