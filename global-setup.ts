import { chromium, expect,Page } from '@playwright/test';

async function globalSetup() {

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
//Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
       await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
        await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
      await page.getByRole('button', { name: 'Login' }).click();
      await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
      await expect(page.getByRole('heading')).toContainText('Dashboard');
        // Save storage state into the folder playwright/.auth.
        await page.context().storageState({ path: "./playwright/.auth/storageauth.json" });

}
export default globalSetup;
