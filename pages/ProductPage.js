class ProductPage {
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.inventoryItems = page.locator('.inventory_item');
    }

    async waitForPageLoad() {
        await this.page.waitForSelector('.inventory_item', { timeout: 10000 });
        console.log(`Товары загружены`);
    }

    async getPageTitle() {
        const title = await this.pageTitle.textContent();
        console.log(`Заголовок страницы: ${title}`);
        return title;
    }

    async addMostExpensiveItemToCart() {
        await this.waitForPageLoad();
        
        const items = await this.inventoryItems.all();
        let mostExpensivePrice = 0;
        let mostExpensiveItem = null;
        let mostExpensiveName = '';
        
        console.log(`Найдено товаров: ${items.length}`);
        
        for (const item of items) {
            const priceElement = item.locator('.inventory_item_price');
            const priceText = await priceElement.textContent();
            const price = parseFloat(priceText.replace('$', ''));
            
            const nameElement = item.locator('.inventory_item_name');
            const name = await nameElement.textContent();
            
            console.log(`Товар: ${name}, Цена: $${price}`);
            
            if (price > mostExpensivePrice) {
                mostExpensivePrice = price;
                mostExpensiveItem = item;
                mostExpensiveName = name;
            }
        }
        
        console.log(`Самый дорогой товар: ${mostExpensiveName}, Цена: $${mostExpensivePrice}`);
        
        const addButton = mostExpensiveItem.locator('button');
        await addButton.click();
        
        console.log(`Товар "${mostExpensiveName}" добавлен в корзину`);
        
        return mostExpensiveName;
    }

    async openCart() {
        await this.cartIcon.click();
        console.log(`Перешли в корзину`);
    }
}

module.exports = { ProductPage };