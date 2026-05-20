/**
 * ============================================================================
 * ARTIFACT CAPTURE HELPER
 * ============================================================================
 * Helper functions for artifact capture on test failure.
 * 
 * Functions:
 * - captureArtifactsOnFailure: Capture all artifacts (screenshots, traces, logs)
 * - attachArtifactsToAllure: Attach artifacts to Allure report
 * - updateFailureContext: Update failure context and log failure
 * ============================================================================
 */

import { Page, BrowserContext, Browser } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import {
  attachScreenshotFromFile,
  attachVideo,
  attachTrace,
  attachLog,
  attachFile,
  addLabel,
  addEnvironment,
} from '../../../../src/utils/allure-helper';
import {
  getValidationLogFilePath,
} from '../../../../src/utils/validation-logger';
import {
  updateFailureContext as updateFailureContextUtil,
  logFailure,
  exportFailureLogAsText,
  getFailureLogFilePath,
} from '../../../../src/utils/failure-logger';
import {
  getNetworkLogFilePath,
  getHARFilePath,
  getApiEndpointsLogFilePath,
  saveNetworkLog,
} from '../../../../src/utils/network-logger';
import { getLogFilePath } from '../../../../src/utils/test-logger';
import { getCurrentEnvName } from '../../../../src/utils/env-helper';

/**
 * Capture artifacts on failure
 * Captures screenshots, traces, and logs
 * @param page - Playwright Page object
 * @param context - BrowserContext object
 * @param scenario - Cucumber scenario object
 * @param browser - Browser object
 * @param browserType - Browser type
 * @returns Object with artifact paths
 */
export async function captureArtifactsOnFailure(
  page: Page,
  context: BrowserContext,
  scenario: any,
  browser: Browser,
  _browserType: string
): Promise<{
  screenshotPath: string;
  tracePath: string;
  validationLogPath: string | null;
  networkLogPath: string | null;
  harFilePath: string | null;
  apiEndpointsLogPath: string | null;
  failureLogPath: string | null;
  testLogPath: string | null;
  pageUrl: string;
  pageTitle: string;
  browserVersion: string;
}> {
  // Create artifacts directory if it doesn't exist
  const artifactsDir = path.join(process.cwd(), 'test-artifacts');
  if (!fs.existsSync(artifactsDir)) {
    fs.mkdirSync(artifactsDir, { recursive: true });
  }

  // Generate safe filename from scenario name
  const scenarioName = scenario.pickle.name
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase()
    .substring(0, 50); // Limit length
  const timestamp = Date.now();

  // Capture screenshot on failure
  const screenshotPath = path.join(artifactsDir, `screenshots`, `${scenarioName}_${timestamp}.png`);
  const screenshotDir = path.dirname(screenshotPath);
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
  await page.screenshot({
    path: screenshotPath,
    fullPage: true,
  }).catch(() => {
    // Ignore screenshot errors
  });

  // Save trace on failure
  const tracePath = path.join(artifactsDir, `traces`, `${scenarioName}_${timestamp}.zip`);
  const traceDir = path.dirname(tracePath);
  if (!fs.existsSync(traceDir)) {
    fs.mkdirSync(traceDir, { recursive: true });
  }
  await context.tracing.stop({ path: tracePath }).catch(() => {
    // Ignore trace errors
  });

  // Save network log before updating failure context
  await saveNetworkLog().catch((error) => {
    console.warn(`Failed to save network log: ${error}`);
  });

  // Get validation log and network log paths
  const validationLogPath = getValidationLogFilePath();
  const networkLogPath = getNetworkLogFilePath();
  const harFilePath = getHARFilePath();
  const apiEndpointsLogPath = getApiEndpointsLogFilePath();
  const failureLogPath = getFailureLogFilePath();
  const testLogPath = getLogFilePath();

  // Get environment and browser info for failure context
  // Note: Environment name is available via getCurrentEnvName() if needed
  getCurrentEnvName(); // Keep for potential future use

  // Update failure context with page info and artifact paths
  let pageUrl = 'Unknown';
  let pageTitle = 'Unknown';
  let browserVersion = 'Unknown';

  try {
    pageUrl = page.url();
    try {
      pageTitle = await page.title();
    } catch {
      // Ignore title errors
    }
    try {
      browserVersion = await browser.version();
    } catch {
      // Ignore version errors
    }
  } catch (error) {
    // Ignore errors
  }

  return {
    screenshotPath,
    tracePath,
    validationLogPath,
    networkLogPath,
    harFilePath,
    apiEndpointsLogPath,
    failureLogPath,
    testLogPath,
    pageUrl,
    pageTitle,
    browserVersion,
  };
}

/**
 * Attach artifacts to Allure report
 * @param artifactPaths - Object with artifact paths
 * @param browserType - Browser type
 * @param envName - Environment name
 */
export async function attachArtifactsToAllure(
  artifactPaths: {
    screenshotPath: string;
    tracePath: string;
    validationLogPath: string | null;
    networkLogPath: string | null;
    harFilePath: string | null;
    apiEndpointsLogPath: string | null;
    failureLogPath: string | null;
    testLogPath: string | null;
    pageUrl: string;
    pageTitle: string;
    browserVersion: string;
  },
  browserType: string,
  envName: string
): Promise<void> {
  try {
    // Attach screenshot
    if (fs.existsSync(artifactPaths.screenshotPath)) {
      attachScreenshotFromFile(artifactPaths.screenshotPath, 'Failure Screenshot');
    }

    // Attach trace
    if (fs.existsSync(artifactPaths.tracePath)) {
      attachTrace(artifactPaths.tracePath, 'Playwright Trace');
    }

    // Attach validation log
    if (artifactPaths.validationLogPath && fs.existsSync(artifactPaths.validationLogPath)) {
      attachLog(artifactPaths.validationLogPath, 'Validation Log');
    }

    // Attach network log
    if (artifactPaths.networkLogPath && fs.existsSync(artifactPaths.networkLogPath)) {
      attachLog(artifactPaths.networkLogPath, 'Network Log');
    }

    // Attach HAR file
    if (artifactPaths.harFilePath && fs.existsSync(artifactPaths.harFilePath)) {
      attachFile(artifactPaths.harFilePath, 'Network HAR', 'application/json');
    }

    // Attach API endpoints log
    if (artifactPaths.apiEndpointsLogPath && fs.existsSync(artifactPaths.apiEndpointsLogPath)) {
      attachLog(artifactPaths.apiEndpointsLogPath, 'API Endpoints Log');
    }

    // Attach failure log
    if (artifactPaths.failureLogPath && fs.existsSync(artifactPaths.failureLogPath)) {
      attachLog(artifactPaths.failureLogPath, 'Failure Details');
    }

    // Attach test execution log
    if (artifactPaths.testLogPath && fs.existsSync(artifactPaths.testLogPath)) {
      attachLog(artifactPaths.testLogPath, 'Test Execution Log');
    }

    // Attach video (find latest video file in videos directory)
    try {
      const videosDir = path.join(process.cwd(), 'test-artifacts', 'videos');
      if (fs.existsSync(videosDir)) {
        const videoFiles = fs
          .readdirSync(videosDir)
          .filter((file) => file.endsWith('.webm') || file.endsWith('.mp4'))
          .map((file) => ({
            name: file,
            path: path.join(videosDir, file),
            time: fs.statSync(path.join(videosDir, file)).mtimeMs,
          }))
          .sort((a, b) => b.time - a.time); // Sort by modification time, newest first

        if (videoFiles.length > 0 && videoFiles[0]) {
          // Attach the most recent video file
          attachVideo(videoFiles[0].path, 'Test Execution Video');
        }
      }
    } catch (videoError) {
      console.warn(`Failed to attach video: ${videoError}`);
    }

    // Add labels and environment info
    addLabel('browser', browserType);
    addLabel('environment', envName);
    addEnvironment('Browser Version', artifactPaths.browserVersion);
    addEnvironment('Page URL', artifactPaths.pageUrl);
    addEnvironment('Page Title', artifactPaths.pageTitle);
  } catch (allureError) {
    console.warn(`Failed to attach artifacts to Allure: ${allureError}`);
  }
}

/**
 * Update failure context and log failure
 * @param page - Playwright Page object
 * @param browser - Browser object
 * @param artifactPaths - Object with artifact paths
 * @param scenario - Cucumber scenario object
 * @param browserType - Browser type
 */
export function updateFailureContext(
  _page: Page,
  _browser: Browser,
  artifactPaths: {
    screenshotPath: string;
    tracePath: string;
    validationLogPath: string | null;
    networkLogPath: string | null;
    pageUrl: string;
    pageTitle: string;
    browserVersion: string;
  },
  scenario: any,
  browserType: string
): void {
  try {
    const envName = getCurrentEnvName();

    updateFailureContextUtil({
      pageUrl: artifactPaths.pageUrl,
      pageTitle: artifactPaths.pageTitle,
      browser: browserType,
      browserVersion: artifactPaths.browserVersion,
      environment: envName,
      screenshot: artifactPaths.screenshotPath,
      trace: artifactPaths.tracePath,
      validationLog: artifactPaths.validationLogPath || undefined,
      networkLog: artifactPaths.networkLogPath || undefined,
    });

    // Log failure with error details
    const errorMessage = scenario.result?.message || 'Test failed';
    const error = new Error(errorMessage);
    const failedStep = scenario.pickle.steps?.find((step: any) => step.id)?.text || 'Unknown step';
    logFailure(failedStep, error, {
      screenshot: artifactPaths.screenshotPath,
      trace: artifactPaths.tracePath,
      validationLog: artifactPaths.validationLogPath || undefined,
      networkLog: artifactPaths.networkLogPath || undefined,
    });

    // Export failure log as readable text
    const failureLogTextPath = exportFailureLogAsText();
    if (failureLogTextPath) {
      console.log(`📋 Failure log exported: ${failureLogTextPath}`);
    }
  } catch (error: any) {
    // Ignore errors when updating context
    console.warn(`Failed to update failure context: ${error}`);
  }
}

