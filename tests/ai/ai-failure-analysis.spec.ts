import { test, expect } from '@playwright/test';
import { aiFailureAnalyzer } from '../../ai/aiFailureAnalyzer';

test.describe('AI Failure Analyzer', () => {
  test('@ai classifies a locator-related failure with a suggested locator', () => {
    const analysis = aiFailureAnalyzer.analyze({
      testName: 'add product to cart',
      errorMessage:
        "Error: strict mode violation: locator('.inventory_item_name') resolved to 6 elements",
      url: 'https://www.saucedemo.com/inventory.html',
    });

    expect(analysis.failureType).toBe('Locator');
    expect(analysis.severity).toBeDefined();
    expect(analysis.suggestedFix.length).toBeGreaterThan(0);
  });

  test('@ai classifies a timeout failure', () => {
    const analysis = aiFailureAnalyzer.analyze({
      testName: 'checkout flow',
      errorMessage: 'Timeout 10000ms exceeded while waiting for element to be visible',
      url: 'https://www.saucedemo.com/checkout-step-one.html',
    });

    expect(analysis.failureType).toBe('Timeout');
  });

  test('@ai classifies an assertion failure as high severity', () => {
    const analysis = aiFailureAnalyzer.analyze({
      testName: 'order confirmation',
      errorMessage: 'expect(received).toHaveText(expected) — Expected "Thank you for your order!"',
    });

    expect(analysis.failureType).toBe('Assertion');
    expect(analysis.severity).toBe('High');
  });
});
