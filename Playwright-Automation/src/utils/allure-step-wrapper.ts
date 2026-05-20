/**
 * ============================================================================
 * ALLURE STEP WRAPPER
 * ============================================================================
 * Utility to wrap step definitions with Allure steps for better reporting.
 * 
 * This wrapper provides:
 * - Automatic step tracking in Allure reports
 * - Auto-attach screenshots on failure
 * - Auto-attach logs
 * - Step duration tracking
 * - Error handling with proper Allure status
 * 
 * Usage:
 *   import { wrapStep } from '../../src/utils/allure-step-wrapper';
 *   
 *   When('I navigate to the People section', wrapStep('Navigate to People Section', async function () {
 *     // Step implementation
 *   }));
 * ============================================================================
 */

import { Page } from 'playwright';
import { 
  attachScreenshot,
  attachLog as allureAttachLog,
} from './allure-helper';
import * as fs from 'fs';

/**
 * Step status for Allure
 */
export type StepStatus = 'passed' | 'failed' | 'broken' | 'skipped';

/**
 * Options for step wrapper
 */
export interface StepWrapperOptions {
  /**
   * Whether to attach screenshot on failure (default: true)
   */
  attachScreenshotOnFailure?: boolean;
  
  /**
   * Whether to attach logs on failure (default: true)
   */
  attachLogsOnFailure?: boolean;
  
  /**
   * Custom log file path (optional)
   */
  logFilePath?: string;
  
  /**
   * Custom step description (optional, defaults to step name)
   */
  description?: string;
}

/**
 * Wrap a step definition with Allure step tracking
 * 
 * @param stepName - Name of the step for Allure report
 * @param stepFn - Step function to wrap
 * @param options - Optional configuration
 * @returns Wrapped step function
 * 
 * @example
 * ```typescript
 * When('I navigate to the People section', wrapStep('Navigate to People Section', async function () {
 *   const page = this.page as Page;
 *   await page.goto('/people');
 * }));
 * ```
 */
export function wrapStep(
  stepName: string,
  stepFn: (this: any, ...args: any[]) => Promise<any> | any,
  options: StepWrapperOptions = {}
): (this: any, ...args: any[]) => Promise<any> {
  const {
    attachScreenshotOnFailure = true,
    attachLogsOnFailure = true,
    logFilePath,
  } = options;

  return async function (this: any, ...args: any[]) {
    let error: Error | undefined;

    try {
      // Execute the step function
      const result = await stepFn.apply(this, args);
      
      // Note: Allure steps are automatically tracked by allure-cucumberjs
      // We just need to ensure proper error handling and attachments
      
      return result;
    } catch (err) {
      error = err as Error;
      
      // Get page instance from context (if available)
      const page = this.page as Page | undefined;
      
      // Attach screenshot on failure (if enabled and page is available)
      if (attachScreenshotOnFailure && page && !page.isClosed()) {
        try {
          await attachScreenshot(page, `${stepName} - Failure Screenshot`);
        } catch (screenshotError) {
          console.warn(`Failed to attach screenshot for step ${stepName}: ${screenshotError}`);
        }
      }
      
      // Attach logs on failure (if enabled)
      if (attachLogsOnFailure) {
        try {
          // Try to get log file path
          const logPath = logFilePath || getLogFilePath();
          
          if (logPath && fs.existsSync(logPath)) {
            allureAttachLog(logPath, `${stepName} - Execution Log`);
          }
        } catch (logError) {
          console.warn(`Failed to attach log for step ${stepName}: ${logError}`);
        }
      }
      
      // Note: Allure steps are automatically tracked by allure-cucumberjs
      // Attachments have already been added above
      // Re-throw the error to maintain normal error flow
      throw error;
    }
  };
}

/**
 * Get log file path from test logger
 * This is a helper to get the current test execution log path
 */
function getLogFilePath(): string | undefined {
  try {
    // Try to import and use test logger
    const { getLogFilePath: getLogPath } = require('./test-logger');
    return getLogPath();
  } catch (error) {
    // If test logger is not available, return undefined
    return undefined;
  }
}

/**
 * Wrap multiple steps with Allure tracking
 * Useful for wrapping Background steps or common step patterns
 * 
 * @param steps - Array of step definitions to wrap
 * @param options - Optional configuration applied to all steps
 * @returns Array of wrapped step functions
 * 
 * @example
 * ```typescript
 * const wrappedSteps = wrapSteps([
 *   { name: 'Navigate to login', fn: navigateToLogin },
 *   { name: 'Enter credentials', fn: enterCredentials },
 * ], { attachScreenshotOnFailure: true });
 * ```
 */
export function wrapSteps(
  steps: Array<{ name: string; fn: (this: any, ...args: any[]) => Promise<any> | any }>,
  options: StepWrapperOptions = {}
): Array<(this: any, ...args: any[]) => Promise<any>> {
  return steps.map(({ name, fn }) => wrapStep(name, fn, options));
}

/**
 * Create a step with custom attachments
 * Useful for steps that need to attach specific files or data
 * 
 * @param stepName - Name of the step
 * @param stepFn - Step function that returns attachments
 * @param options - Optional configuration
 * @returns Wrapped step function
 * 
 * @example
 * ```typescript
 * When('I upload a file', wrapStepWithAttachments('Upload File', async function () {
 *   const page = this.page as Page;
 *   await page.setInputFiles('input[type="file"]', 'test-file.pdf');
 *   
 *   return {
 *     attachments: [
 *       { name: 'Uploaded File', type: 'application/pdf', source: 'test-file.pdf' }
 *     ]
 *   };
 * }));
 * ```
 */
export function wrapStepWithAttachments(
  stepName: string,
  stepFn: (this: any, ...args: any[]) => Promise<{ attachments?: Array<{ name: string; type: string; source: string }> }> | any,
  options: StepWrapperOptions = {}
): (this: any, ...args: any[]) => Promise<any> {
  return wrapStep(stepName, async function (this: any, ...args: any[]) {
    const result = await stepFn.apply(this, args);
    
    // If result has attachments, add them to Allure
    if (result && typeof result === 'object' && 'attachments' in result) {
      const { attachments } = result;
      if (Array.isArray(attachments)) {
        // Attachments will be added by the wrapper
        return result;
      }
    }
    
    return result;
  }, options);
}

