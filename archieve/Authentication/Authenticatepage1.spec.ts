import { test, expect } from '@playwright/test';

 test.beforeEach(async ({ page }) => {

   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
   
 });

test('Verify timesheets', async ({ page }) => {
  // Recording...
  await page.getByRole('button', { name: 'Timesheets' }).click();
  await page.locator('form').getByRole('button', { name: 'View' }).click();
  await expect(page.getByRole('banner')).toContainText('Timesheets');
});

test('Verify leave list', async ({ page }) => {

  await page.getByRole('link', { name: 'Leave' }).click();
  await expect(page.locator('h5')).toContainText('Leave List');
  await expect(page.locator('h5')).toBeVisible();
});


// test('Verify leave list', async ({ page, context }) => {
//  await context.clearCookies();
//   await page.getByRole('link', { name: 'Leave' }).click();
//   await expect(page.locator('h5')).toContainText('Leave List');
//   await expect(page.locator('h5')).toBeVisible();
// });