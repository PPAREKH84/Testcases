import { test, expect } from '@playwright/test';

test("Handle Select Drop down with Value and Visible Text", async ({ page }) => {
  await page.goto("https://artoftesting.com/samplesiteforselenium");
 // await page.locator('#testingDropdown').selectOption('Database Testing'); // With visible text
 //   await expect(page.locator('#testingDropdown')).toHaveValue('Database');
 //await page.locator('#testingDropdown').selectOption({ value: 'Database' }); //When value is present
 //   await page.locator('#testingDropdown').selectOption({ label: 'Database Testing' });  // when label is not present and provide visible text
    await page.locator('#testingDropdown').selectOption({index:2});  // index starts with 0

})

test("Handle Select Drop down with Label", async ({ page }) => {
  await page.goto("http://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label");
 // await page.locator('iframe[name="iframeResult"]').contentFrame().getByLabel('Choose a car:').selectOption('Mercedes');
 // await page.locator('iframe[name="iframeResult"]').contentFrame().getByLabel('Choose a car:').selectOption({ label: 'Audi' });
  await expect(page.locator('iframe[name="iframeResult"]').contentFrame().getByLabel('Choose a car:')).toHaveValue('Mercedes (Mercedes-Benz)');
})


