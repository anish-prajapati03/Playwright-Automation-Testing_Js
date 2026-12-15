class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = '//input[@name="username"]';
        this.password = '//input[@name="password"]';
        this.loginbutton = '//button[@type="submit"]';
    }

    async logintoApp() {
        await this.page.locator(this.username).fill('Admin');
        await this.page.locator(this.password).fill('admin123');
        await this.page.locator(this.loginbutton).click();
        await this.page.pause();
    }
}

export default LoginPage;
