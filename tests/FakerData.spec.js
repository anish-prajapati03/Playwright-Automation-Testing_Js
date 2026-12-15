import {test, expect} from '@playwright/test'
import {faker} from '@faker-js/faker'


test('Verify Page with Fake Data',async({page})=>{
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email();


await page.goto("https://demoqa.com/automation-practice-form");
await page.fill('#firstName',firstName);
await page.fill('#lastName',lastName);
await page.fill('#userEmail',email);

})