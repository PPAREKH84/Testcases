import { test, expect } from '@playwright/test';

test('Keyboard action', async ({ page }) => {
  await page.goto('https://testpages.eviltester.com/pages/forms/html-form/');
  const commenttext =  page.getByText('Comments...');
  await commenttext.press("Control+a");
  await commenttext.press("Backspace");
  //await commenttext.fill("This is a comment");
  await commenttext.press("a+B+C");
    await commenttext.press("Control+a+x");
  const userinput = page.locator("[name='username']");
  await userinput.press("Control+v");
  await userinput.press("ArrowLeft+ArrowLeft+ArrowLeft");
  await userinput.fill("z");
  await page.keyboard.press("PageDown");
   await page.keyboard.press("PageUp");


});