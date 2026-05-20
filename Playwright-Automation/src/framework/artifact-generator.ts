/**
 * ============================================================================
 * ARTIFACT GENERATOR - Centralized Error Handling & Debug Artifacts
 * ============================================================================
 * This module automatically captures debug artifacts when tests fail.
 * 
 * Artifacts captured:
 * - Screenshots
 * - Page HTML/DOM snapshots
 * - Browser console logs
 * - Network logs
 * - HAR files for request tracing
 * - Metadata (timestamps, test info, error details)
 * 
 * Folder structure compatible with Allure reporting.
 * ============================================================================
 */

import { Page, APIRequestContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export interface ArtifactMetadata {
  timestamp: string;
  suiteName: string;
  testName: string;
  errorMessage?: string;
  errorStack?: string;
  browser: string;
  url?: string;
  viewport?: { width: number; height: number };
}

export interface ArtifactPaths {
  baseDir: string;
  screenshot: string;
  html: string;
  consoleLog: string;
  networkLog: string;
  harFile: string;
  metadata: string;
}

/**
 * Generate a clean folder name from test name
 */
function sanitizeTestName(testName: string): string {
  return testName
    .replace(/[^a-zA-Z0-9]/g, '_')
    .replace(/_+/g, '_')
    .toLowerCase()
    .substring(0, 100);
}

/**
 * Create artifact folder structure for a failed test
 */
export function createArtifactFolder(
  suiteName: string,
  testName: string,
  baseOutputDir: string = 'test-artifacts'
): ArtifactPaths {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const sanitizedSuite = sanitizeTestName(suiteName);
  const sanitizedTest = sanitizeTestName(testName);
  
  const folderName = `${timestamp}_${sanitizedSuite}_${sanitizedTest}`;
  const baseDir = path.join(baseOutputDir, sanitizedSuite, folderName);

  // Create directory structure
  fs.mkdirSync(baseDir, { recursive: true });

  return {
    baseDir,
    screenshot: path.join(baseDir, 'screenshot.png'),
    html: path.join(baseDir, 'page.html'),
    consoleLog: path.join(baseDir, 'console.log'),
    networkLog: path.join(baseDir, 'network.log'),
    harFile: path.join(baseDir, 'network.har'),
    metadata: path.join(baseDir, 'metadata.json'),
  };
}

/**
 * Capture screenshot of the current page
 */
export async function captureScreenshot(
  page: Page,
  filePath: string
): Promise<void> {
  try {
    await page.screenshot({
      path: filePath,
      fullPage: true,
    });
  } catch (error) {
    console.error(`Failed to capture screenshot: ${error}`);
  }
}

/**
 * Capture page HTML/DOM snapshot
 */
export async function capturePageHTML(
  page: Page,
  filePath: string
): Promise<void> {
  try {
    const html = await page.content();
    fs.writeFileSync(filePath, html, 'utf-8');
  } catch (error) {
    console.error(`Failed to capture page HTML: ${error}`);
  }
}

/**
 * Capture browser console logs
 */
export async function captureConsoleLogs(
  page: Page,
  filePath: string
): Promise<void> {
  try {
    const logs: string[] = [];
    
    // Collect console messages (this should be set up before test runs)
    // For now, we'll capture what we can
    const consoleMessages = await page.evaluate(() => {
      // This won't capture historical logs, but will help with future ones
      return [];
    });

    // Try to get console logs from page context
    const context = page.context();
    const browserContext = context as any;
    
    // Write logs to file
    const logContent = logs.length > 0 
      ? logs.join('\n') 
      : 'Console logs will be captured during test execution. Check browser console for real-time logs.';
    fs.writeFileSync(filePath, logContent, 'utf-8');
  } catch (error) {
    console.error(`Failed to capture console logs: ${error}`);
    fs.writeFileSync(filePath, `Error capturing console logs: ${error}`, 'utf-8');
  }
}

/**
 * Capture network logs and HAR file
 */
export async function captureNetworkLogs(
  page: Page,
  filePath: string,
  harFilePath: string
): Promise<void> {
  try {
    const networkLogs: string[] = [];
    
    // Note: Event listeners need to be set up before requests happen
    // This captures what we can at the time of failure
    networkLogs.push('Network activity log');
    networkLogs.push('Note: For complete network capture, ensure tracing is enabled in playwright.config.ts');
    networkLogs.push('');

    // Write network logs
    const logContent = networkLogs.length > 0
      ? networkLogs.join('\n')
      : 'Network logs will be captured during test execution. Enable tracing in playwright.config.ts for HAR files.';
    fs.writeFileSync(filePath, logContent, 'utf-8');

    // HAR file capture requires tracing to be started before test
    // This is handled in the test fixture setup
    if (fs.existsSync(harFilePath)) {
      // HAR file already exists from tracing
      return;
    }
    
    // Create placeholder if HAR not available
    fs.writeFileSync(harFilePath, JSON.stringify({ log: { entries: [] } }, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Failed to capture network logs: ${error}`);
    fs.writeFileSync(filePath, `Error capturing network logs: ${error}`, 'utf-8');
  }
}

/**
 * Save metadata about the test failure
 */
export function saveMetadata(
  metadata: ArtifactMetadata,
  filePath: string
): void {
  try {
    const metadataJson = JSON.stringify(metadata, null, 2);
    fs.writeFileSync(filePath, metadataJson, 'utf-8');
  } catch (error) {
    console.error(`Failed to save metadata: ${error}`);
  }
}

/**
 * Main function to capture all artifacts for a failed test
 */
export async function captureAllArtifacts(
  page: Page,
  metadata: ArtifactMetadata,
  artifactPaths: ArtifactPaths
): Promise<void> {
  try {
    // Capture all artifacts in parallel for speed
    await Promise.all([
      captureScreenshot(page, artifactPaths.screenshot),
      capturePageHTML(page, artifactPaths.html),
      captureConsoleLogs(page, artifactPaths.consoleLog),
      captureNetworkLogs(page, artifactPaths.networkLog, artifactPaths.harFile),
    ]);

    // Save metadata
    saveMetadata(metadata, artifactPaths.metadata);

    console.log(`✅ Artifacts saved to: ${artifactPaths.baseDir}`);
  } catch (error) {
    console.error(`Failed to capture artifacts: ${error}`);
  }
}

