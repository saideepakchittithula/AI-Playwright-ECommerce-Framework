import { expect, Locator, Page } from '@playwright/test';
import { SORT_OPTIONS } from '../utils/constants';

export class ProductsPage {
  readonly page: Page;
  readonly inventoryList: Locator;
  readonly inventoryItem: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItem = page.locator('.inventory_item');

    // SauceDemo sorting dropdown
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');

    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async verifyProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.inventoryList).toBeVisible();
  }

  async getProductNames(): Promise<string[]> {
    return await this.page
      .locator('.inventory_item_name')
      .allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.page
      .locator('.inventory_item_price')
      .allTextContents();

    return priceTexts.map((text) =>
      Number.parseFloat(text.replace('$', ''))
    );
  }

  private productCard(productName: string): Locator {
    return this.inventoryItem.filter({
      hasText: productName,
    });
  }

  async openProduct(productName: string): Promise<void> {
    await this.productCard(productName)
      .locator('.inventory_item_name')
      .click();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', {
        name: /add to cart/i,
      })
      .click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', {
        name: /remove/i,
      })
      .click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async sortProducts(
    option: keyof typeof SORT_OPTIONS
  ): Promise<void> {
    await expect(this.sortDropdown).toBeVisible();

    await this.sortDropdown.selectOption(
      SORT_OPTIONS[option]
    );
  }

  async getCartBadgeCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) {
      return 0;
    }

    const text = await this.cartBadge.textContent();

    return Number.parseInt(text ?? '0', 10);
  }
}