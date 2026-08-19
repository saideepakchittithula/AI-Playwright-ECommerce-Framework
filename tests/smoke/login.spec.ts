import { test, expect } from '../../fixtures/testFixtures';
import { USERS, ERROR_MESSAGES } from '../../utils/constants';

test.describe('Login - Smoke', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('@smoke @critical valid login redirects to the products page', async ({
    loginPage,
    productsPage,
  }) => {
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await productsPage.verifyProductsPage();
  });

  test('@smoke @negative locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(USERS.LOCKED.username, USERS.LOCKED.password);
    await loginPage.verifyLoginError(ERROR_MESSAGES.LOCKED_OUT);
    await expect(loginPage.page).toHaveURL(/saucedemo\.com\/?$/);
  });
});
