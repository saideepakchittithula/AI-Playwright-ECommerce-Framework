import { test } from '../../fixtures/testFixtures';
import { USERS, PRODUCTS } from '../../utils/constants';
import { generateCustomerInfo } from '../../utils/testData';

test.describe('End-to-End Purchase - Smoke', () => {
  test('@smoke @critical user can log in, add a product, and complete checkout', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    const customer = generateCustomerInfo();

    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await productsPage.verifyProductsPage();

    await productsPage.addProductToCart(PRODUCTS.BACKPACK);
    await productsPage.openCart();
    await cartPage.verifyCart();
    await cartPage.verifyCartItem(PRODUCTS.BACKPACK);

    await cartPage.clickCheckout();
    await checkoutPage.enterCustomerInformation(customer);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOrderSummary();

    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderSuccess();
  });
});
