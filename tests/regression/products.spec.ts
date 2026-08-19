import { test, expect } from '../../fixtures/testFixtures';
import { PRODUCTS } from '../../utils/constants';
import {
  isAscending,
  isDescending,
  isAlphabeticalAscending,
  isAlphabeticalDescending,
} from '../../utils/helpers';

test.describe('Products - Regression', () => {
  test('@regression @critical products page loads with items', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.verifyProductsPage();
    const names = await authenticatedProductsPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
  });

  test('@regression product names are displayed for every item', async ({
    authenticatedProductsPage,
  }) => {
    const names = await authenticatedProductsPage.getProductNames();
    for (const name of names) {
      expect(name.trim().length).toBeGreaterThan(0);
    }
  });

  test('@regression product prices are displayed for every item', async ({
    authenticatedProductsPage,
  }) => {
    const prices = await authenticatedProductsPage.getProductPrices();
    expect(prices.length).toBeGreaterThan(0);
    for (const price of prices) {
      expect(price).toBeGreaterThan(0);
    }
  });

  test('@regression sorting products A to Z orders names alphabetically', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.sortProducts('NAME_A_TO_Z');
    const names = await authenticatedProductsPage.getProductNames();
    expect(isAlphabeticalAscending(names)).toBe(true);
  });

  test('@regression sorting products Z to A orders names reverse-alphabetically', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.sortProducts('NAME_Z_TO_A');
    const names = await authenticatedProductsPage.getProductNames();
    expect(isAlphabeticalDescending(names)).toBe(true);
  });

  test('@regression sorting products by price low to high orders prices ascending', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.sortProducts('PRICE_LOW_TO_HIGH');
    const prices = await authenticatedProductsPage.getProductPrices();
    expect(isAscending(prices)).toBe(true);
  });

  test('@regression sorting products by price high to low orders prices descending', async ({
    authenticatedProductsPage,
  }) => {
    await authenticatedProductsPage.sortProducts('PRICE_HIGH_TO_LOW');
    const prices = await authenticatedProductsPage.getProductPrices();
    expect(isDescending(prices)).toBe(true);
  });

  test('@regression opening a product shows its details', async ({
    authenticatedProductsPage,
    productDetailsPage,
  }) => {
    await authenticatedProductsPage.openProduct(PRODUCTS.BACKPACK);
    await productDetailsPage.verifyProductDetails(PRODUCTS.BACKPACK);
  });
});
