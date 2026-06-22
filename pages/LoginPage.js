class LoginPage {

    constructor(page) {
        this.page = page;

        this.usernameTextbox = '#user-name';
        this.passwordTextbox = '#password';
        this.loginButton = '#login-button';
        this.errorMessage = '[data-test="error"]';
    }

    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async enterUsername(username) {
        await this.page.fill(this.usernameTextbox, username);
    }

    async enterPassword(password) {
        await this.page.fill(this.passwordTextbox, password);
    }

    async clickLogin() {
        await this.page.click(this.loginButton);
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async getErrorMessage() {
        return await this.page.locator(this.errorMessage).textContent();
    }
}

module.exports = LoginPage;