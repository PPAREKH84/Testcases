import { test, expect } from '@playwright/test';

test("Handle Multi select option from dropdown", async ({ page }) => {
  await page.goto("https://demoqa.com/select-menu");
 //   await page.locator('#cars').selectOption(['volvo', 'saab']); // You can pass Value, Visible text and index as well
    await page.locator('#cars').selectOption(['Volvo', 'Opel']); // When value is not present and provide visible text
 //   await page.locator('#cars').selectOption([{index:0}, {index:2}]); // index starts with 0
    await expect(page.locator('#cars')).toHaveValue(/volvo|saab/);
})


