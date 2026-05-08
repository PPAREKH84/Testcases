import { expect, test } from "@playwright/test";

test("Project Setup", async ({ page }) => {
    //Login
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
           await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
            await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
          await page.getByRole('button', { name: 'Login' }).click();
          await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
          await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
            // Save storage state into the folder playwright/.auth.
            await page.context().storageState({ path: "./playwright/.auth/projectauth.json" });

})