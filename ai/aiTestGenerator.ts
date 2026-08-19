import { ENV } from '../config/environment';
import { logger } from '../utils/logger';

export type Priority = 'Low' | 'Medium' | 'High';

export interface GeneratedTestCase {
  testCaseId: string;
  title: string;
  precondition: string;
  steps: string[];
  expectedResult: string;
  priority: Priority;
}

/**
 * AI Test Generator.
 *
 * Given a short feature description, produces structured test case outlines
 * (id, title, precondition, steps, expected result, priority). This is meant
 * to demonstrate how AI-assisted test design fits into the framework, not to
 * replace human test design review. Uses a deterministic mock generator when
 * no AI API key is configured, built from a small library of e-commerce test
 * patterns keyed off keywords in the feature description.
 */
export class AiTestGenerator {
  generate(featureDescription: string): GeneratedTestCase[] {
    if (ENV.AI_ENABLED && ENV.AI_API_KEY) {
      logger.info('AI_ENABLED=true, but this build uses the mock generator for reliability.');
      // Real integration point: send `featureDescription` to an LLM with a
      // prompt requesting a JSON array of GeneratedTestCase objects, parse it,
      // and return it here instead of the mock logic below.
    }
    return this.generateMock(featureDescription);
  }

  private generateMock(featureDescription: string): GeneratedTestCase[] {
    const description = featureDescription.toLowerCase();
    const prefix = 'TC-AI';

    if (description.includes('cart')) {
      return [
        {
          testCaseId: `${prefix}-001`,
          title: 'Add a single product to the cart',
          precondition: 'User is logged in and on the products page.',
          steps: [
            'Locate the target product card.',
            "Click the product's 'Add to cart' button.",
            'Open the cart icon.',
          ],
          expectedResult: 'The cart badge shows "1" and the product appears in the cart.',
          priority: 'High',
        },
        {
          testCaseId: `${prefix}-002`,
          title: 'Remove a product from the cart',
          precondition: 'User is logged in with at least one product already in the cart.',
          steps: ['Open the cart page.', "Click 'Remove' on the target product."],
          expectedResult:
            'The product is no longer listed and the cart badge count decreases by one.',
          priority: 'Medium',
        },
      ];
    }

    if (
      description.includes('login') ||
      description.includes('log in') ||
      description.includes('sign in')
    ) {
      return [
        {
          testCaseId: `${prefix}-001`,
          title: 'Successful login with valid credentials',
          precondition: 'User has a valid, non-locked account.',
          steps: [
            'Navigate to the login page.',
            'Enter a valid username and password.',
            "Click 'Login'.",
          ],
          expectedResult: 'User is redirected to the products page.',
          priority: 'High',
        },
        {
          testCaseId: `${prefix}-002`,
          title: 'Login is rejected for a locked-out account',
          precondition: 'User account has been locked by an administrator.',
          steps: [
            'Navigate to the login page.',
            'Enter the locked account credentials.',
            "Click 'Login'.",
          ],
          expectedResult:
            'An "account locked" error message is displayed and the user remains on the login page.',
          priority: 'High',
        },
      ];
    }

    if (description.includes('checkout') || description.includes('order')) {
      return [
        {
          testCaseId: `${prefix}-001`,
          title: 'Complete checkout with valid customer information',
          precondition: 'User is logged in with at least one product in the cart.',
          steps: [
            'Proceed to checkout from the cart page.',
            'Enter first name, last name, and postal code.',
            "Click 'Continue', review the order summary, then click 'Finish'.",
          ],
          expectedResult: 'An order confirmation message is displayed.',
          priority: 'High',
        },
      ];
    }

    // Generic fallback pattern for any other feature description.
    return [
      {
        testCaseId: `${prefix}-001`,
        title: `Happy path for: ${featureDescription}`,
        precondition: 'Application is available and the user is on the relevant page.',
        steps: [
          'Perform the primary user action described in the feature.',
          'Observe the resulting UI state.',
        ],
        expectedResult: 'The described feature behaves as expected with no errors.',
        priority: 'Medium',
      },
    ];
  }
}

export const aiTestGenerator = new AiTestGenerator();
