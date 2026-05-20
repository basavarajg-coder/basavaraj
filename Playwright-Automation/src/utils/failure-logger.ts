/**
 * ============================================================================
 * FAILURE LOGGER
 * ============================================================================
 * Structured logging for test failures.
 * 
 * Purpose:
 * - Log test failure details with structured format
 * - Include context (scenario, step, error, artifacts)
 * - Link to all artifacts (screenshot, trace, validation log, network log)
 * - Include execution timing and statistics
 * - Save to JSON file for easy parsing and analysis
 * ============================================================================
 */

import * as fs from 'fs';
import * as path from 'path';
import { isFailureLogEnabled } from './logger-config';

/**
 * Failure context information
 */
export interface FailureContext {
  pageUrl?: string;
  browser?: string;
  environment?: string;
  screenshot?: string;
  trace?: string;
  validationLog?: string;
  networkLog?: string;
  pageTitle?: string;
  browserVersion?: string;
}

/**
 * Execution statistics
 */
export interface ExecutionStats {
  duration?: number;
  stepsExecuted?: number;
  stepsPassed?: number;
  stepsFailed?: number;
}

/**
 * Failure log entry structure
 */
export interface FailureLogEntry {
  timestamp: string;
  scenario: string;
  step?: string;
  error: {
    message: string;
    stack?: string;
    type?: string;
  };
  context: FailureContext;
  execution?: ExecutionStats;
}

let failureLogFilePath: string | null = null;
let failureLogEntry: FailureLogEntry | null = null;
let scenarioStartTime: number = 0;
let stepCount: number = 0;
let passedStepCount: number = 0;
let failedStepCount: number = 0;
let isEnabled: boolean = true;

/**
 * Initialize failure logger for a scenario
 * Creates failure log file in test-artifacts/failures/ directory
 * 
 * @param scenarioName - Name of the scenario
 */
export function initializeFailureLogger(scenarioName: string): void {
  // Check if failure logging is enabled via environment variable
  isEnabled = isFailureLogEnabled();
  
  // If disabled, don't initialize file logging
  if (!isEnabled) {
    failureLogFilePath = null;
    failureLogEntry = null;
    scenarioStartTime = Date.now(); // Still track timing for other purposes
    stepCount = 0;
    passedStepCount = 0;
    failedStepCount = 0;
    return;
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logDir = path.join(process.cwd(), 'test-artifacts', 'failures');
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  
  // Generate safe filename from scenario name
  const safeScenarioName = scenarioName
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase()
    .substring(0, 50);
  
  failureLogFilePath = path.join(logDir, `failure-${safeScenarioName}-${timestamp}.json`);
  
  // Initialize failure log entry
  failureLogEntry = {
    timestamp: new Date().toISOString(),
    scenario: scenarioName,
    error: {
      message: '',
      stack: undefined,
      type: undefined,
    },
    context: {},
    execution: {
      duration: 0,
      stepsExecuted: 0,
      stepsPassed: 0,
      stepsFailed: 0,
    },
  };
  
  // Reset counters
  scenarioStartTime = Date.now();
  stepCount = 0;
  passedStepCount = 0;
  failedStepCount = 0;
}

/**
 * Log test failure
 * 
 * @param stepName - Name of the step that failed
 * @param error - Error object
 * @param context - Failure context (page URL, browser, artifacts, etc.)
 */
export function logFailure(stepName: string, error: Error, context: FailureContext): void {
  if (!isEnabled) return;
  if (!failureLogEntry) return;
  
  // Calculate execution duration
  const duration = Date.now() - scenarioStartTime;
  
  // Update failure log entry
  failureLogEntry.step = stepName;
  failureLogEntry.error = {
    message: error.message || 'Unknown error',
    stack: error.stack,
    type: error.name || 'Error',
  };
  failureLogEntry.context = {
    ...failureLogEntry.context,
    ...context,
  };
  failureLogEntry.execution = {
    duration,
    stepsExecuted: stepCount,
    stepsPassed: passedStepCount,
    stepsFailed: failedStepCount + 1, // Include current failure
  };
  
  // Save failure log to file
  if (failureLogFilePath) {
    try {
      fs.writeFileSync(failureLogFilePath, JSON.stringify(failureLogEntry, null, 2), 'utf-8');
      console.log(`\n❌ Failure log saved: ${failureLogFilePath}`);
    } catch (error) {
      console.error(`Failed to save failure log: ${error}`);
    }
  }
}

/**
 * Update context information
 * Can be called multiple times to update context as test progresses
 * 
 * @param context - Partial context to update
 */
export function updateFailureContext(context: Partial<FailureContext>): void {
  if (!failureLogEntry) {
    return;
  }
  
  failureLogEntry.context = {
    ...failureLogEntry.context,
    ...context,
  };
}

/**
 * Increment step counter
 * Call this when a step starts
 */
export function incrementStepCount(): void {
  stepCount++;
}

/**
 * Increment passed step counter
 * Call this when a step passes
 */
export function incrementPassedStepCount(): void {
  passedStepCount++;
}

/**
 * Increment failed step counter
 * Call this when a step fails
 */
export function incrementFailedStepCount(): void {
  failedStepCount++;
}

/**
 * Get current failure log file path
 * 
 * @returns Path to failure log file or null if not initialized
 */
export function getFailureLogFilePath(): string | null {
  return failureLogFilePath;
}

/**
 * Export failure log as readable text format
 * 
 * @param outputPath - Optional output path (defaults to .txt version of JSON file)
 * @returns Path to exported text file
 */
export function exportFailureLogAsText(outputPath?: string): string | null {
  if (!failureLogEntry || !failureLogFilePath) {
    return null;
  }
  
  const textPath = outputPath || failureLogFilePath.replace('.json', '.txt');
  
  try {
    const lines: string[] = [];
    lines.push('='.repeat(80));
    lines.push('TEST FAILURE LOG');
    lines.push('='.repeat(80));
    lines.push('');
    
    lines.push(`Timestamp: ${failureLogEntry.timestamp}`);
    lines.push(`Scenario: ${failureLogEntry.scenario}`);
    if (failureLogEntry.step) {
      lines.push(`Failed Step: ${failureLogEntry.step}`);
    }
    lines.push('');
    
    lines.push('ERROR DETAILS:');
    lines.push('-'.repeat(80));
    lines.push(`Type: ${failureLogEntry.error.type || 'Unknown'}`);
    lines.push(`Message: ${failureLogEntry.error.message}`);
    if (failureLogEntry.error.stack) {
      lines.push('');
      lines.push('Stack Trace:');
      lines.push(failureLogEntry.error.stack);
    }
    lines.push('');
    
    lines.push('CONTEXT:');
    lines.push('-'.repeat(80));
    if (failureLogEntry.context.pageUrl) {
      lines.push(`Page URL: ${failureLogEntry.context.pageUrl}`);
    }
    if (failureLogEntry.context.pageTitle) {
      lines.push(`Page Title: ${failureLogEntry.context.pageTitle}`);
    }
    if (failureLogEntry.context.browser) {
      lines.push(`Browser: ${failureLogEntry.context.browser}`);
    }
    if (failureLogEntry.context.browserVersion) {
      lines.push(`Browser Version: ${failureLogEntry.context.browserVersion}`);
    }
    if (failureLogEntry.context.environment) {
      lines.push(`Environment: ${failureLogEntry.context.environment}`);
    }
    lines.push('');
    
    lines.push('ARTIFACTS:');
    lines.push('-'.repeat(80));
    if (failureLogEntry.context.screenshot) {
      lines.push(`Screenshot: ${failureLogEntry.context.screenshot}`);
    }
    if (failureLogEntry.context.trace) {
      lines.push(`Trace: ${failureLogEntry.context.trace}`);
    }
    if (failureLogEntry.context.validationLog) {
      lines.push(`Validation Log: ${failureLogEntry.context.validationLog}`);
    }
    if (failureLogEntry.context.networkLog) {
      lines.push(`Network Log: ${failureLogEntry.context.networkLog}`);
    }
    lines.push('');
    
    if (failureLogEntry.execution) {
      lines.push('EXECUTION STATISTICS:');
      lines.push('-'.repeat(80));
      lines.push(`Duration: ${failureLogEntry.execution.duration}ms (${(failureLogEntry.execution.duration! / 1000).toFixed(2)}s)`);
      lines.push(`Steps Executed: ${failureLogEntry.execution.stepsExecuted}`);
      lines.push(`Steps Passed: ${failureLogEntry.execution.stepsPassed}`);
      lines.push(`Steps Failed: ${failureLogEntry.execution.stepsFailed}`);
      lines.push('');
    }
    
    lines.push('='.repeat(80));
    
    fs.writeFileSync(textPath, lines.join('\n'), 'utf-8');
    return textPath;
  } catch (error) {
    console.error(`Failed to export failure log as text: ${error}`);
    return null;
  }
}

/**
 * Reset failure logger
 * Call this after test completes (passed or failed)
 */
export function resetFailureLogger(): void {
  failureLogFilePath = null;
  failureLogEntry = null;
  scenarioStartTime = 0;
  stepCount = 0;
  passedStepCount = 0;
  failedStepCount = 0;
}

