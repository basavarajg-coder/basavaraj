/**
 * ============================================================================
 * NETWORK SETUP HELPER
 * ============================================================================
 * Helper functions for network logging setup.
 * 
 * Functions:
 * - setupNetworkLoggingListeners: Set up network request/response listeners
 * ============================================================================
 */

import { Page } from 'playwright';
import {
  logRequest,
  logResponse,
  logRequestFailed,
} from '../../../../src/utils/network-logger';

/**
 * Set up network logging listeners on page
 * Registers listeners for request, response, and requestfailed events
 * 
 * @param page - Playwright Page object
 */
export function setupNetworkLoggingListeners(page: Page): void {
  // Listen to all network requests
  page.on('request', async (request) => {
    await logRequest(request).catch((error) => {
      // Silently fail - don't break tests if logging fails
      console.warn(`Failed to log request: ${error}`);
    });
  });
  
  // Listen to all network responses
  page.on('response', async (response) => {
    await logResponse(response).catch((error) => {
      // Silently fail - don't break tests if logging fails
      console.warn(`Failed to log response: ${error}`);
    });
  });
  
  // Listen to failed network requests
  page.on('requestfailed', (request) => {
    try {
      logRequestFailed(request);
    } catch (error: any) {
      // Silently fail - don't break tests if logging fails
      console.warn(`Failed to log failed request: ${error}`);
    }
  });
}

