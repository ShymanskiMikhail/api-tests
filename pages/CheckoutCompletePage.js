class CheckoutCompletePage {
    constructor(page) {
        this.page = page;
        this.completeHeader = page.locator('.complete-header');
        this.completeText = page.locator('.complete-text');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
        this.ponyExpressImage = page.locator('.pony_express');
    }

    async getCompletionMessage() {
        const message = await this.completeHeader.textContent();
        console.log(`Сообщение об успешном заказе: ${message}`);
        return message;
    }

    async isOrderComplete() {
        const message = await this.getCompletionMessage();
        const isComplete = message === 'Thank you for your order!';
        if (isComplete) {
            console.log(`Заказ успешно оформлен!`);
        }
        return isComplete;
    }

    async backToHome() {
        await this.backHomeButton.click();
        console.log(`Возврат на главную страницу`);
    }
}

module.exports = { CheckoutCompletePage };