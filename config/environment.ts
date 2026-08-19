import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Central environment configuration.
 * Reads from process.env (populated from .env via dotenv) with safe defaults,
 * so the framework runs out of the box even without a .env file.
 */
export const ENV = {
  BASE_URL: process.env.BASE_URL || 'https://www.saucedemo.com',
  TEST_ENV: process.env.TEST_ENV || 'qa',
  AI_ENABLED: (process.env.AI_ENABLED || 'false').toLowerCase() === 'true',
  AI_API_KEY: process.env.AI_API_KEY || '',
  CI: !!process.env.CI,
};

export default ENV;
