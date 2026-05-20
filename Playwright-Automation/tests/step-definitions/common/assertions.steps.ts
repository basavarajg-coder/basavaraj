/**
 * ============================================================================
 * COMMON ASSERTION STEP DEFINITIONS
 * ============================================================================
 * Common step definitions for assertions used across multiple features.
 * ============================================================================
 */

import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Page } from 'playwright';

/**
 * Verify page URL contains specific text
 * Example: Then I should be on a page containing "dashboard"
 */
Then('I should be on a page containing {string}', async function (text: string) {
  const page = this.page as Page;
  const currentUrl = page.url();
  expect(currentUrl).toContain(text);
});

/**
 * Verify element is visible
 * Example: Then I should see "Welcome" heading
 */
Then('I should see {string} {string}', async function (text: string, elementType: string) {
  // This will be implemented with specific element locators
  // For now, this is a placeholder
  throw new Error(`Assertion for "${elementType}" with text "${text}" not yet implemented`);
});

/**
 * Verify element is not visible
 * Example: Then I should not see "Error" message
 */
Then('I should not see {string} {string}', async function (text: string, elementType: string) {
  // This will be implemented with specific element locators
  // For now, this is a placeholder
  throw new Error(`Assertion for "${elementType}" with text "${text}" not yet implemented`);
});

