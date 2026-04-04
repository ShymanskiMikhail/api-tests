class ClientInformationPage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.firstNameInputAlt = page.locator('#first-name');
        this.lastNameInputAlt = page.locator('#last-name');
        this.postalCodeInputAlt = page.locator('#postal-code');
    }

    async waitForPageLoad() {
        await this.page.waitForSelector('[data-test="firstName"], #first-name', { timeout: 10000 });
        console.log(`Страница ввода данных загружена`);
    }

    async fillUserInfo(firstName, lastName, postalCode) {
        await this.waitForPageLoad();
        
        try {
            await this.firstNameInput.waitFor({ state: 'visible', timeout: 5000 });
            await this.firstNameInput.fill(firstName);
        } catch (error) {
            await this.firstNameInputAlt.fill(firstName);
        }
        console.log(`Введено имя: ${firstName}`);
        
        await this.page.waitForTimeout(500);
        
        try {
            await this.lastNameInput.waitFor({ state: 'visible', timeout: 5000 });
            await this.lastNameInput.fill(lastName);
        } catch (error) {
            await this.lastNameInputAlt.fill(lastName);
        }
        console.log(`Введена фамилия: ${lastName}`);
        
        await this.page.waitForTimeout(500);
        
        try {
            await this.postalCodeInput.waitFor({ state: 'visible', timeout: 5000 });
            await this.postalCodeInput.fill(postalCode);
        } catch (error) {
            await this.postalCodeInputAlt.fill(postalCode);
        }
        console.log(`Введен индекс: ${postalCode}`);
        
        await this.page.waitForTimeout(500);
    }

    async continueCheckout() {
        await this.continueButton.click();
        console.log(`Нажата кнопка Continue`);
    }
}

module.exports = { ClientInformationPage };