import { test, expect } from '../../fixtures/testFixtures';
import { PRODUCTS } from '../../utils/constants';

test.describe('Negative & Misc Scenarios - Regression', () => {
  test('@regression @negative canceling checkout returns the user to the cart page', async ({
    authenticatedProductsPage,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.cancelButton.click();
    await cartPage.verifyCart();
  });

  test('@regression network mocking: product images can be intercepted with page.route()', async ({
    authenticatedProductsPage,
    page,
  }) => {
    // Demonstrates Playwright network interception per the framework's requirement
    // to mock responses locally rather than depend on an external/unavailable API.
    let interceptedRequests = 0;

    await page.route('**/*.jpg', async (route) => {
      interceptedRequests += 1;
      await route.fulfill({
        status: 200,
        contentType: 'image/jpeg',
        body: Buffer.from(''),
      });
    });

    await page.reload();
    await authenticatedProductsPage.verifyProductsPage();

    const names = await authenticatedProductsPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(interceptedRequests).toBeGreaterThan(0);
  });
});
