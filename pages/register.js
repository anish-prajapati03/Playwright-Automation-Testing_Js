
class Register {
    constructor(page) {
        this.page = page;

        // Personal Details
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email = page.locator('#userEmail');

        // Gender
        this.maleRadio = page.locator('#gender-radio-1');
        this.femaleRadio = page.locator('#gender-radio-2');
        this.otherRadio = page.locator('#gender-radio-3');

        // Contact Details
        this.mobile = page.locator('#userNumber');
        this.dob = page.locator('#dateOfBirthInput');

        // Subjects
        this.subject = page.locator('#subjectsInput');

        // Hobbies
        this.sport = page.locator('#hobbies-checkbox-1');
        this.reading = page.locator('#hobbies-checkbox-2');
        this.music = page.locator('#hobbies-checkbox-3');

        // Other Details
        this.picture = page.locator('#uploadPicture');
        this.currentAddress = page.locator('#currentAddress');

        // State and City
        this.state = page.locator('#state');
        this.city = page.locator('#city');

        // Submit
        this.submit = page.locator('#submit');

        // Confirmation
        this.confirmation = page.locator('.modal-content');
    }

    // Enter first name
    async enterFirstName(fname) {
        await this.firstName.fill(fname);
    }

    // Enter last name
    async enterLastName(lname) {
        await this.lastName.fill(lname);
    }

    // Enter email
    async enterEmail(email) {
        await this.email.fill(email);
    }

    // Select gender
    async selectGender(gender) {
        if (gender === 'Male') {
            await this.maleRadio.locator('..').click();
        }
        else if (gender === 'Female') {
            await this.femaleRadio.locator('..').click();
        }
        else if (gender === 'Other') {
            await this.otherRadio.locator('..').click();
        }
    }

    // Enter mobile number
    async enterMobile(number) {
        await this.mobile.fill(number);
    }

    // Enter date of birth
    async enterDOB(date) {
        await this.dob.fill(date);
    }

    // Enter subject
    async enterSubject(subject) {
        await this.subject.fill(subject);
        await this.subject.press('Enter');
    }

    // Select hobbies
    async selectHobbies(hobby) {
        if (hobby === 'Sports') {
            await this.sport.locator('..').click();
        }
        else if (hobby === 'Reading') {
            await this.reading.locator('..').click();
        }
        else if (hobby === 'Music') {
            await this.music.locator('..').click();
        }
    }

    // Upload picture
    async uploadPicture(filePath) {
        await this.picture.setInputFiles(filePath);
    }

    // Enter address
    async enterAddress(address) {
        await this.currentAddress.fill(address);
    }

    // Select state
    async selectState(stateName) {
        await this.state.click();
        await this.page.getByText(stateName, { exact: true }).click();
    }

    // Select city
    async selectCity(cityName) {
        await this.city.click();
        await this.page.getByText(cityName, { exact: true }).click();
    }

    // Submit registration
    async submitForm() {
        await this.submit.click();
    }
}

module.exports = { Register };
