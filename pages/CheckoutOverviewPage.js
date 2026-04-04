class CheckoutOverviewPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.totalLabel = page.locator('.summary_total_label');
        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
    }

    async getOrderItemNames() {
        const items = await this.cartItems.all();
        const itemNames = [];
        
        for (const item of items) {
            const name = await item.locator('.inventory_item_name').textContent();
            itemNames.push(name);
        }
        
        return itemNames;
    }

    async getTotalAmount() {
        return await this.totalLabel.textContent();
    }

    async finishCheckout() {
        await this.finishButton.click();
        console.log(`Нажата кнопка Finish`);
    }
}

module.exports = { CheckoutOverviewPage };