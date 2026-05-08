import { test, expect } from '@playwright/test';

//test.use({ storageState: {cookies:[], origins:[]} });

test.beforeEach(async ({ page }) => {

   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
   
 });

test('Verify Directory', async ({ page }) => {
  
  await page.getByRole('link', { name: 'Directory' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Parthik');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.locator('h5')).toContainText('Directory');
});