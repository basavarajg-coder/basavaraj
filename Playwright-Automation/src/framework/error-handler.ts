/**
 * ============================================================================
 * ERROR HANDLER - Automatic Artifact Generation on Test Failures
 * ============================================================================
 * This module provides automatic error handling and artifact generation
 * for all test failures (assertions, exceptions, timeouts, navigation errors).
 * 
 * Integrates seamlessly with Playwright's test hooks.
 * ============================================================================
 */

import { Page, TestInfo } from '@playwright/test';
import {
  createArtifactFolder,
  captureAllArtifacts,
  ArtifactMetadata,
} from './artifact-generator';

/**
 * Extract error details from test result
 */
function extractErrorDetails(testInfo: TestInfo): {
  errorMessage?: string;
  errorStack?: string;
} {
  const error = testInfo.error;
  if (!error) {
    return {};
  }

  return {
    errorMessage: error.message || 'Unknown error',
    errorStack: error.stack || undefined,
  };
}

/**
 * Get page viewport information
 */
async function getPageInfo(page: Page): Promise<{
  url?: string;
  viewport?: { width: number; height: number };
}> {
  try {
    const viewport = page.viewportSize();
    const url = page.url();
    
    return {
      url,
      viewport: viewport ? { width: viewport.width, height: viewport.height } : undefined,
    };
  } catch {
    return {};
  }
}

/**
 * Handle test failure and generate artifacts automatically
 */
export async function handleTestFailure(
  page: Page,
  testInfo: TestInfo,
  consoleLogs?: string[],
  networkLogs?: string[]
): Promise<void> {
  // Only capture artifacts if test failed
  if (testInfo.status !== 'failed') {
    return;
  }

  try {
    const { errorMessage, errorStack } = extractErrorDetails(testInfo);
    const pageInfo = await getPageInfo(page);
    
    // Get suite and test names
    const suiteName = testInfo.titlePath[0] || 'unknown-suite';
    const testName = testInfo.title || 'unknown-test';

    // Create artifact folder structure
    const artifactPaths = createArtifactFolder(
      suiteName,
      testName,
      'test-artifacts'
    );

    // Prepare metadata
    const metadata: ArtifactMetadata = {
      timestamp: new Date().toISOString(),
      suiteName,
      testName,
      errorMessage,
      errorStack,
      browser: testInfo.project.name || 'unknown',
      ...pageInfo,
    };

    // Save console and network logs if provided
    if (consoleLogs && consoleLogs.length > 0) {
      const fs = await import('fs');
      fs.writeFileSync(artifactPaths.consoleLog, consoleLogs.join('\n'), 'utf-8');
    }

    if (networkLogs && networkLogs.length > 0) {
      const fs = await import('fs');
      fs.writeFileSync(artifactPaths.networkLog, networkLogs.join('\n'), 'utf-8');
    }

    // Capture all artifacts
    await captureAllArtifacts(page, metadata, artifactPaths);

    // Attach artifacts to test report
    if (testInfo.attachments) {
      await testInfo.attach('screenshot', {
        path: artifactPaths.screenshot,
        contentType: 'image/png',
      });

      await testInfo.attach('page-html', {
        path: artifactPaths.html,
        contentType: 'text/html',
      });

      await testInfo.attach('console-logs', {
        path: artifactPaths.consoleLog,
        contentType: 'text/plain',
      });

      await testInfo.attach('network-logs', {
        path: artifactPaths.networkLog,
        contentType: 'text/plain',
      });

      await testInfo.attach('metadata', {
        path: artifactPaths.metadata,
        contentType: 'application/json',
      });
    }
  } catch (error) {
    console.error(`Failed to handle test failure: ${error}`);
  }
}

/**
 * Setup automatic error handling for a test
 * Call this in test.beforeEach or test fixture
 */
export function setupErrorHandling(page: Page, testInfo: TestInfo): void {
  // Handle page errors
  page.on('pageerror', (error) => {
    console.error(`Page error: ${error.message}`);
  });

  // Handle console errors
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      console.error(`Console error: ${msg.text()}`);
    }
  });

  // Handle request failures
  page.on('requestfailed', (request) => {
    console.error(`Request failed: ${request.method()} ${request.url()}`);
  });
}

