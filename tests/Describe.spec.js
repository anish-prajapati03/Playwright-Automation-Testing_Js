import { test, expect } from '@playwright/test'

test.describe('Verify the SauceDemo', () => {

    test("Verify Login Page with Valid credential", async ({ page }) => {
        await page.goto('https://www.saucedemo.com/')
        await page.locator("//input[@id='user-name']").fill('standard_user')
        await page.locator("//input[@id='password']").fill('secret_sauce')
        await page.locator("//input[@id='login-button']").click()
        const success = await page.locator("//div[@class='app_logo']").textContent();
        await expect(success).toContain('Swag Labs');


    })

    test("Verify Login Page with Invalid credential", async ({ page }) => {
        await page.goto('https://www.saucedemo.com/')
        await page.locator("//input[@id='user-name']").fill('Standard_user')
        await page.locator("//input[@id='password']").fill('Secret_sauce')
        await page.locator("//input[@id='login-button']").click()
        const errMsg = await page.locator("//h3[contains(text(),'Epic sadface: Username and password do not match a')]").textContent();
        await expect(errMsg).toContain('Username and password do not match');

    })
})