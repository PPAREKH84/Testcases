import { test, expect } from '@playwright/test';

test("Handle Single or Multiple Checkboxes", async ({ page }) => {
  await page.goto("https://artoftesting.com/samplesiteforselenium");
  await page.getByRole('checkbox').first().check();
    await expect(page.getByRole('checkbox').first()).toBeChecked();
     await page.getByRole('checkbox').nth(1).check();
//     await expect(page.getByRole('checkbox').nth(1)).toBeChecked();

//uncheck the checkbox
await page.locator('.Performance').uncheck();
await expect(page.locator('.Performance')).not.toBeChecked();

//Based on condition select and deselect the checkbox

if (await page.getByRole('checkbox').first().isChecked()) {
    console.log("Checkbox is already checked");
    await page.getByRole('checkbox').first().uncheck();
    await expect(page.getByRole('checkbox').first()).not.toBeChecked();
  }
  
})    

