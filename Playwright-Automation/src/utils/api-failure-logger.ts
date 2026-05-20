/**
 * ============================================================================
 * API FAILURE LOGGER
 * ============================================================================
 * Logs API failures to files for monitoring without failing tests
 * 
 * Logic:
 * - If UI action passes but API fails → Log API failure, pass test
 * - If UI action fails and API fails → Fail test
 * - If UI action passes and API passes → Pass test
 * ============================================================================
 */

import * as fs from 'fs';
import * as path from 'path';

export interface ApiFailureInfo {
  timestamp: string;
  testName: string;
  action: string;
  apiUrl: string;
  statusCode: number;
  expectedStatus: number;
  responseBody?: string;
  errorMessage?: string;
}

/**
 * Log API failure to file
 */
export function logApiFailure(failureInfo: ApiFailureInfo): void {
  try {
    const logDir = path.join(process.cwd(), 'test-artifacts', 'api-failures');
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    
    // Create log file name based on date
    const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const logFile = path.join(logDir, `api-failures-${date}.json`);
    
    // Read existing failures or create new array
    let failures: ApiFailureInfo[] = [];
    if (fs.existsSync(logFile)) {
      try {
        const content = fs.readFileSync(logFile, 'utf-8');
        failures = JSON.parse(content);
      } catch (e) {
        // If file is corrupted, start fresh
        failures = [];
      }
    }
    
    // Add new failure
    failures.push(failureInfo);
    
    // Write back to file
    fs.writeFileSync(logFile, JSON.stringify(failures, null, 2), 'utf-8');
    
    console.log(`[API Failure Logged] ${failureInfo.apiUrl} returned ${failureInfo.statusCode} (expected ${failureInfo.expectedStatus})`);
  } catch (error) {
    console.error(`Failed to log API failure: ${error}`);
  }
}

/**
 * Format API failure info
 */
export function formatApiFailure(
  testName: string,
  action: string,
  apiUrl: string,
  statusCode: number,
  expectedStatus: number = 200,
  responseBody?: string,
  errorMessage?: string
): ApiFailureInfo {
  return {
    timestamp: new Date().toISOString(),
    testName,
    action,
    apiUrl,
    statusCode,
    expectedStatus,
    responseBody: responseBody?.substring(0, 500), // Limit response body size
    errorMessage,
  };
}

