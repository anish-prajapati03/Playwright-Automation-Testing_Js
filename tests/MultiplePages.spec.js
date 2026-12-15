import { test, expect } from '@playwright/test'

test('Multiple Pages Demo', async ({ context }) => {
    const page1 = await context.newPage();
    await page1.goto('https://www.selenium.dev/');
    await page1.waitForTimeout(3000);

    const page2 = await context.newPage();
    await page2.goto('https://playwright.dev/')
    await page2.waitForTimeout(3000)

    await expect(page1).toHaveTitle(/Selenium/);
    await expect(page2).toHaveTitle(/Playwright/);

    await context.close();
})