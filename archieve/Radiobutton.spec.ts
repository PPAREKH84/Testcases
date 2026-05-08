import { test, expect } from '@playwright/test';

test("Radiobutton", async ({ page }) => {
  await page.goto("https://artoftesting.com/samplesiteforselenium");
  const maleradio = page.locator("#male");
  await maleradio.check();
  await expect(maleradio).toBeChecked();
  await page.locator("#female").check();
  await expect(maleradio).not.toBeChecked();
})    