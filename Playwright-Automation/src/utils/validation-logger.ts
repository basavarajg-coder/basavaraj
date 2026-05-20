/**
 * ============================================================================
 * VALIDATION LOGGER
 * ============================================================================
 * Logs only important locator validations to file.
 * 
 * Purpose:
 * - Log assertions (popup messages, error texts, value validations)
 * - Log locator verification results (confirming locators work correctly)
 * - Do NOT log UI interactions (button clicks, basic actions)
 * - Help confirm that locators are capturing expected data correctly
 * 
 * What Gets Logged:
 * ✅ Popup messages (success, error, warning)
 * ✅ Error text validations
 * ✅ Value assertions (text content, attribute values)
 * ✅ Locator verification results
 * ✅ Form field value validations
 * ✅ Status/state validations
 * 
 * What Does NOT Get Logged:
 * ❌ Button clicks
 * ❌ Navigation actions
 * ❌ Form field filling (unless validating the value)
 * ❌ Basic UI interactions
 * ============================================================================
 */

import * as fs from 'fs';
import * as path from 'path';
import { isValidationLogEnabled } from './logger-config';

interface ValidationLogEntry {
  timestamp: string;
  type: 'popup' | 'error' | 'value' | 'locator' | 'form' | 'status';
  description: string;
  locator?: string;
  expectedValue?: string;
  actualValue?: string;
  status: 'passed' | 'failed';
  pageUrl?: string;
}

let logFilePath: string | null = null;
let logEntries: ValidationLogEntry[] = [];
let isEnabled: boolean = true;

/**
 * Initialize validation logger for a test run
 * Creates log file in test-artifacts/validation-logs/ directory
 */
export function initializeValidationLogger(scenarioName?: string): void {
  // Check if validation logging is enabled via environment variable
  isEnabled = isValidationLogEnabled();
  
  // If disabled, don't initialize file logging
  if (!isEnabled) {
    logFilePath = null;
    logEntries = [];
    return;
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logDir = path.join(process.cwd(), 'test-artifacts', 'validation-logs');
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  
  // Create log file name with scenario name if provided
  const fileName = scenarioName
    ? `validation-${scenarioName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}-${timestamp}.json`
    : `validation-${timestamp}.json`;
  
  logFilePath = path.join(logDir, fileName);
  logEntries = [];
  
  // Write initial empty array
  fs.writeFileSync(logFilePath, JSON.stringify([], null, 2), 'utf-8');
}

/**
 * Enable or disable validation logging
 */
export function setValidationLoggingEnabled(enabled: boolean): void {
  isEnabled = enabled;
}

/**
 * Log popup message validation
 */
export function logPopupValidation(
  description: string,
  expectedMessage: string,
  actualMessage: string,
  status: 'passed' | 'failed',
  pageUrl?: string
): void {
  if (!isEnabled) return;
  
  const entry: ValidationLogEntry = {
    timestamp: new Date().toISOString(),
    type: 'popup',
    description,
    expectedValue: expectedMessage,
    actualValue: actualMessage,
    status,
    pageUrl,
  };
  
  logValidationEntry(entry);
}

/**
 * Log error text validation
 */
export function logErrorValidation(
  description: string,
  locator: string,
  expectedError: string,
  actualError: string,
  status: 'passed' | 'failed',
  pageUrl?: string
): void {
  if (!isEnabled) return;
  
  const entry: ValidationLogEntry = {
    timestamp: new Date().toISOString(),
    type: 'error',
    description,
    locator,
    expectedValue: expectedError,
    actualValue: actualError,
    status,
    pageUrl,
  };
  
  logValidationEntry(entry);
}

/**
 * Log value assertion (text content, attribute values)
 */
export function logValueValidation(
  description: string,
  locator: string,
  expectedValue: string,
  actualValue: string,
  status: 'passed' | 'failed',
  pageUrl?: string
): void {
  if (!isEnabled) return;
  
  const entry: ValidationLogEntry = {
    timestamp: new Date().toISOString(),
    type: 'value',
    description,
    locator,
    expectedValue,
    actualValue,
    status,
    pageUrl,
  };
  
  logValidationEntry(entry);
}

/**
 * Log locator verification result
 */
export function logLocatorVerification(
  description: string,
  locator: string,
  status: 'passed' | 'failed',
  details?: string,
  pageUrl?: string
): void {
  if (!isEnabled) return;
  
  const entry: ValidationLogEntry = {
    timestamp: new Date().toISOString(),
    type: 'locator',
    description,
    locator,
    expectedValue: details,
    status,
    pageUrl,
  };
  
  logValidationEntry(entry);
}

/**
 * Log form field value validation
 */
export function logFormFieldValidation(
  description: string,
  fieldName: string,
  expectedValue: string,
  actualValue: string,
  status: 'passed' | 'failed',
  pageUrl?: string
): void {
  if (!isEnabled) return;
  
  const entry: ValidationLogEntry = {
    timestamp: new Date().toISOString(),
    type: 'form',
    description,
    locator: fieldName,
    expectedValue,
    actualValue,
    status,
    pageUrl,
  };
  
  logValidationEntry(entry);
}

/**
 * Log status/state validation
 */
export function logStatusValidation(
  description: string,
  locator: string,
  expectedStatus: string,
  actualStatus: string,
  status: 'passed' | 'failed',
  pageUrl?: string
): void {
  if (!isEnabled) return;
  
  const entry: ValidationLogEntry = {
    timestamp: new Date().toISOString(),
    type: 'status',
    description,
    locator,
    expectedValue: expectedStatus,
    actualValue: actualStatus,
    status,
    pageUrl,
  };
  
  logValidationEntry(entry);
}

/**
 * Internal function to log validation entry
 */
function logValidationEntry(entry: ValidationLogEntry): void {
  logEntries.push(entry);
  
  // Append to file
  if (logFilePath) {
    try {
      // Read existing entries
      let existingEntries: ValidationLogEntry[] = [];
      if (fs.existsSync(logFilePath)) {
        const content = fs.readFileSync(logFilePath, 'utf-8');
        try {
          existingEntries = JSON.parse(content);
        } catch {
          // If file is corrupted, start fresh
          existingEntries = [];
        }
      }
      
      // Add new entry
      existingEntries.push(entry);
      
      // Write back to file
      fs.writeFileSync(logFilePath, JSON.stringify(existingEntries, null, 2), 'utf-8');
    } catch (error) {
      // Silently fail - don't break tests if logging fails
      console.error(`Failed to log validation: ${error}`);
    }
  }
}

/**
 * Get current validation log file path
 */
export function getValidationLogFilePath(): string | null {
  return logFilePath;
}

/**
 * Get all validation log entries
 */
export function getValidationLogEntries(): ValidationLogEntry[] {
  return [...logEntries];
}

/**
 * Get validation summary (counts by type and status)
 */
export function getValidationSummary(): {
  total: number;
  byType: Record<string, number>;
  byStatus: Record<string, number>;
  passed: number;
  failed: number;
} {
  const summary = {
    total: logEntries.length,
    byType: {} as Record<string, number>,
    byStatus: {} as Record<string, number>,
    passed: 0,
    failed: 0,
  };
  
  logEntries.forEach(entry => {
    // Count by type
    summary.byType[entry.type] = (summary.byType[entry.type] || 0) + 1;
    
    // Count by status
    summary.byStatus[entry.status] = (summary.byStatus[entry.status] || 0) + 1;
    
    if (entry.status === 'passed') {
      summary.passed++;
    } else {
      summary.failed++;
    }
  });
  
  return summary;
}

/**
 * Delete validation log file (called after successful test run if needed)
 */
export function deleteValidationLogFile(): void {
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
 * Reset validation logger (for new test run)
 */
export function resetValidationLogger(): void {
  logFilePath = null;
  logEntries = [];
  isEnabled = true;
}

/**
 * Export validation log as readable text format
 */
export function exportValidationLogAsText(outputPath?: string): string {
  const lines: string[] = [];
  
  lines.push('='.repeat(80));
  lines.push('VALIDATION LOG SUMMARY');
  lines.push('='.repeat(80));
  lines.push('');
  
  const summary = getValidationSummary();
  lines.push(`Total Validations: ${summary.total}`);
  lines.push(`Passed: ${summary.passed}`);
  lines.push(`Failed: ${summary.failed}`);
  lines.push('');
  
  lines.push('By Type:');
  Object.entries(summary.byType).forEach(([type, count]) => {
    lines.push(`  ${type}: ${count}`);
  });
  lines.push('');
  
  lines.push('='.repeat(80));
  lines.push('VALIDATION ENTRIES');
  lines.push('='.repeat(80));
  lines.push('');
  
  logEntries.forEach((entry, index) => {
    lines.push(`[${index + 1}] ${entry.type.toUpperCase()} - ${entry.status.toUpperCase()}`);
    lines.push(`  Description: ${entry.description}`);
    if (entry.locator) {
      lines.push(`  Locator: ${entry.locator}`);
    }
    if (entry.expectedValue) {
      lines.push(`  Expected: ${entry.expectedValue}`);
    }
    if (entry.actualValue) {
      lines.push(`  Actual: ${entry.actualValue}`);
    }
    if (entry.pageUrl) {
      lines.push(`  Page URL: ${entry.pageUrl}`);
    }
    lines.push(`  Timestamp: ${entry.timestamp}`);
    lines.push('');
  });
  
  const textContent = lines.join('\n');
  
  // Write to file if output path provided
  if (outputPath) {
    try {
      fs.writeFileSync(outputPath, textContent, 'utf-8');
    } catch (error) {
      console.error(`Failed to export validation log: ${error}`);
    }
  }
  
  return textContent;
}

