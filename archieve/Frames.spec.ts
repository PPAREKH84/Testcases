import { test, expect } from '@playwright/test';

test("Handle Frames with Name", async ({ page }) => {
  await page.goto("http://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_form");
  const w3framepage = page.frame("iframeResult");
  await w3framepage.getByRole('textbox', { name: 'First name:' }).fill("John");
 })

 test("Handle Frames with URL", async ({ page }) => {
  await page.goto("https://www.w3schools.com/html/html_iframe.asp");
  const searchpage = page.frame({ url: "https://www.w3schools.com/html/default.asp" });
  await searchpage.getByRole('button', { name: 'Button to open search field' }).click();
  await searchpage.getByRole('textbox', { name: 'Search field' }).fill("Test code");
 
 })

test("Handle Frames with Frame Locator", async ({ page }) => {
  await page.goto("https://www.w3schools.com/html/html_iframe.asp");
  const searchpage1 = page.frameLocator("[title='W3Schools HTML Tutorial']");
  await searchpage1.getByRole('button', { name: 'Button to open search field' }).click();
  await searchpage1.getByRole('textbox', { name: 'Search field' }).fill("Test code");
})
 


    