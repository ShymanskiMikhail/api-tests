const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { ClientInformationPage } = require('../pages/ClientInformationPage');
const { CheckoutOverviewPage } = require('../pages/CheckoutOverviewPage');
const { CheckoutCompletePage } = require('../pages/CheckoutCompletePage');

test.setTimeout(60000);

test.describe('E2E сценарий покупки', () => {
    
    test('Пользователь должен успешно совершить покупку самого дорогого товара @ui', async ({ page }) => {
        
        const loginPage = new LoginPage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);
        const clientInformationPage = new ClientInformationPage(page);
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        const checkoutCompletePage = new CheckoutCompletePage(page);
        
        console.log(`1. Открываем страницу логина...`);
        await loginPage.open();
        
        console.log(`2. Выполняем вход...`);
        await loginPage.login('standard_user', 'secret_sauce');
        
        console.log(`3. Получаем заголовок страницы...`);
        const pageTitle = await productPage.getPageTitle();
        await expect(pageTitle).toBe('Products');
        
        console.log(`4. Ищем и добавляем самый дорогой товар...`);
        const addedItemName = await productPage.addMostExpensiveItemToCart();
        
        console.log(`5. Переходим в корзину...`);
        await productPage.openCart();
        
        console.log(`6. Проверяем наличие товара в корзине...`);
        const isItemInCart = await cartPage.isItemInCart(addedItemName);
        await expect(isItemInCart).toBeTruthy();
        
        console.log(`7. Нажимаем Checkout...`);
        await cartPage.goToCheckout();
        
        console.log(`8. Заполняем данные пользователя...`);
        await clientInformationPage.fillUserInfo('Test', 'User', '12345');
        
        console.log(`9. Нажимаем Continue...`);
        await clientInformationPage.continueCheckout();
        
        console.log(`10. Проверяем товар в обзоре заказа...`);
        const orderItemNames = await checkoutOverviewPage.getOrderItemNames();
        await expect(orderItemNames).toContain(addedItemName);
        
        console.log(`11. Нажимаем Finish...`);
        await checkoutOverviewPage.finishCheckout();
        
        console.log(`12. Проверяем успешность заказа...`);
        const completionMessage = await checkoutCompletePage.getCompletionMessage();
        await expect(completionMessage).toBe('Thank you for your order!');
        
        console.log(`Заказ оформлен`);
    });
});

module.exports = { test };