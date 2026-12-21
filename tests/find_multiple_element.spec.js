import { test, expect } from '@playwright/test'

test('Multiple Element', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');

    let links = await page.$$('a');
    for (let link of links) {
        const linkText = await link.textContent()
        console.log(linkText);
    }

});