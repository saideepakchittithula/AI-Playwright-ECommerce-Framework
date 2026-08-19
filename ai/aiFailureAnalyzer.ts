import { ENV } from '../config/environment';
import { logger } from '../utils/logger';

export type FailureType = 'Locator' | 'Timeout' | 'Assertion' | 'Network' | 'Unknown';
export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface FailureContext {
  testName: string;
  errorMessage: string;
  stackTrace?: string;
  url?: string;
  screenshotPath?: string;
  tracePath?: string;
}

export interface FailureAnalysis {
  testName: string;
  failureType: FailureType;
  rootCause: string;
  suggestedFix: string;
  suggestedLocator?: string;
  severity: Severity;
  url?: string;
  screenshotPath?: string;
  tracePath?: string;
}

/**
 * AI Failure Analyzer.
 *
 * Inspects a failed test's error message/stack trace and returns a structured
 * analysis. Like the other AI modules, this uses a deterministic rule-based
 * classifier when AI_ENABLED=false or no AI_API_KEY is present, so failure
 * analysis works identically in CI and locally without any external service.
 */
export class AiFailureAnalyzer {
  analyze(context: FailureContext): FailureAnalysis {
    if (ENV.AI_ENABLED && ENV.AI_API_KEY) {
      logger.info('AI_ENABLED=true, but this build uses the rule-based analyzer for reliability.');
      // Real integration point: send `context` to an LLM and parse a structured
      // JSON response matching FailureAnalysis instead of the rules below.
    }
    return this.analyzeWithRules(context);
  }

  private analyzeWithRules(context: FailureContext): FailureAnalysis {
    const message = context.errorMessage.toLowerCase();

    if (message.includes('timeout') && message.includes('waiting for')) {
      return {
        testName: context.testName,
        failureType: 'Timeout',
        rootCause: 'Element did not appear/become actionable within the configured timeout.',
        suggestedFix:
          'Verify the element still exists in the DOM, check for slow network/page load, or increase actionTimeout for this action.',
        suggestedLocator: this.extractLocatorHint(context.errorMessage),
        severity: 'Medium',
        url: context.url,
        screenshotPath: context.screenshotPath,
        tracePath: context.tracePath,
      };
    }

    if (
      message.includes('locator') ||
      message.includes('selector') ||
      message.includes('strict mode violation')
    ) {
      return {
        testName: context.testName,
        failureType: 'Locator',
        rootCause:
          'The locator did not resolve to exactly one matching element (app markup likely changed).',
        suggestedFix:
          'Use getByRole with an accessible name, or scope the locator with .filter({ hasText }).',
        suggestedLocator: this.extractLocatorHint(context.errorMessage),
        severity: 'Medium',
        url: context.url,
        screenshotPath: context.screenshotPath,
        tracePath: context.tracePath,
      };
    }

    if (message.includes('expect') || message.includes('tobe') || message.includes('tohave')) {
      return {
        testName: context.testName,
        failureType: 'Assertion',
        rootCause:
          'The actual value did not match the expected value — possible functional regression or stale test data.',
        suggestedFix:
          'Confirm the expected value against current app behavior and update the assertion or fix the underlying bug.',
        severity: 'High',
        url: context.url,
        screenshotPath: context.screenshotPath,
        tracePath: context.tracePath,
      };
    }

    if (
      message.includes('net::') ||
      message.includes('econnrefused') ||
      message.includes('failed to fetch')
    ) {
      return {
        testName: context.testName,
        failureType: 'Network',
        rootCause:
          'A network request failed (connectivity issue, blocked request, or unavailable endpoint).',
        suggestedFix:
          'Check base URL/network access, and confirm any mocked routes with page.route() are still correctly configured.',
        severity: 'High',
        url: context.url,
        screenshotPath: context.screenshotPath,
        tracePath: context.tracePath,
      };
    }

    return {
      testName: context.testName,
      failureType: 'Unknown',
      rootCause: 'Unable to classify this failure from the error message alone.',
      suggestedFix: 'Inspect the trace and screenshot for more context, then re-run with --debug.',
      severity: 'Low',
      url: context.url,
      screenshotPath: context.screenshotPath,
      tracePath: context.tracePath,
    };
  }

  private extractLocatorHint(errorMessage: string): string | undefined {
    const match =
      errorMessage.match(/locator\(['"`](.+?)['"`]\)/i) || errorMessage.match(/getBy\w+\([^)]*\)/i);
    return match ? match[0] : undefined;
  }
}

export const aiFailureAnalyzer = new AiFailureAnalyzer();
