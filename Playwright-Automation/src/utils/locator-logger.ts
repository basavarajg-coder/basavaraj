/**
 * ============================================================================
 * LOCATOR LOGGER
 * ============================================================================
 * Logs locator interactions for debugging and validation.
 * 
 * Purpose:
 * - Log when locators are used
 * - Log locator strategy (getByRole, getByText, CSS, etc.)
 * - Log element found/not found status
 * - Log element state (visible, hidden, enabled, disabled)
 * - Log element text/content when found
 * - Help debug locator issues
 * ============================================================================
 */

import { logToFile } from './test-logger';

let isEnabled: boolean = true;

/**
 * Enable or disable locator logging
 * 
 * @param enabled - Whether to enable locator logging
 */
export function setLocatorLoggingEnabled(enabled: boolean): void {
  isEnabled = enabled;
}

/**
 * Check if locator logging is enabled
 * 
 * @returns true if enabled, false otherwise
 */
export function isLocatorLoggingEnabled(): boolean {
  return isEnabled;
}

/**
 * Log locator usage
 * Call this when a locator is used
 * 
 * @param locatorName - Name/description of the locator (e.g., "assetSourceByName")
 * @param locatorValue - Value passed to locator (e.g., "TestAsset1_...")
 * @param strategy - Locator strategy used (e.g., "getByRole", "getByText", "CSS")
 */
export function logLocatorUsage(locatorName: string, locatorValue: string, strategy: string): void {
  if (!isEnabled) return;
  
  const message = `[LOCATOR] ${locatorName}("${locatorValue}")`;
  const strategyMessage = `[LOCATOR STRATEGY] ${strategy}`;
  
  logToFile(message);
  logToFile(strategyMessage);
}

/**
 * Log locator result
 * Call this after checking if element exists
 * 
 * @param locatorName - Name/description of the locator
 * @param found - Whether element was found
 * @param visible - Whether element is visible (if found)
 * @param enabled - Whether element is enabled (if found)
 * @param text - Element text/content (if found)
 */
export function logLocatorResult(
  _locatorName: string,
  found: boolean,
  visible?: boolean,
  enabled?: boolean,
  text?: string
): void {
  if (!isEnabled) return;
  
  const status = found ? 'Found' : 'Not Found';
  const stateParts: string[] = [];
  
  if (found) {
    if (visible !== undefined) {
      stateParts.push(`visible=${visible}`);
    }
    if (enabled !== undefined) {
      stateParts.push(`enabled=${enabled}`);
    }
    if (text) {
      stateParts.push(`text="${text.substring(0, 50)}${text.length > 50 ? '...' : ''}"`);
    }
  }
  
  const stateInfo = stateParts.length > 0 ? ` [${stateParts.join(', ')}]` : '';
  const message = `[LOCATOR RESULT] ${status}${stateInfo}`;
  
  logToFile(message);
}

/**
 * Log element state before interaction
 * Call this before clicking, filling, or interacting with an element
 * 
 * @param locatorName - Name/description of the locator
 * @param visible - Whether element is visible
 * @param enabled - Whether element is enabled
 * @param text - Element text/content
 */
export function logElementStateBeforeInteraction(
  locatorName: string,
  visible: boolean,
  enabled: boolean,
  text?: string
): void {
  if (!isEnabled) return;
  
  const stateParts: string[] = [
    `visible=${visible}`,
    `enabled=${enabled}`,
  ];
  
  if (text) {
    stateParts.push(`text="${text.substring(0, 50)}${text.length > 50 ? '...' : ''}"`);
  }
  
  const message = `[ELEMENT STATE] ${locatorName} [${stateParts.join(', ')}]`;
  
  logToFile(message);
}

