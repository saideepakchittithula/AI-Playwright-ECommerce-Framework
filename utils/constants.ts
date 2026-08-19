import usersData from '../test-data/users.json';
import productsData from '../test-data/products.json';

/**
 * Strongly-typed constants sourced from test-data/*.json.
 * Import USERS / PRODUCTS instead of hardcoding credentials or product names in tests.
 */
export const USERS = {
  STANDARD: usersData.standard,
  LOCKED: usersData.lockedOut,
  PROBLEM: usersData.problem,
  PERFORMANCE_GLITCH: usersData.performanceGlitch,
  INVALID_USERNAME: usersData.invalidUsername,
  INVALID_PASSWORD: usersData.invalidPassword,
};

export const PRODUCTS = {
  BACKPACK: productsData.backpack,
  BIKE_LIGHT: productsData.bikeLight,
  BOLT_TSHIRT: productsData.boltTShirt,
  FLEECE_JACKET: productsData.fleeceJacket,
  ONESIE: productsData.onesie,
  RED_TSHIRT: productsData.redTShirt,
};

export const ERROR_MESSAGES = {
  LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
  INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
  USERNAME_REQUIRED: 'Epic sadface: Username is required',
  PASSWORD_REQUIRED: 'Epic sadface: Password is required',
  FIRST_NAME_REQUIRED: 'Error: First Name is required',
  LAST_NAME_REQUIRED: 'Error: Last Name is required',
  POSTAL_CODE_REQUIRED: 'Error: Postal Code is required',
};

export const SORT_OPTIONS = {
  NAME_A_TO_Z: 'az',
  NAME_Z_TO_A: 'za',
  PRICE_LOW_TO_HIGH: 'lohi',
  PRICE_HIGH_TO_LOW: 'hilo',
};

export const ROUTES = {
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
  CHECKOUT_STEP_ONE: '/checkout-step-one.html',
  CHECKOUT_STEP_TWO: '/checkout-step-two.html',
  CHECKOUT_COMPLETE: '/checkout-complete.html',
};
