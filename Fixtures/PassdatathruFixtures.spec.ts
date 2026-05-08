import { test, expect } from '@playwright/test';
import {test1} from '../Fixtures/Recruitmentfixdata';

test1.beforeEach("Login Page", async ({ page, logindata }) => {
    //Login
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
           await page.getByRole('textbox', { name: 'Username' }).fill(logindata.username);
            await page.getByRole('textbox', { name: 'Password' }).fill(logindata.password);
          await page.getByRole('button', { name: 'Login' }).click();
          await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
          await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
        
})

test1('Verify Recruitment Page', async ({ page, recruitdata }) => {
    await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill(recruitdata.firstname);
  await page.getByRole('textbox', { name: 'First Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Middle Name' }).fill(recruitdata.middlename);
  await page.getByRole('textbox', { name: 'Middle Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name' }).fill(recruitdata.lastname);
  await page.getByRole('textbox', { name: 'Type here' }).first().click();
  await page.getByRole('textbox', { name: 'Type here' }).first().fill(recruitdata.email);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#app')).toContainText('Application Stage');
});

