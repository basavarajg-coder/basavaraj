import * as dotenv from 'dotenv';
dotenv.config();

import { Before, After } from '@cucumber/cucumber';
import { Browser, Page, BrowserContext } from 'playwright';
import { initializeAllure } from '../../../src/utils/allure-helper';
import { getCurrentEnvName, getEnvConfig } from '../../../src/utils/env-helper';
import { getBrowserCredentialsWithKey } from '../../../src/utils/browser-credentials';
import { launchBrowser, createBrowserContext, createPageWithSetup } from './helpers/browser-setup.helper';
import { setupNetworkLoggingListeners } from './helpers/network-setup.helper';
import {
  initializePerformanceMetrics,
  trackPageLoadTime as trackPageLoadTimeHelper,
  extractPerformanceMetricsFromNetworkLog,
  addPerformanceMetricsToAllure,
  getPerformanceMetrics,
} from './helpers/performance-metrics.helper';
import {
  generateAllureEnvironmentProperties,
  addAllureMetadata,
  generateAllureExecutorInfo,
} from './helpers/allure-setup.helper';
import { initializeAllLoggers, resetAllLoggers } from './helpers/logger-setup.helper';
import {
  captureArtifactsOnFailure,
  attachArtifactsToAllure,
  updateFailureContext,
} from './helpers/artifact-capture.helper';
import {
  handleAuthenticationState,
  saveAuthenticationStateAfterLogin,
} from './helpers/auth-state-handler.helper';
import { cleanupBrowser, exportLogs, stopTracing, renameVideoFile } from './helpers/cleanup.helper';
import { getSessionTags } from './helpers/session-tags.helper';

/**
 * Resolve credential key from scenario step text (e.g. "I enter the username for \"ishanparnami\"").
 * No tag or env required; key is derived from the step implementation.
 * Only returns a key if it exists in envConfig.credentials; otherwise undefined (use default creds).
 */
function getCredentialKeyFromScenarioSteps(scenario: any, envConfig: any): string | undefined {
  const steps = scenario.pickle?.steps ?? [];
  for (const step of steps) {
    const text = typeof step === 'string' ? step : step.text ?? '';
    const match = text.match(/enter the username for\s*"([^"]+)"/i);
    if (match) {
      const key = match[1].trim();
      if (key && envConfig?.credentials?.[key]) {
        return key;
      }
    }
  }
  return undefined;
}

declare module '@cucumber/cucumber' {
  interface World {
    envConfig?: any;
    credentialKey?: string;
    credentials?: { username: string; password: string };
  }
}

// ---------------------------------------------------------------------------
// Shared state (browser, context, page) – reused when @keep-browser / @use-same-session
// ---------------------------------------------------------------------------
let browser: Browser;
let context: BrowserContext;
let page: Page;
let shouldSaveAuthState = false;

export function trackPageLoadTime(duration: number): void {
  trackPageLoadTimeHelper(duration);
}

// ---------------------------------------------------------------------------
// Before: resolve browser type, run reuse-session or normal setup
// ---------------------------------------------------------------------------

Before({ timeout: 90000 }, async function (scenario) {
  initializePerformanceMetrics();
  initializeAllure();

  const browserType = (this.parameters?.browser || process.env.BROWSER || 'chromium').toLowerCase();
  const headed = this.parameters?.headed || process.env.HEADED === 'true';
  const { hasUseSameSession, hasKeepBrowser } = getSessionTags(scenario);

  await generateAllureEnvironmentProperties(browserType);
  addAllureMetadata(scenario, browserType);

  const scenarioName = scenario.pickle.name || 'unknown-scenario';
  const tags = getSessionTags(scenario).tags;
  initializeAllLoggers(scenarioName, tags);

  this.browserType = browserType;
  this.skipLogin = false;
  shouldSaveAuthState = false;

  const envConfig = getEnvConfig();
  this.envConfig = envConfig;
  const credentialKey = getCredentialKeyFromScenarioSteps(scenario, envConfig);
  this.credentialKey = credentialKey;
  this.credentials = getBrowserCredentialsWithKey(browserType, envConfig, credentialKey);

  // Reuse existing page when @use-same-session and page is still open (no new browser, no login)
  if (hasUseSameSession && page && !page.isClosed()) {
    this.skipLogin = true;
    this.page = page;
    this.context = context;
    console.log(`✅ Reusing same session - skipping login (Background steps will no-op)\n`);
    return;
  }

  browser = await launchBrowser(browserType, headed);

  // First scenario in session-reuse flow (@keep-browser but not @use-same-session): fresh login, no saved auth state
  const forceFreshLogin = hasKeepBrowser && !hasUseSameSession;
  const authResult = forceFreshLogin
    ? null
    : await handleAuthenticationState(browser, browserType, scenario, this, headed);

  if (authResult) {
    page = authResult.page;
    context = authResult.context;
    this.skipLogin = authResult.skipLogin;
    this.page = page;
    this.context = context;
    console.log(`✅ Ready to execute scenario (login skipped)\n`);
    return;
  }

  if (forceFreshLogin) {
    console.log(`✅ Fresh login will be performed in Background (session-reuse flow)\n`);
  }

  context = await createBrowserContext(browser, undefined, headed);
  page = await createPageWithSetup(context);
  setupNetworkLoggingListeners(page);

  await context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true,
  });

  this.page = page;
  this.context = context;
  shouldSaveAuthState = true;
  console.log(`✅ Browser setup complete - login will be performed in Background steps\n`);
});

// ---------------------------------------------------------------------------
// After: metrics, artifacts, then close or keep session based on tags
// ---------------------------------------------------------------------------

After({ timeout: 120000 }, async function (scenario) {
  const metrics = getPerformanceMetrics();
  const scenarioEndTime = Date.now();
  const totalTestDuration = scenarioEndTime - metrics.scenarioStartTime;
  const scenarioName = scenario.pickle.name || 'unknown-scenario';
  const { hasUseSameSession, hasKeepBrowser } = getSessionTags(scenario);
  const scenarioPassed = !scenario.result || scenario.result.status === 'PASSED';

  // Wait after same-session scenarios before the next one
  if (hasUseSameSession && page && !page.isClosed()) {
    await page.waitForTimeout(3000).catch(() => {});
  }

  // Add performance metrics to Allure
  const performanceData = await extractPerformanceMetricsFromNetworkLog();
  addPerformanceMetricsToAllure(
    totalTestDuration,
    performanceData.apiMetrics,
    metrics.pageLoadTimes,
    performanceData.totalRequests
  );

  // Capture artifacts on failure
  if (!scenarioPassed && page) {
    try {
      const artifactPaths = await captureArtifactsOnFailure(
        page,
        context,
        scenario,
        browser,
        this.browserType || 'unknown'
      );
      await attachArtifactsToAllure(artifactPaths, this.browserType || 'unknown', getCurrentEnvName());
      updateFailureContext(page, browser, artifactPaths, scenario, this.browserType || 'unknown');
      console.log(`\n📸 Artifacts captured for failed scenario:`);
      console.log(`   Screenshot: ${artifactPaths.screenshotPath}`);
      console.log(`   Trace: ${artifactPaths.tracePath}`);
      console.log(`   Validation Log: ${artifactPaths.validationLogPath || 'N/A'}`);
      console.log(`   Network Log: ${artifactPaths.networkLogPath || 'N/A'}`);
      console.log(`   HAR File: ${artifactPaths.harFilePath || 'N/A'}`);
      console.log(`   API Endpoints Log: ${artifactPaths.apiEndpointsLogPath || 'N/A'}`);
      console.log(`   Failure Log: ${artifactPaths.failureLogPath || 'N/A'}`);
      console.log(`   Video: Check test-artifacts/videos/ directory\n`);
    } catch (error) {
      console.log(`⚠️  Failed to capture artifacts: ${error}`);
    }
  }

  await stopTracing(context, scenarioPassed);
  await page?.waitForTimeout(500).catch(() => {});

  // Save auth state before closing context (only when scenario passed)
  if (shouldSaveAuthState && context && scenarioPassed) {
    const saved = await saveAuthenticationStateAfterLogin(
      context,
      page!,
      this.browserType || 'unknown',
      scenarioPassed,
      this
    );
    if (saved) shouldSaveAuthState = false;
  }

  // Keep session for next scenario when @keep-browser or @use-same-session
  if (hasKeepBrowser || hasUseSameSession) {
    await exportLogs(scenarioPassed);
    resetAllLoggers();
    if (hasKeepBrowser) console.log(`\n🔗 Keeping session for next scenario (@keep-browser)\n`);
    else console.log(`\n🔗 Keeping session for next scenario (@use-same-session)\n`);
    return;
  }

  // Normal cleanup: close page, context, rename/attach video, close browser
  if (page && !page.isClosed()) {
    try {
      await page.close();
    } catch (_) {}
  }

  if (context) {
    try {
      await context.close();
    } catch (error) {
      console.warn('⚠️  Error closing context:', error);
    }
    const renamedVideoPath = await renameVideoFile(page, scenarioName, scenarioPassed);
    if (renamedVideoPath) {
      try {
        const { attachVideo } = await import('../../../src/utils/allure-helper');
        attachVideo(renamedVideoPath, 'Test Execution Video');
      } catch (error) {
        console.warn(`Failed to attach video to Allure: ${error}`);
      }
    }
  }

  await cleanupBrowser(null, null, browser);
  await exportLogs(scenarioPassed);
  generateAllureExecutorInfo();
  resetAllLoggers();
});
