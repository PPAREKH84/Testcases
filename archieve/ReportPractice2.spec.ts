import {test,expect}     from '@playwright/test';

test('Report practice-4', async ({ page }) => {
    await page.goto("https:///www.google.com");
    await expect(page).toHaveTitle("Google");
})

test('Report practice-5', async ({ page }) => {
    await page.goto("https:///www.google.com");
    await expect(page).toHaveTitle("Google");
})

test('Report practice-6', async ({ page }) => {
    await page.goto("https:///www.google.com");
    await expect(page).toHaveTitle("Google");
})