import { test } from '@playwright/test'

test('Open Google', async ({ browser, page }) => {

    const context = await browser.newContext();
    await page.goto("https://www.google.com/");
    await context.close();

})