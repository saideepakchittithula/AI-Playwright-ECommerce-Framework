import { test, expect } from '../../fixtures/testFixtures';
import { aiTestDataGenerator } from '../../ai/aiTestDataGenerator';
import { aiTestGenerator } from '../../ai/aiTestGenerator';
import { aiLocatorAdvisor } from '../../ai/aiLocatorAdvisor';

test.describe('AI Test Data & Test Generation', () => {
  test('@ai generated test data contains all required checkout fields', () => {
    const data = aiTestDataGenerator.generate();

    expect(data.firstName.length).toBeGreaterThan(0);
    expect(data.lastName.length).toBeGreaterThan(0);
    expect(data.postalCode.length).toBeGreaterThan(0);
    expect(data.email).toContain('@');
    expect(data.username.length).toBeGreaterThan(0);
  });

  test('@ai generated test data works end-to-end in a real checkout', async ({
    authenticatedProductsPage,
    cartPage,
    checkoutPage,
  }) => {
    const data = aiTestDataGenerator.generate();

    await authenticatedProductsPage.addProductToCart('Sauce Labs Backpack');
    await authenticatedProductsPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.enterCustomerInformation(data);
    await checkoutPage.continueCheckout();
    await checkoutPage.verifyOrderSummary();
  });

  test('@ai test generator produces structured cases for a login feature description', () => {
    const cases = aiTestGenerator.generate('User should be able to log in with valid credentials');

    expect(cases.length).toBeGreaterThan(0);
    for (const testCase of cases) {
      expect(testCase.testCaseId).toMatch(/^TC-AI-\d+$/);
      expect(testCase.steps.length).toBeGreaterThan(0);
      expect(['Low', 'Medium', 'High']).toContain(testCase.priority);
    }
  });

  test('@ai locator advisor prefers getByRole when a role and accessible name are present', () => {
    const suggestion = aiLocatorAdvisor.suggestFromHtml(
      '<button role="button" data-test="add-to-cart">Add to cart</button>',
    );
    expect(suggestion.strategy).toBe('getByRole');
    expect(suggestion.code).toContain('getByRole');
  });
});
