/**
 * ============================================================================
 * TEST LOGGER
 * ============================================================================
 * Logs test execution details to file instead of console.
 * 
 * Purpose:
 * - Keep terminal output clean (only scenario/step names)
 * - Save detailed logs to file for debugging
 * - Auto-delete log file if test passes
 * - Keep log file if test fails
 * ============================================================================
 */

import * as fs from 'fs';
import * as path from 'path';
import { isTestLogEnabled } from './logger-config';

let logFilePath: string | null = null;
let logEntries: string[] = [];
let stepStartTime: number = 0;
let currentStep: string | null = null;
let scenarioStartTime: number = 0;
let actionStartTime: number = 0;
let currentAction: string | null = null;
let isEnabled: boolean = true;

/**
 * Initialize logger for a test run
 * Creates log file in test-artifacts/logs/ directory
 */
export function initializeLogger(): void {
  // Check if test logging is enabled via environment variable
  isEnabled = isTestLogEnabled();
  
  // If disabled, don't initialize file logging
  if (!isEnabled) {
    logFilePath = null;
    logEntries = [];
    scenarioStartTime = Date.now(); // Still track timing for other purposes
    return;
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logDir = path.join(process.cwd(), 'test-artifacts', 'logs');
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  
  logFilePath = path.join(logDir, `test-execution-${timestamp}.log`);
  logEntries = [];
  
  // Initialize timing
  scenarioStartTime = Date.now();
  
  // Write header
  const header = `Test Execution Log - ${new Date().toISOString()}\n${'='.repeat(80)}\n\n`;
  fs.writeFileSync(logFilePath, header, 'utf-8');
  
  // Log scenario start
  const startTimestamp = new Date().toISOString();
  const startEntry = `[${startTimestamp}] [TIMING] Scenario started`;
  logEntries.push(startEntry);
  if (logFilePath) {
    try {
      fs.appendFileSync(logFilePath, startEntry + '\n', 'utf-8');
    } catch (error) {
      // Silently fail
    }
  }
}

/**
 * Log a message to file (not console)
 */
export function logToFile(message: string): void {
  if (!isEnabled) return;
  
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${message}`;
  
  logEntries.push(logEntry);
  
  // Append to file
  if (logFilePath) {
    try {
      fs.appendFileSync(logFilePath, logEntry + '\n', 'utf-8');
    } catch (error) {
      // Silently fail - don't break tests if logging fails
    }
  }
}

/**
 * Log step context information
 * Call this to log context at any point during step execution
 * 
 * @param context - Context object with page URL, element state, etc.
 */
export function logStepContext(context: {
  pageUrl?: string;
  pageTitle?: string;
  elementState?: string;
  browser?: string;
  environment?: string;
  authenticated?: boolean;
}): void {
  if (!isEnabled) return;
  
  const timestamp = new Date().toISOString();
  const contextEntries: string[] = [];
  
  if (context.pageUrl) {
    contextEntries.push(`[${timestamp}] [CONTEXT] Page URL: ${context.pageUrl}`);
  }
  if (context.pageTitle) {
    contextEntries.push(`[${timestamp}] [CONTEXT] Page Title: ${context.pageTitle}`);
  }
  if (context.elementState) {
    contextEntries.push(`[${timestamp}] [CONTEXT] Element State: ${context.elementState}`);
  }
  if (context.browser) {
    contextEntries.push(`[${timestamp}] [CONTEXT] Browser: ${context.browser}`);
  }
  if (context.environment) {
    contextEntries.push(`[${timestamp}] [CONTEXT] Environment: ${context.environment}`);
  }
  if (context.authenticated !== undefined) {
    contextEntries.push(`[${timestamp}] [CONTEXT] Authenticated: ${context.authenticated}`);
  }
  
  logEntries.push(...contextEntries);
  
  if (logFilePath && contextEntries.length > 0) {
    try {
      fs.appendFileSync(logFilePath, contextEntries.join('\n') + '\n', 'utf-8');
    } catch (error) {
      // Silently fail - don't break tests if logging fails
    }
  }
}

/**
 * Get current log file path
 */
export function getLogFilePath(): string | null {
  return logFilePath;
}

/**
 * Get all log entries
 */
export function getLogEntries(): string[] {
  return [...logEntries];
}

/**
 * Delete log file (called after successful test run)
 */
export function deleteLogFile(): void {
  if (logFilePath && fs.existsSync(logFilePath)) {
    try {
      fs.unlinkSync(logFilePath);
      logFilePath = null;
      logEntries = [];
    } catch (error) {
      // Silently fail - don't break tests if deletion fails
    }
  }
}

/**
 * Log step start
 * Call this when a step begins execution
 * 
 * @param stepName - Name of the step (e.g., "Given I navigate to the login page")
 */
export function logStepStart(stepName: string): void {
  currentStep = stepName;
  stepStartTime = Date.now();
  
  if (!isEnabled) return;
  
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] [STEP START] ${stepName}`;
  
  logEntries.push(logEntry);
  
  if (logFilePath) {
    try {
      fs.appendFileSync(logFilePath, logEntry + '\n', 'utf-8');
    } catch (error) {
      // Silently fail - don't break tests if logging fails
    }
  }
}

/**
 * Log step end
 * Call this when a step completes execution
 * 
 * @param stepName - Name of the step (should match stepStart)
 * @param result - Step result: 'passed' or 'failed'
 * @param error - Optional error object if step failed
 */
export function logStepEnd(stepName: string, result: 'passed' | 'failed', error?: Error): void {
  const duration = Date.now() - stepStartTime;
  
  // Reset step tracking (always do this for timing purposes)
  currentStep = null;
  stepStartTime = 0;
  
  if (!isEnabled) return;
  
  const timestamp = new Date().toISOString();
  const resultIcon = result === 'passed' ? '✅' : '❌';
  const logEntry = `[${timestamp}] [STEP END] ${stepName} [${resultIcon} ${result.toUpperCase()}] [${duration}ms]`;
  
  logEntries.push(logEntry);
  
  if (error) {
    const errorEntry = `[${timestamp}] [STEP ERROR] ${error.message}`;
    logEntries.push(errorEntry);
    if (logFilePath) {
      try {
        fs.appendFileSync(logFilePath, errorEntry + '\n', 'utf-8');
      } catch (e) {
        // Silently fail
      }
    }
  }
  
  if (logFilePath) {
    try {
      fs.appendFileSync(logFilePath, logEntry + '\n', 'utf-8');
    } catch (error) {
      // Silently fail - don't break tests if logging fails
    }
  }
}

/**
 * Get current step name
 * 
 * @returns Current step name or null if no step is active
 */
export function getCurrentStep(): string | null {
  return currentStep;
}

/**
 * Log timing information
 * 
 * @param type - Type of timing: 'scenario', 'step', 'action', 'page-load', 'network'
 * @param name - Name of the timed item (scenario name, step name, action name, etc.)
 * @param duration - Duration in milliseconds
 */
export function logTiming(type: 'scenario' | 'step' | 'action' | 'page-load' | 'network', name: string, duration: number): void {
  if (!isEnabled) return;
  
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] [TIMING] ${type.charAt(0).toUpperCase() + type.slice(1)} "${name}" [${duration}ms]`;
  
  logEntries.push(logEntry);
  
  if (logFilePath) {
    try {
      fs.appendFileSync(logFilePath, logEntry + '\n', 'utf-8');
    } catch (error) {
      // Silently fail
    }
  }
}

/**
 * Log scenario end timing
 * Call this when scenario completes
 */
export function logScenarioEnd(): void {
  const duration = Date.now() - scenarioStartTime;
  logTiming('scenario', 'Scenario ended', duration);
}

/**
 * Log action start
 * Call this when an action begins
 * 
 * @param actionName - Name of the action (e.g., "navigateToAdsPage")
 */
export function logActionStart(actionName: string): void {
  currentAction = actionName;
  actionStartTime = Date.now();
}

/**
 * Log action end
 * Call this when an action completes
 * 
 * @param actionName - Name of the action (should match actionStart)
 */
export function logActionEnd(actionName: string): void {
  if (currentAction === actionName) {
    const duration = Date.now() - actionStartTime;
    logTiming('action', actionName, duration);
    currentAction = null;
    actionStartTime = 0;
  }
}

/**
 * Log page load time
 * 
 * @param pageUrl - URL of the page that was loaded
 * @param duration - Page load duration in milliseconds
 */
export function logPageLoadTime(pageUrl: string, duration: number): void {
  logTiming('page-load', pageUrl, duration);
}

/**
 * Log network request time
 * 
 * @param requestUrl - URL of the network request
 * @param duration - Request duration in milliseconds
 */
export function logNetworkRequestTime(requestUrl: string, duration: number): void {
  logTiming('network', requestUrl, duration);
}

/**
 * Reset logger (for new test run)
 */
export function resetLogger(): void {
  logFilePath = null;
  logEntries = [];
  stepStartTime = 0;
  currentStep = null;
  scenarioStartTime = 0;
  actionStartTime = 0;
  currentAction = null;
}

