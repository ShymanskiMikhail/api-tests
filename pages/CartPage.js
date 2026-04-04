class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    }

    async waitForCartLoad() {
        await this.page.waitForSelector('.cart_item', { timeout: 10000 }).catch(() => {});
    }

    async getCartItemNames() {
        await this.waitForCartLoad();
        const items = await this.cartItems.all();
        const itemNames = [];
        
        for (const item of items) {
            const name = await item.locator('.inventory_item_name').textContent();
            itemNames.push(name);
        }
        
        return itemNames;
    }

    async isItemInCart(expectedItemName) {
        const itemNames = await this.getCartItemNames();
        const found = itemNames.includes(expectedItemName);
        if (found) {
            console.log(`Товар "${expectedItemName}" найден в корзине`);
        } else {
            console.log(`Товар "${expectedItemName}" НЕ найден в корзине`);
        }
        return found;
    }

    async goToCheckout() {
        await this.checkoutButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.checkoutButton.click();
        console.log(`Нажата кнопка Checkout`);
        await this.page.waitForURL('**/checkout-step-one.html', { timeout: 10000 });
        console.log(`Переход на страницу ввода данных`);
    }
}

module.exports = { CartPage };