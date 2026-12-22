import test from '@playwright/test';

test('Screenshot', async({page})=>{
    await page.goto('')
    await page.locator().screenshot({path:''+Date.now()+'HomePage.png',fullPage:true});
})