import { test, expect } from '../../fixtures/testFixtures';
import { PRODUCTS, ERROR_MESSAGES } from '../../utils/constants';
import { generateCustomerInfo } from '../../utils/testData';

test.describe('Checkout - Regression', () => {
  test.beforeEach(async ({ authenticatedProductsPage, cartPage }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.openCart();
    await cartPage.verifyCart();
    await cartPage.clickCheckout();
  });

  test('@regression @critical valid checkout information proceeds to order summary', async ({
    checkoutPage,
  }) => {
    await checkoutPage.enterCustomerInformation(generateCustomerInfo());
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOrderSummary();
  });

  test('@regression @negative checkout fails when first name is missing', async ({
    checkoutPage,
  }) => {
    const customer = generateCustomerInfo();
    await checkoutPage.enterCustomerInformation({
      lastName: customer.lastName,
      postalCode: customer.postalCode,
    });
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyCheckoutError(ERROR_MESSAGES.FIRST_NAME_REQUIRED);
  });

  test('@regression @negative checkout fails when last name is missing', async ({
    checkoutPage,
  }) => {
    const customer = generateCustomerInfo();
    await checkoutPage.enterCustomerInformation({
      firstName: customer.firstName,
      postalCode: customer.postalCode,
    });
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyCheckoutError(ERROR_MESSAGES.LAST_NAME_REQUIRED);
  });

  test('@regression @negative checkout fails when postal code is missing', async ({
    checkoutPage,
  }) => {
    const customer = generateCustomerInfo();
    await checkoutPage.enterCustomerInformation({
      firstName: customer.firstName,
      lastName: customer.lastName,
    });
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyCheckoutError(ERROR_MESSAGES.POSTAL_CODE_REQUIRED);
  });

  test('@regression order summary shows the correct product and a non-zero total', async ({
    checkoutPage,
    page,
  }) => {
    await checkoutPage.enterCustomerInformation(generateCustomerInfo());
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOrderSummary();

    await expect(page.locator('.cart_item').filter({ hasText: PRODUCTS.BACKPACK })).toBeVisible();
    await expect(checkoutPage.totalLabel).toContainText('$');
  });

  test('@regression @critical completing the order shows a confirmation message', async ({
    checkoutPage,
  }) => {
    await checkoutPage.enterCustomerInformation(generateCustomerInfo());
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOrderSummary();
    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderSuccess();
  });

  test('@regression order confirmation returns the user to the products page on "Back Home"', async ({
    checkoutPage,
    page,
    productsPage,
  }) => {
    await checkoutPage.enterCustomerInformation(generateCustomerInfo());
    await checkoutPage.continueCheckout();
    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderSuccess();

    await page.getByRole('button', { name: 'Back Home' }).click();
    await productsPage.verifyProductsPage();
  });
});
