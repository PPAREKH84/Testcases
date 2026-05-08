import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await page.getByRole('link', { name: 'Leave' }).click();
  await expect(page.locator('h5')).toContainText('Leave List');
  await expect(page.locator('h5')).toBeVisible();
});