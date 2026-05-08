import { test, expect, chromium } from '@playwright/test';

test("Creating 1st Testscript", async ({ page }) => {

  // const browser = await chromium.launch(); 
  // const context = await browser.newContext();
  // const page = await context.newPage(); 
  await page.goto("https://google.com")
  await page.getByRole('button', { name: 'Google apps' }).click()
  console.log("This is my first test script")

});