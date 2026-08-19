import { faker } from '@faker-js/faker';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/**
 * Straightforward Faker-based data generation used directly by regression/smoke tests
 * (checkout customer info, etc). This is separate from ai/aiTestDataGenerator.ts, which
 * is the AI-flavored module with deterministic fallback behavior described in the README.
 */
export function generateCustomerInfo(): CustomerInfo {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
  };
}

export function generateEmail(): string {
  return faker.internet.email();
}

export function generateUsername(): string {
  return faker.internet.username();
}
