import { test } from '@playwright/test'
import loginData from '../testData/data.js'



for (let user of loginData) {
    test(`Data Driven Testing for ${user.username}`, async ({ page }) => {
        await page.goto("https://www.saucedemo.com/")
        await page.fill('#user-name', user.username);
        await page.fill('#password', user.password);
        await page.click('#login-button');

    })

}