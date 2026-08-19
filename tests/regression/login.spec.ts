import { test } from '../../fixtures/testFixtures';
import { USERS, ERROR_MESSAGES } from '../../utils/constants';

test.describe('Login - Regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  // Data-driven negative login scenarios — one parameterized test instead of
  // three near-identical copies.
  const invalidLoginCases = [
    {
      name: 'invalid username',
      username: USERS.INVALID_USERNAME.username,
      password: USERS.INVALID_USERNAME.password,
      expectedError: ERROR_MESSAGES.INVALID_CREDENTIALS,
    },
    {
      name: 'invalid password',
      username: USERS.INVALID_PASSWORD.username,
      password: USERS.INVALID_PASSWORD.password,
      expectedError: ERROR_MESSAGES.INVALID_CREDENTIALS,
    },
    {
      name: 'empty username',
      username: '',
      password: USERS.STANDARD.password,
      expectedError: ERROR_MESSAGES.USERNAME_REQUIRED,
    },
    {
      name: 'empty password',
      username: USERS.STANDARD.username,
      password: '',
      expectedError: ERROR_MESSAGES.PASSWORD_REQUIRED,
    },
  ];

  for (const testCase of invalidLoginCases) {
    test(`@regression @negative login fails for ${testCase.name}`, async ({ loginPage }) => {
      await loginPage.login(testCase.username, testCase.password);
      await loginPage.verifyLoginError(testCase.expectedError);
    });
  }
});
