import {test, expect} from '@playwright/test'


test('Frame', async({page})=>{
    await page.goto('');
    const allFrame = await page.frames();
    console.log(allFrame);

    const Frame1 =await page.frame({url: ''}) //Aproach 1
    await Frame1.fill("Locator",'Value');

    await page.frameLocator('').locator('').fill('')

    const childFrame = Frame1.childFrames();
    
    

})