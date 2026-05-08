import { test} from '@playwright/test';

test("Fill Press and Pressseq Text", async ({ page }) => {

    // await page.goto("https://ultimateqa.com/filling-out-forms/");
    // await page.locator("#et_pb_contact_name_0").fill("Press");
    // await page.locator("#et_pb_contact_message_0").fill("Pressseq");


    //  await page.goto("https://google.com/");
    // await page.getByRole('combobox', { name: 'Search' }).pressSequentially("Playwright", {delay:100});
    
    await page.goto("https://google.com/");
    await page.getByRole('combobox', { name: 'Search' }).pressSequentially("Playwright", {delay:100});
    //This will select the first two options in the dropdown and then press enter to select the second option.
    await page.getByRole('combobox', { name: 'Search' }).press("ArrowDown+ArrowDown");
   // await page.getByRole('combobox', { name: 'Search' }).press("Enter");
    await page.getByRole('combobox', { name: 'Search' }).press("Backspace");


})