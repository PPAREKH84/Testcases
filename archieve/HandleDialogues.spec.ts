import { test, expect } from '@playwright/test';

test("Handle Alert Dialogues", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  //Handle Alert
  page.on('dialog', async (dialog) => {
    expect(dialog.type()).toEqual('alert');
    expect(dialog.message()).toEqual('I am a JS Alert');
    dialog.accept();
  });
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();

  await expect(page.getByText('You successfully clicked an alert')).toHaveText('You successfully clicked an alert');

})


test("Handle Confirm Dialogues", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  //Handle Confirm
  page.on('dialog', async (dialog) => {
    expect(dialog.type()).toEqual('confirm');
    expect(dialog.message()).toEqual('I am a JS Confirm');
//    dialog.accept();
dialog.dismiss();
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

//  await expect(page.getByText('You clicked: Ok')).toHaveText('You clicked: Ok');
  await expect(page.getByText('You clicked: Cancel')).toHaveText('You clicked: Cancel');

})


test("Handle Prompt Dialogues", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  //Handle Prompt
  page.on('dialog', async (dialog) => {
    expect(dialog.type()).toEqual('prompt');
    expect(dialog.message()).toEqual('I am a JS prompt');
    //when you expect some value to prepropulate in the prompt dialogue, you can use the defaultValue() method to get that value and then use it in the accept() method as shown below
  //  dialog.accept('Playwright');
  expect(dialog.defaultValue()).toEqual(''); //in our case there is no default value in the prompt dialogue, so we expect it to be an empty string
dialog.dismiss();
  });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

//  await expect(page.getByText('You entered: Playwright')).toHaveText('You entered: Playwright');


})

