import { test, expect } from '@playwright/test';

test('Practice Mousehover', async ({ page }) => {
  await page.goto('https://demo.opencart.com/');
  await page.getByRole('link', { name: 'Desktops' }).hover();
    await page.getByRole('link', { name: 'Mac (1)' }).click();

});