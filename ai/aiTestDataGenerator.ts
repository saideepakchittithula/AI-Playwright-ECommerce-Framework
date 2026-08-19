import { faker } from '@faker-js/faker';
import { ENV } from '../config/environment';
import { logger } from '../utils/logger';

export interface GeneratedTestData {
  firstName: string;
  lastName: string;
  postalCode: string;
  email: string;
  username: string;
}

/**
 * AI Test Data Generator.
 *
 * When AI_ENABLED=true and an AI_API_KEY is configured, this module could call
 * out to an LLM to generate more "creative" / edge-case realistic data. To keep
 * the framework fully runnable without any external credentials, it currently
 * always uses a deterministic, Faker-based fallback generator. The AI-enabled
 * code path is stubbed out and documented below so it's clear where a real
 * integration would go.
 */
export class AiTestDataGenerator {
  generate(seed?: number): GeneratedTestData {
    if (ENV.AI_ENABLED && ENV.AI_API_KEY) {
      logger.info(
        'AI_ENABLED=true, but this build uses the deterministic generator for reliability.',
      );
      // Real integration point: call an LLM (e.g. via the Anthropic Messages API)
      // with a prompt asking for realistic e-commerce checkout data, parse the
      // JSON response, and return it here instead of falling through below.
    }
    return this.generateDeterministic(seed);
  }

  generateBatch(count: number): GeneratedTestData[] {
    return Array.from({ length: count }, (_, index) => this.generate(index));
  }

  private generateDeterministic(seed?: number): GeneratedTestData {
    if (seed !== undefined) {
      faker.seed(seed);
    }

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      firstName,
      lastName,
      postalCode: faker.location.zipCode('#####'),
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      username: faker.internet.username({ firstName, lastName }).toLowerCase(),
    };
  }
}

export const aiTestDataGenerator = new AiTestDataGenerator();
