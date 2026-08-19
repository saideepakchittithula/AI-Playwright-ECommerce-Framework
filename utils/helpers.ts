import { Page } from '@playwright/test';

/**
 * Small, generic test helpers used across page objects and tests.
 */

/** Parses a SauceDemo price string like "$29.99" into a number. */
export function parsePrice(priceText: string): number {
  const numeric = priceText.replace('$', '').trim();
  const value = Number.parseFloat(numeric);
  if (Number.isNaN(value)) {
    throw new Error(`Unable to parse price from "${priceText}"`);
  }
  return value;
}

/** Returns true if the array is sorted ascending. */
export function isAscending(values: number[]): boolean {
  return values.every((value, index) => index === 0 || values[index - 1] <= value);
}

/** Returns true if the array is sorted descending. */
export function isDescending(values: number[]): boolean {
  return values.every((value, index) => index === 0 || values[index - 1] >= value);
}

/** Returns true if the string array is sorted alphabetically ascending. */
export function isAlphabeticalAscending(values: string[]): boolean {
  const sorted = [...values].sort((a, b) => a.localeCompare(b));
  return JSON.stringify(sorted) === JSON.stringify(values);
}

/** Returns true if the string array is sorted alphabetically descending. */
export function isAlphabeticalDescending(values: string[]): boolean {
  const sorted = [...values].sort((a, b) => b.localeCompare(a));
  return JSON.stringify(sorted) === JSON.stringify(values);
}

/** Captures a timestamped screenshot path for failure diagnostics. */
export async function captureDebugScreenshot(page: Page, name: string): Promise<string> {
  const path = `test-results/debug-${name}-${Date.now()}.png`;
  await page.screenshot({ path, fullPage: true });
  return path;
}
