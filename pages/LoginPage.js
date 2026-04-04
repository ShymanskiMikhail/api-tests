class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('[placeholder="Password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async open() {
        await this.page.goto('https://www.saucedemo.com/');
        console.log(`Открыта страница логина`);
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        console.log(`Выполнен вход с логином: ${username}`);
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    async isErrorMessageVisible() {
        return await this.errorMessage.isVisible();
    }
}

module.exports = { LoginPage };