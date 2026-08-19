import { ENV } from '../config/environment';
import { logger } from '../utils/logger';

export type LocatorStrategy =
  'getByRole' | 'getByLabel' | 'getByTestId' | 'getByPlaceholder' | 'getByText' | 'css' | 'xpath';

export interface LocatorSuggestion {
  strategy: LocatorStrategy;
  code: string;
  reason: string;
}

interface ElementDescriptor {
  tag?: string;
  role?: string;
  accessibleName?: string;
  testId?: string;
  placeholder?: string;
  label?: string;
  text?: string;
}

/**
 * AI Locator Advisor.
 *
 * Given a small description of an element (parsed from a snippet of HTML, or
 * provided directly), suggests the best Playwright locator following the
 * priority order: getByRole > getByLabel > getByTestId > getByPlaceholder >
 * getByText > CSS > XPath. XPath is never suggested unless nothing else is
 * available. Uses a deterministic heuristic engine so it needs no AI API key.
 */
export class AiLocatorAdvisor {
  suggestFromHtml(html: string): LocatorSuggestion {
    if (ENV.AI_ENABLED && ENV.AI_API_KEY) {
      logger.info('AI_ENABLED=true, but this build uses the heuristic advisor for reliability.');
      // Real integration point: send `html` to an LLM and parse a structured
      // JSON LocatorSuggestion instead of the heuristics below.
    }
    const descriptor = this.parseDescriptor(html);
    return this.suggest(descriptor);
  }

  suggest(descriptor: ElementDescriptor): LocatorSuggestion {
    if (descriptor.role && descriptor.accessibleName) {
      return {
        strategy: 'getByRole',
        code: `page.getByRole('${descriptor.role}', { name: '${descriptor.accessibleName}' })`,
        reason: 'Role + accessible name is the most resilient, user-facing locator.',
      };
    }

    if (descriptor.label) {
      return {
        strategy: 'getByLabel',
        code: `page.getByLabel('${descriptor.label}')`,
        reason: 'A form control with an associated label should be targeted via getByLabel.',
      };
    }

    if (descriptor.testId) {
      return {
        strategy: 'getByTestId',
        code: `page.getByTestId('${descriptor.testId}')`,
        reason:
          'A stable data-test/data-testid attribute is explicit and resistant to markup changes.',
      };
    }

    if (descriptor.placeholder) {
      return {
        strategy: 'getByPlaceholder',
        code: `page.getByPlaceholder('${descriptor.placeholder}')`,
        reason: 'Placeholder text is user-facing and reasonably stable for text inputs.',
      };
    }

    if (descriptor.text) {
      return {
        strategy: 'getByText',
        code: `page.getByText('${descriptor.text}')`,
        reason: 'No role, label, test id, or placeholder available — falling back to visible text.',
      };
    }

    if (descriptor.tag) {
      return {
        strategy: 'css',
        code: `page.locator('${descriptor.tag}')`,
        reason:
          'No accessible attributes found; CSS tag selector used as a last resort before XPath.',
      };
    }

    return {
      strategy: 'xpath',
      code: `page.locator('xpath=//*')`,
      reason:
        'No usable attributes were found at all — XPath is the last resort and should be replaced once the markup exposes better hooks (add a data-test attribute if possible).',
    };
  }

  /** Very small heuristic HTML parser — enough to demo the advisor without a full HTML parser dependency. */
  private parseDescriptor(html: string): ElementDescriptor {
    const tagMatch = html.match(/^<(\w+)/);
    const roleAttr = html.match(/role=["']([^"']+)["']/);
    const ariaLabel = html.match(/aria-label=["']([^"']+)["']/);
    const testIdAttr =
      html.match(/data-testid=["']([^"']+)["']/) || html.match(/data-test=["']([^"']+)["']/);
    const placeholderAttr = html.match(/placeholder=["']([^"']+)["']/);
    const labelAttr = html.match(/<label[^>]*>([^<]+)<\/label>/);
    const textContent = html.match(/>([^<>]{1,60})<\/\w+>/);

    const tag = tagMatch?.[1];
    const inferredRole =
      roleAttr?.[1] ??
      (tag === 'button'
        ? 'button'
        : tag === 'a'
          ? 'link'
          : tag === 'input'
            ? 'textbox'
            : undefined);

    return {
      tag,
      role: inferredRole,
      accessibleName: ariaLabel?.[1] ?? textContent?.[1]?.trim(),
      testId: testIdAttr?.[1],
      placeholder: placeholderAttr?.[1],
      label: labelAttr?.[1],
      text: textContent?.[1]?.trim(),
    };
  }
}

export const aiLocatorAdvisor = new AiLocatorAdvisor();
