
const { test, expect } = require('@playwright/test');
const { Register } = require('../pages/Register');
const path = require('path');

test('DemoQA Registration Form', async ({ page }) => {

    const register = new Register(page);

    await page.goto('https://demoqa.com/automation-practice-form');

    // Personal Details
    await register.enterFirstName('Anish');
    await register.enterLastName('Prajapati');
    await register.enterEmail('anish123@gmail.com');

    // Gender
    await register.selectGender('Male');

    // Contact Details
    await register.enterMobile('9876543210');
    await register.enterDOB('03 Jun 2001');

    // Subject
    await register.enterSubject('Computer Science');

    // Hobbies
    await register.selectHobbies('Sports');
    await register.selectHobbies('Reading');

    // Upload Picture
    const filePath = path.join(__dirname, '../test-data/profile.png');
    await register.uploadPicture(filePath);

    // Address
    await register.enterAddress('Noida, Uttar Pradesh');

    // State and City
    await register.selectState('NCR');
    await register.selectCity('Delhi');

    // Submit
    await register.submitForm();

    // Verify Registration
    await expect(register.confirmation).toBeVisible();

    await expect(page.getByText('Thanks for submitting the form'))
        .toBeVisible();

});
