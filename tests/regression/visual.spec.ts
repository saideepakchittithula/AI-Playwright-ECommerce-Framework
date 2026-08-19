import { test, expect } from '../../fixtures/testFixtures';
import { USERS } from '../../utils/constants';

/**
 * Small, focused visual regression section (2-3 snapshots only, as required).
 * Baselines are generated on first run with:
 *   npx playwright test tests/regression/visual.spec.ts --update-snapshots
 */
test.describe('Visual Regression', () => {
  test('@regression @visual login page matches baseline screenshot', async ({
    loginPage,
    page,
  }) => {
    await loginPage.navigate();
    await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixelRatio: 0.02 });
  });

  test('@regression @visual products page matches baseline screenshot', async ({
    loginPage,
    productsPage,
    page,
  }) => {
    await loginPage.navigate();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await productsPage.verifyProductsPage();
    await expect(page).toHaveScreenshot('products-page.png', { maxDiffPixelRatio: 0.02 });
  });
});
