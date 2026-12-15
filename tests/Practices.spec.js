//@ts-check

import { test, expect } from "@playwright/test"

test('Verify somwthingh', async ({ page }) => {
    test.setTimeout(600000);
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveURL(/.*orangehrmlive/)

    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByLabel("Password").fill("admin123")
    await page.getByRole('button', { name: 'Login' }).click()

    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
})