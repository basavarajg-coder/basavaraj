/**
 * ============================================================================
 * CLEANUP HELPER
 * ============================================================================
 * Helper functions for cleanup operations.
 * 
 * Functions:
 * - cleanupBrowser: Close page, context, and browser
 * - exportLogs: Export validation logs and save network logs
 * - stopTracing: Stop tracing (saves on failure, stops on pass)
 * - renameVideoFile: Rename video file with scenario name
 * ============================================================================
 */

import { Page, BrowserContext, Browser } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import { deleteLogFile, getLogFilePath } from '../../../../src/utils/test-logger';
import {
  exportValidationLogAsText,
  getValidationLogFilePath,
} from '../../../../src/utils/validation-logger';
import { saveNetworkLog } from '../../../../src/utils/network-logger';
import { getLoggerConfig } from '../../../../src/utils/logger-config';

/**
 * Cleanup browser resources
 * Closes page, context, and browser
 * @param page - Playwright Page object
 * @param context - BrowserContext object
 * @param browser - Browser object
 */
export async function cleanupBrowser(
  page: Page | null,
  context: BrowserContext | null,
  browser: Browser | null
): Promise<void> {
  // IMPORTANT: Actually wait for cleanup to complete, not just timeout and move on
  // This ensures complete cleanup before next scenario starts

  // Close page if not already closed
  if (page && !page.isClosed()) {
    try {
      console.log('🧹 Closing page...');
      await page.close();
      console.log('✅ Page closed');
    } catch (error) {
      console.warn(`⚠️  Error closing page: ${error}`);
    }
  }

  // Close context if provided and not already closed
  if (context) {
    try {
      console.log('🧹 Closing context...');
      await context.close();
      console.log('✅ Context closed');
    } catch (error) {
      console.warn(`⚠️  Error closing context: ${error}`);
    }
  }

  // Close browser if connected
  if (browser && browser.isConnected()) {
    try {
      console.log('🧹 Closing browser...');
      await browser.close();
      console.log('✅ Browser closed');
    } catch (error) {
      console.warn(`⚠️  Error closing browser: ${error}`);
    }
  }

  console.log('✅ Cleanup completed - ready for next scenario');
}

/**
 * Export logs and save network logs
 * @param scenarioPassed - Whether scenario passed
 */
export async function exportLogs(scenarioPassed: boolean): Promise<void> {
  // Delete log file if test passed (keep it if failed for debugging)
  // UNLESS KEEP_TEST_LOG_ON_PASS is enabled
  const loggerConfig = getLoggerConfig();
  if (scenarioPassed && !loggerConfig.keepTestLogOnPass) {
    deleteLogFile();
  } else if (scenarioPassed && loggerConfig.keepTestLogOnPass) {
    // Log file path for reference
    const logFilePath = getLogFilePath();
    if (logFilePath) {
      console.log(`\n📋 Test execution log saved: ${logFilePath}`);
    }
  }

  // Export validation log as readable text format (always keep validation logs)
  try {
    const validationLogPath = getValidationLogFilePath();
    if (validationLogPath) {
      const textLogPath = validationLogPath.replace('.json', '.txt');
      exportValidationLogAsText(textLogPath);
      console.log(`\n📋 Validation log exported: ${textLogPath}`);
    }
  } catch (error) {
    // Don't fail the test if validation log export fails
    console.log(`⚠️ Could not export validation log: ${error}`);
  }

  // Save network log for both passed and failed tests
  await saveNetworkLog().catch((error) => {
    console.warn(`Failed to save network log: ${error}`);
  });
}

/**
 * Stop tracing
 * Saves trace on failure, stops on pass
 * @param context - BrowserContext object
 * @param scenarioPassed - Whether scenario passed
 */
export async function stopTracing(context: BrowserContext | null, scenarioPassed: boolean): Promise<void> {
  if (!context) {
    return;
  }

  if (scenarioPassed) {
    // Stop tracing for passed scenarios (don't save trace)
    await context.tracing.stop().catch(() => {
      // Ignore errors
    });
  }
  // For failed scenarios, trace is saved in artifact capture
}

/**
 * Rename video file with scenario name for better identification
 * Only keeps video if test failed, deletes it if test passed
 * @param page - Page object (context must be closed)
 * @param scenarioName - Scenario name
 * @param scenarioPassed - Whether the scenario passed
 * @returns New video file path or null if no video or test passed
 */
export async function renameVideoFile(
  page: Page | null,
  scenarioName: string,
  scenarioPassed: boolean
): Promise<string | null> {
  if (!page) {
    return null;
  }

  try {
    // Get video path from page (available after context is closed)
    const video = page.video();
    if (!video) {
      return null;
    }

    // Add timeout to video.path() to prevent hanging
    const videoPathPromise = video.path();
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Video path retrieval timed out')), 20000)
    );

    const originalVideoPath = await Promise.race([videoPathPromise, timeoutPromise]);
    if (!originalVideoPath || originalVideoPath.trim() === '') {
      return null;
    }

    if (!fs.existsSync(originalVideoPath)) {
      return null;
    }

    // If test passed, delete the video file (only keep videos for failed tests)
    if (scenarioPassed) {
      try {
        fs.unlinkSync(originalVideoPath);
        return null; // Video deleted, return null
      } catch (deleteError) {
        console.warn(`Failed to delete video file for passed test: ${deleteError}`);
        return null;
      }
    }

    // Test failed - rename and keep the video
    // Generate safe filename from scenario name
    const safeScenarioName = scenarioName
      .replace(/[^a-z0-9]/gi, '_')
      .toLowerCase()
      .substring(0, 100); // Limit length

    const timestamp = Date.now();
    const videoExt = path.extname(originalVideoPath);
    const videoDir = path.dirname(originalVideoPath);
    const newVideoName = `${safeScenarioName}_${timestamp}${videoExt}`;
    const newVideoPath = path.join(videoDir, newVideoName);

    // Rename the video file
    fs.renameSync(originalVideoPath, newVideoPath);

    return newVideoPath;
  } catch (error) {
    console.warn(`Failed to rename video file: ${error}`);
    return null;
  }
}
