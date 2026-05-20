/**
 * ============================================================================
 * BROWSER SETUP HELPER
 * ============================================================================
 * Helper functions for browser launch and context creation.
 * 
 * Functions:
 * - getBrowserLauncher: Get browser launcher based on type
 * - launchBrowser: Launch browser with appropriate settings
 * - createBrowserContext: Create context with video recording and optional auth state
 * - setupPageTimeouts: Set global Playwright timeouts
 * - createPageWithSetup: Create page and set up timeouts
 * ============================================================================
 */

import {
  chromium,
  firefox,
  webkit,
  Browser,
  Page,
  BrowserContext,
  BrowserType,
  LaunchOptions,
} from 'playwright';

/**
 * Get browser launcher based on browser type
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @returns BrowserType launcher
 */
export function getBrowserLauncher(browserType: string): BrowserType {
  switch (browserType.toLowerCase()) {
    case 'firefox':
      return firefox;
    case 'webkit':
      return webkit;
    case 'chromium':
    case 'chrome':
    default:
      return chromium;
  }
}

/**
 * Launch browser with appropriate settings
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param headed - Whether to run in headed mode
 * @returns Launched Browser instance
 * 
 * IMPORTANT: Uses Playwright's bundled browsers (installed via `npx playwright install`)
 * Does NOT use system-installed browsers (Chrome, Firefox, Safari)
 */
export async function launchBrowser(browserType: string, headed: boolean): Promise<Browser> {
  const browserLauncher = getBrowserLauncher(browserType);
  const type = browserType.toLowerCase();

  const launchOptions: LaunchOptions = {
    headless: !headed,
    // Do NOT use channel option - it tries to use system browsers
    // Instead, use Playwright's bundled browsers
  };

  // Headed: maximize Chromium window so viewport: null can fill the display.
  if (headed && (type === 'chromium' || type === 'chrome')) {
    launchOptions.args = ['--start-maximized'];
  }

  return await browserLauncher.launch(launchOptions);
}

/**
 * Create browser context with video recording and optional auth state
 * @param browser - Browser instance
 * @param storageState - Optional authentication state
 * @param headed - When true, use full browser window (no fixed viewport); pair with --start-maximized on Chromium
 * @returns BrowserContext instance
 */
export async function createBrowserContext(
  browser: Browser,
  storageState?: any,
  headed = false
): Promise<BrowserContext> {
  return await browser.newContext({
    ...(storageState && { storageState }), // Include auth state if provided
    ...(headed ? { viewport: null } : {}),
    recordVideo: {
      dir: 'test-artifacts/videos/',
      size: { width: 1280, height: 720 },
    },
  });
}

/**
 * Set global Playwright timeouts (prevents 5000ms default timeout issues)
 * @param page - Playwright Page object
 */
export function setupPageTimeouts(page: Page): void {
  page.setDefaultTimeout(30000); // 30 seconds for all operations
  page.setDefaultNavigationTimeout(60000); // 60 seconds for navigation
}

/**
 * Create page and set up timeouts
 * @param context - BrowserContext instance
 * @returns Page instance with timeouts configured
 */
export async function createPageWithSetup(context: BrowserContext): Promise<Page> {
  const page = await context.newPage();
  setupPageTimeouts(page);
  return page;
}

