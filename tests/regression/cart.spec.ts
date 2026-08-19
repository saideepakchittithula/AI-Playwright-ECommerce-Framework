import { test, expect } from '../../fixtures/testFixtures';
import { PRODUCTS } from '../../utils/constants';

test.describe('Cart - Regression', () => {
  test('@regression @critical adding one product updates the cart badge', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    expect(await authenticatedProductsPage.getCartBadgeCount()).toBe(1);
  });

  test('@regression adding multiple products updates the cart badge accordingly', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BIKE_LIGHT);
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BOLT_TSHIRT);
    expect(await authenticatedProductsPage.getCartBadgeCount()).toBe(3);
  });

  test('@regression removing a product from the products page updates the badge', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BIKE_LIGHT);
    await authenticatedProductsPage.removeProductFromCart(PRODUCTS.BACKPACK);
    expect(await authenticatedProductsPage.getCartBadgeCount()).toBe(1);
  });

  test('@regression cart contains exactly the products that were added', async ({
    authenticatedProductsPage,
    cartPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.addProductToCart(PRODUCTS.FLEECE_JACKET);
    await authenticatedProductsPage.openCart();

    await cartPage.verifyCart();
    const items = await cartPage.getCartItems();
    expect(items.sort()).toEqual([PRODUCTS.BACKPACK, PRODUCTS.FLEECE_JACKET].sort());
  });

  test('@regression removing an item from the cart page removes it from the list', async ({
    authenticatedProductsPage,
    cartPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.addProductToCart(PRODUCTS.ONESIE);
    await authenticatedProductsPage.openCart();

    await cartPage.removeItem(PRODUCTS.ONESIE);
    const items = await cartPage.getCartItems();
    expect(items).toEqual([PRODUCTS.BACKPACK]);
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('@regression cart contents persist while navigating to product details and back', async ({
    authenticatedProductsPage,
    productDetailsPage,
  }) => {
    await authenticatedProductsPage.addProductToCart(PRODUCTS.BACKPACK);
    await authenticatedProductsPage.openProduct(PRODUCTS.BIKE_LIGHT);
    await productDetailsPage.verifyProductDetails(PRODUCTS.BIKE_LIGHT);
    await productDetailsPage.backToProducts();

    expect(await authenticatedProductsPage.getCartBadgeCount()).toBe(1);
  });
});
