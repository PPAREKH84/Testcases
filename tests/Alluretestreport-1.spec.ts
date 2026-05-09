import {test,expect}     from '@playwright/test';

test('Report practice-1', async ({ page }) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google");
})

test('Report practice-2', async ({ page }) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google1");
})

test('Report practice-3', async ({ page }) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google");
    console.log("This is a console log message for Report practice-3");
})