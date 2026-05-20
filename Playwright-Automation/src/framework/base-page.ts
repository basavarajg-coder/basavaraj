/**
 * ============================================================================
 * BASE PAGE OBJECT CLASS
 * ============================================================================
 * This is the base class that all Page Object classes should extend.
 * 
 * Features:
 * - Common functionality shared by all page objects
 * - Integrated logging support for artifact generation
 * - Reusable methods (navigation, waits, common actions)
 * - Automatic error context for debugging
 * ============================================================================
 */

import { Page, Locator } from '@playwright/test';
import { logToFile } from '../utils/test-logger';
import {
  logPopupValidation,
  logErrorValidation,
  logValueValidation,
  logLocatorVerification,
  logFormFieldValidation,
  logStatusValidation,
} from '../utils/validation-logger';
import {
  logLocatorUsage,
  logLocatorResult,
  logElementStateBeforeInteraction,
} from '../utils/locator-logger';

export class BasePage {
  protected readonly page: Page;
  protected readonly logEntries: string[] = [];

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Log an action for artifact generation
   * Logs to file instead of console to keep terminal output clean
   */
  protected log(action: string, details?: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `${action}${details ? ` - ${details}` : ''}`;
    this.logEntries.push(`[${timestamp}] ${logEntry}`);
    
    // Log to file instead of console (keeps terminal clean)
    logToFile(logEntry);
  }

  /**
   * Get all log entries (used by artifact generator)
   */
  getLogs(): string[] {
    return [...this.logEntries];
  }

  /**
   * Log locator usage
   * Helper method for Page Objects to log locator interactions
   * 
   * @param locatorName - Name/description of the locator
   * @param locatorValue - Value passed to locator
   * @param strategy - Locator strategy used
   */
  protected logLocatorUsage(locatorName: string, locatorValue: string, strategy: string): void {
    logLocatorUsage(locatorName, locatorValue, strategy);
  }

  /**
   * Log locator result
   * Helper method for Page Objects to log locator results
   * 
   * @param locatorName - Name/description of the locator
   * @param found - Whether element was found
   * @param visible - Whether element is visible (if found)
   * @param enabled - Whether element is enabled (if found)
   * @param text - Element text/content (if found)
   */
  protected logLocatorResult(
    locatorName: string,
    found: boolean,
    visible?: boolean,
    enabled?: boolean,
    text?: string
  ): void {
    logLocatorResult(locatorName, found, visible, enabled, text);
  }

  /**
   * Log element state before interaction
   * Helper method for Page Objects to log element state before clicking/filling
   * 
   * @param locatorName - Name/description of the locator
   * @param visible - Whether element is visible
   * @param enabled - Whether element is enabled
   * @param text - Element text/content
   */
  protected logElementStateBeforeInteraction(
    locatorName: string,
    visible: boolean,
    enabled: boolean,
    text?: string
  ): void {
    logElementStateBeforeInteraction(locatorName, visible, enabled, text);
  }

  /**
   * ============================================================================
   * VALIDATION LOGGING HELPERS
   * ============================================================================
   * These methods log important locator validations to file.
   * Use these methods when verifying popups, errors, values, or locator correctness.
   * 
   * DO NOT use these for UI interactions (button clicks, navigation, etc.)
   * ============================================================================
   */

  /**
   * Log popup message validation
   * Use when verifying success/error/warning popups
   */
  protected logPopupValidation(
    description: string,
    expectedMessage: string,
    actualMessage: string,
    status: 'passed' | 'failed'
  ): void {
    logPopupValidation(description, expectedMessage, actualMessage, status, this.page.url());
  }

  /**
   * Log error text validation
   * Use when verifying error messages displayed in UI
   */
  protected logErrorValidation(
    description: string,
    locator: string,
    expectedError: string,
    actualError: string,
    status: 'passed' | 'failed'
  ): void {
    logErrorValidation(description, locator, expectedError, actualError, status, this.page.url());
  }

  /**
   * Log value assertion (text content, attribute values)
   * Use when verifying that a locator captures expected data
   */
  protected logValueValidation(
    description: string,
    locator: string,
    expectedValue: string,
    actualValue: string,
    status: 'passed' | 'failed'
  ): void {
    logValueValidation(description, locator, expectedValue, actualValue, status, this.page.url());
  }

  /**
   * Log locator verification result
   * Use when verifying that a locator exists and is working correctly
   */
  protected logLocatorVerification(
    description: string,
    locator: string,
    status: 'passed' | 'failed',
    details?: string
  ): void {
    logLocatorVerification(description, locator, status, details, this.page.url());
  }

  /**
   * Log form field value validation
   * Use when verifying form field values are set correctly
   */
  protected logFormFieldValidation(
    description: string,
    fieldName: string,
    expectedValue: string,
    actualValue: string,
    status: 'passed' | 'failed'
  ): void {
    logFormFieldValidation(description, fieldName, expectedValue, actualValue, status, this.page.url());
  }

  /**
   * Log status/state validation
   * Use when verifying element states (enabled/disabled, visible/hidden, checked/unchecked)
   */
  protected logStatusValidation(
    description: string,
    locator: string,
    expectedStatus: string,
    actualStatus: string,
    status: 'passed' | 'failed'
  ): void {
    logStatusValidation(description, locator, expectedStatus, actualStatus, status, this.page.url());
  }

  /**
   * Navigate to a URL
   */
  async navigateTo(url: string): Promise<void> {
    this.log('Navigate', url);
    await this.page.goto(url);
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad(): Promise<void> {
    this.log('Wait for page load');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout?: number): Promise<Locator> {
    this.log('Wait for element', selector);
    const locator = this.page.locator(selector);
    await locator.waitFor({ state: 'visible', timeout });
    return locator;
  }

  /**
   * Click an element
   */
  async click(selector: string): Promise<void> {
    this.log('Click', selector);
    await this.page.locator(selector).click();
  }

  /**
   * Fill an input field
   */
  async fill(selector: string, value: string): Promise<void> {
    this.log('Fill', `${selector} with value: ${value.substring(0, 20)}...`);
    await this.page.locator(selector).fill(value);
  }

  /**
   * Get text content of an element
   */
  async getText(selector: string): Promise<string> {
    this.log('Get text', selector);
    return await this.page.locator(selector).textContent() || '';
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector: string): Promise<boolean> {
    this.log('Check visibility', selector);
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Take a screenshot (for debugging)
   */
  async takeScreenshot(name: string): Promise<void> {
    this.log('Take screenshot', name);
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Click button by its visible text
   * Follows locator priority: getByRole with name
   */
  async clickButtonByText(text: string): Promise<void> {
    this.log('Click button by text', text);
    await this.page.getByRole('button', { name: text }).click();
  }

  /**
   * Fill input field by its associated label
   * Follows locator priority: getByLabel
   */
  async fillInputByLabel(label: string, value: string): Promise<void> {
    this.log('Fill input by label', `${label} with value: ${value.substring(0, 20)}...`);
    await this.page.getByLabel(label).fill(value);
  }

  /**
   * Select option from React Select dropdown by label
   * Follows section 2B strategy: locate by label, then find input inside parent container
   * 
   * Strategy:
   * 1. Find the label by text
   * 2. Locate the React Select input inside the label's parent container
   * 3. Click to open dropdown
   * 4. Select the option
   * 
   * Fallback: If getByLabel doesn't work, use scoped CSS locator
   * 
   * @param label - The label text of the React Select field
   * @param optionText - The option text to select (optional - if not provided, selects first option)
   * @param selectFirst - If true, selects the first option without typing (default: false)
   */
  async selectFromReactSelectByLabel(label: string, optionText?: string, selectFirst: boolean = false): Promise<void> {
    const action = selectFirst || !optionText ? 'first option' : optionText;
    this.log('Select from React Select by label', `${label} -> ${action}`);
    
    try {
      // Primary strategy: Use getByText to find the label (validated via headed browser - getByLabel returns 0)
      // Discovery found: getByText('Search Organization') works, getByLabel doesn't
      let labelElement;
      try {
        labelElement = this.page.getByLabel(label, { exact: false });
        await labelElement.waitFor({ state: 'visible', timeout: 3000 });
      } catch (labelError) {
        // Fallback: Use getByText (validated via headed browser discovery)
        labelElement = this.page.getByText(label, { exact: false }).first();
        await labelElement.waitFor({ state: 'visible', timeout: 10000 });
      }
      
      // Find the React Select container (the div that contains the input)
      // React Select structure: container > control > input
      const parentContainer = labelElement.locator('..').locator('..'); // Go up to find the React Select container
      
      // Find React Select input directly (validated: ID is react-select-2-input for organization)
      const reactSelectInput = parentContainer.locator('input[aria-autocomplete="list"]').first();
      await reactSelectInput.waitFor({ state: 'visible', timeout: 10000 });
      
      // Try to click the container/control first to bypass placeholder intercept
      const reactSelectContainer = parentContainer.locator('[class*="react-select"], [id*="react-select"]').first();
      try {
        await reactSelectContainer.waitFor({ state: 'visible', timeout: 5000 });
        // Try clicking the control element inside the container (bypasses placeholder)
        const controlElement = reactSelectContainer.locator('[class*="control"]').first();
        try {
          await controlElement.waitFor({ state: 'visible', timeout: 3000 });
          await controlElement.click({ force: true });
          await this.page.waitForTimeout(500);
        } catch (controlError) {
          // If control click fails, click container with force
          await reactSelectContainer.click({ force: true });
          await this.page.waitForTimeout(500);
        }
      } catch (containerError) {
        // If container click fails, use JavaScript click on input to bypass placeholder intercept
        // Discovery found: placeholder div intercepts pointer events, need JS click
        await reactSelectInput.evaluate((el: any) => el.click());
        await this.page.waitForTimeout(500);
      }
      
      // Wait for dropdown menu to appear (React Select menu)
      const menuSelector = this.page.locator('[id*="react-select"][id*="-listbox"], [class*="menu"], [role="listbox"]').first();
      try {
        await menuSelector.waitFor({ state: 'visible', timeout: 5000 });
      } catch (menuError) {
        await this.page.waitForTimeout(1000);
      }
      
      // If selectFirst is true, just select the first option
      if (selectFirst || !optionText) {
        // Wait for options to appear
        await this.page.waitForTimeout(500);
        // Select the first option - try multiple selectors
        const firstOption = this.page.getByRole('option').first();
        try {
          await firstOption.waitFor({ state: 'visible', timeout: 5000 });
          await firstOption.click();
        } catch (optionError) {
          // Fallback: try finding option by different selector
          const optionByText = this.page.locator('[id*="react-select"][id*="-option-"]').first();
          await optionByText.waitFor({ state: 'visible', timeout: 5000 });
          await optionByText.click();
        }
      } else {
        // Type in the dropdown to search/filter options
        await reactSelectInput.waitFor({ state: 'visible', timeout: 10000 });
        
        // Clear any existing value first
        await reactSelectInput.clear();
        await this.page.waitForTimeout(200);
        
        // Type to search/filter options
        await reactSelectInput.fill(optionText);
        await this.page.waitForTimeout(500); // Wait for options to filter
        
        // Select the option from filtered results
        const option = this.page.getByRole('option', { name: optionText, exact: false }).first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();
      }
      
    } catch (error) {
      // Fallback strategy: Find label by text, then locate input in parent container
      this.log('Primary React Select strategy failed, trying fallback', String(error));
      
      const labelLocator = this.page.locator(`label:has-text("${label}")`).first();
      await labelLocator.waitFor({ state: 'visible', timeout: 10000 });
      
      // Find the React Select container (go up from label to find container)
      const parentContainer = labelLocator.locator('..').locator('..');
      
      // Try clicking the container or control element first (to bypass placeholder)
      const reactSelectContainer = parentContainer.locator('[class*="react-select"], [id*="react-select"]').first();
      try {
        await reactSelectContainer.waitFor({ state: 'visible', timeout: 5000 });
        // Try clicking the control element inside the container (bypasses placeholder)
        const controlElement = reactSelectContainer.locator('[class*="control"]').first();
        try {
          await controlElement.waitFor({ state: 'visible', timeout: 3000 });
          await controlElement.click({ force: true });
          await this.page.waitForTimeout(500);
        } catch (controlError) {
          // If control click fails, click container with force
          await reactSelectContainer.click({ force: true });
          await this.page.waitForTimeout(500);
        }
      } catch (containerError) {
        // Last resort: use JavaScript click on input to bypass placeholder
        const reactSelectInput = parentContainer.locator('input[aria-autocomplete="list"]').first();
        await reactSelectInput.waitFor({ state: 'visible', timeout: 10000 });
        // Use JavaScript click to bypass placeholder intercept
        await reactSelectInput.evaluate((el: any) => el.click());
        await this.page.waitForTimeout(500);
      }
      
      // Wait for dropdown menu to appear (React Select menu)
      // The menu appears with id like "react-select-X-listbox" or class containing "menu"
      const menuSelector = this.page.locator('[id*="react-select"][id*="-listbox"], [class*="menu"], [role="listbox"]').first();
      try {
        await menuSelector.waitFor({ state: 'visible', timeout: 5000 });
      } catch (menuError) {
        // If menu selector doesn't work, wait a bit more and try to find options directly
        await this.page.waitForTimeout(1000);
      }
      
      // If selectFirst is true, just select the first option
      if (selectFirst || !optionText) {
        // Wait for options to appear in the dropdown
        await this.page.waitForTimeout(500);
        // Select the first option - try multiple selectors
        const firstOption = this.page.getByRole('option').first();
        try {
          await firstOption.waitFor({ state: 'visible', timeout: 5000 });
          await firstOption.click();
        } catch (optionError) {
          // Fallback: try finding option by different selector
          const optionByText = this.page.locator('[id*="react-select"][id*="-option-"]').first();
          await optionByText.waitFor({ state: 'visible', timeout: 5000 });
          await optionByText.click();
        }
      } else {
        // Type in the dropdown to search/filter options
        const reactSelectInput = parentContainer.locator('input[aria-autocomplete="list"]').first();
        await reactSelectInput.waitFor({ state: 'visible', timeout: 10000 });
        
        // Clear any existing value first
        await reactSelectInput.clear();
        await this.page.waitForTimeout(200);
        
        // Type to search/filter options
        await reactSelectInput.fill(optionText);
        await this.page.waitForTimeout(500); // Wait for options to filter
        
        // Select the option from filtered results
        const option = this.page.getByRole('option', { name: optionText, exact: false }).first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();
      }
    }
    
    // Wait for selection to complete
    await this.page.waitForTimeout(500);
  }

  /**
   * Clear and select from React Select dropdown by label
   * Clears existing selection before selecting new option
   */
  async clearAndSelectFromReactSelectByLabel(label: string, optionText: string): Promise<void> {
    this.log('Clear and select from React Select by label', `${label} -> ${optionText}`);
    
    try {
      const labelElement = this.page.getByLabel(label, { exact: false });
      await labelElement.waitFor({ state: 'visible', timeout: 10000 });
      
      const parentContainer = labelElement.locator('..');
      const reactSelectInput = parentContainer.locator('input[aria-autocomplete="list"]').first();
      
      await reactSelectInput.waitFor({ state: 'visible', timeout: 10000 });
      await reactSelectInput.click();
      await this.page.waitForTimeout(500);
      
      // Clear existing value
      await reactSelectInput.fill('');
      await this.page.waitForTimeout(500);
      
      // Type new option
      await reactSelectInput.fill(optionText);
      await this.page.waitForTimeout(500);
      
      // Select the option
      const option = this.page.getByRole('option', { name: optionText, exact: false }).first();
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();
      
    } catch (error) {
      this.log('Clear and select React Select strategy failed, trying fallback', String(error));
      
      const labelLocator = this.page.locator(`label:has-text("${label}")`).first();
      await labelLocator.waitFor({ state: 'visible', timeout: 10000 });
      
      const parentContainer = labelLocator.locator('..');
      const reactSelectInput = parentContainer.locator('input[aria-autocomplete="list"]').first();
      
      await reactSelectInput.waitFor({ state: 'visible', timeout: 10000 });
      await reactSelectInput.click();
      await this.page.waitForTimeout(500);
      
      await reactSelectInput.fill('');
      await this.page.waitForTimeout(500);
      
      await reactSelectInput.fill(optionText);
      await this.page.waitForTimeout(500);
      
      const option = this.page.getByRole('option', { name: optionText, exact: false }).first();
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();
    }
    
    await this.page.waitForTimeout(500);
  }
}
