/**
 * ============================================================================
 * AUTHENTICATION STATE HANDLER HELPER
 * ============================================================================
 * Helper functions for authentication state management.
 * 
 * Functions:
 * - isLoginTest: Check if scenario is a login test
 * - handleAuthenticationState: Handle auth state loading/verification
 * - saveAuthenticationStateAfterLogin: Save auth state after successful login
 * ============================================================================
 */

import { Browser, Page, BrowserContext } from 'playwright';
import {
  authStateExists,
  loadAuthState,
  saveAuthState,
  deleteAuthState,
  verifyAuth,
} from '../../../../src/utils/auth-state';
import { navigateToTargetPage } from '../../../../src/utils/target-url';
import { getEnvConfig, getCurrentEnvName } from '../../../../src/utils/env-helper';
import { getBrowserCredentials } from '../../../../src/utils/browser-credentials';
import { setupNetworkLoggingListeners } from './network-setup.helper';
import { setupPageTimeouts } from './browser-setup.helper';

/**
 * Check if this is a login test
 * Login tests should always perform actual login, not use auth state
 * 
 * IMPORTANT: Only tests in login.feature should be treated as login tests.
 * Tests with @login tag in other feature files should use auth state management.
 * 
 * @param scenario - Cucumber scenario object
 * @returns true if scenario is a login test (only if in login.feature file)
 */
export function isLoginTest(scenario: any): boolean {
  const featureUri = scenario.pickle.uri || '';

  // ONLY treat as login test if it's in login.feature file
  // Tests with @login tag in other feature files should use auth state
  return featureUri.includes('login.feature');
}

/**
 * Handle authentication state loading and verification
 * @param browser - Browser instance
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param scenario - Cucumber scenario object
 * @param world - Cucumber World object
 * @param headed - When true, use full browser window (viewport: null)
 * @returns Object with page, context, and skipLogin flag, or null if no auth state
 */
export async function handleAuthenticationState(
  browser: Browser,
  browserType: string,
  scenario: any,
  _world: any,
  headed = false
): Promise<{ page: Page; context: BrowserContext; skipLogin: boolean } | null> {
  // Check if this is a login test - login tests should always perform actual login
  if (isLoginTest(scenario)) {
    console.log(`\n🔐 Login test detected - will perform actual login (skipping auth state)\n`);
    return null; // Don't use auth state for login tests
  }

  // Use world.credentials (set in Before from key or default) for auth state file naming
  const envName = getCurrentEnvName();
  const username =
    _world?.credentials?.username ??
    getBrowserCredentials(browserType, getEnvConfig()).username;

  // Check if authentication state exists for this browser type, environment, and credentials
  if (!authStateExists(browserType, envName, username)) {
    console.log(`\n📭 No authentication state found for ${browserType} (${username}) - will perform login\n`);
    return null; // No auth state found
  }

  console.log(`\n🔍 Checking authentication state for ${browserType} in ${envName} using ${username}...`);

  // Load authentication state from file
  const storageState = loadAuthState(browserType, envName, username);

  if (!storageState) {
    return null;
  }

  try {
    // Create context with saved authentication state
    // This includes cookies, localStorage, and sessionStorage
    const context = await browser.newContext({
      storageState, // Load saved cookies and storage
      ...(headed ? { viewport: null } : {}),
      recordVideo: {
        dir: 'test-artifacts/videos/',
        size: { width: 1280, height: 720 },
      },
    });

    const page = await context.newPage();

    // Set global Playwright timeouts (prevents 5000ms default timeout issues)
    setupPageTimeouts(page);

    // Set up network logging listeners
    setupNetworkLoggingListeners(page);

    // Navigate intelligently to target page
    // For asset sources: Navigates to Ads page first, then to Assets
    // For other pages: Navigates directly
    // This handles URLs with query parameters that cannot be accessed directly
    console.log(`🚀 Navigating to target page using intelligent navigation...`);
    await navigateToTargetPage(page, scenario.pickle);

    // Wait a bit for page to settle
    await page.waitForTimeout(1000);

    const isAuthenticated = await verifyAuth(page);

    if (isAuthenticated) {
      // ✅ Authentication state is valid!
      console.log(`✅ Authentication state is valid for ${browserType} (${username}) - skipping login`);

      // Start tracing
      await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true,
      });

      return {
        page,
        context,
        skipLogin: true,
      };
    } else {
      // ❌ Authentication state expired or invalid
      console.log(`⚠️ Authentication state expired or invalid for ${browserType} (${username}) - will perform fresh login`);

      // Clean up expired state
      await page.close().catch(() => { });
      await context.close().catch(() => { });
      deleteAuthState(browserType, envName, username); // Delete expired state file

      return null; // Continue with normal login flow
    }
  } catch (error) {
    // Error loading or using state - delete it and continue with normal login
    console.log(`⚠️ Error using auth state for ${browserType} (${username}): ${error} - will perform fresh login`);
    deleteAuthState(browserType, envName, username);
    return null; // Continue with normal login flow
  }
}

/**
 * Save authentication state after successful login
 * @param context - BrowserContext object
 * @param page - Page object
 * @param browserType - Browser type
 * @param scenarioPassed - Whether scenario passed
 * @param world - Cucumber World (optional); when present, world.credentials.username is used for auth state file naming
 * @returns true if auth state was saved, false otherwise
 */
export async function saveAuthenticationStateAfterLogin(
  context: BrowserContext,
  page: Page,
  browserType: string,
  scenarioPassed: boolean,
  world?: any
): Promise<boolean> {
  if (!scenarioPassed) {
    return false; // Don't save auth state if test failed
  }

  try {
    // Check if we're authenticated before saving
    // This ensures we only save state if login was successful
    if (page && !page.isClosed()) {
      const currentUrl = page.url();
      // If we're not on login page, assume we're authenticated
      if (!currentUrl.includes('/login') && !currentUrl.includes('/login.html')) {
        const envName = getCurrentEnvName();
        const username =
          world?.credentials?.username ??
          getBrowserCredentials(browserType, getEnvConfig()).username;

        await saveAuthState(context, browserType, envName, username);
        console.log(`💾 Authentication state saved for ${browserType} in ${envName} using ${username}`);
        return true;
      }
    }
  } catch (error) {
    // Don't fail the test if state saving fails
    console.log(`⚠️ Could not save auth state: ${error}`);
  }

  return false;
}

