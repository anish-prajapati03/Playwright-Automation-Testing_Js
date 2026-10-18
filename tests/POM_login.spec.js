
import { test, expect } from '@playwright/test';
import LoginPage from '../pages/login.js';

test('Login To App', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    const loginPage = new LoginPage(page);

    await loginPage.logintoApp();

    await expect(page).toHaveURL(/dashboard/);
});

/* import MyLogin from '../pages/login.js';  // change the name without effect 

const login = new MyLogin(page);
await login.logintoApp(); */