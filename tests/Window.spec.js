import {test, expect,chromium} from '@playwright/test'


test('Handle Browser',async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const Page1 = await context.newPage();

})
