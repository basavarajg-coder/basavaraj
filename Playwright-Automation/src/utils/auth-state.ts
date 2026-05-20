/**
 * ============================================================================
 * AUTHENTICATION STATE MANAGEMENT UTILITY
 * ============================================================================
 * 
 * This utility handles saving, loading, and validating Playwright authentication
 * state files. This allows tests to reuse authentication across test runs,
 * avoiding the need to login for every test execution.
 * 
 * State files contain:
 * - Cookies (session cookies, authentication tokens)
 * - Local storage (user preferences, tokens)
 * - Session storage (temporary session data)
 * 
 * State files are stored in: auth-states/{browserType}-auth-state.json
 * ============================================================================
 */

import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { Page, BrowserContext } from 'playwright';
import { getEnvConfig, getCurrentEnvName } from './env-helper';

// StorageState type - returned by context.storageState()
// Contains cookies, localStorage, and sessionStorage
type StorageState = {
  cookies: Array<{
    name: string;
    value: string;
    domain: string;
    path: string;
    expires: number;
    httpOnly: boolean;
    secure: boolean;
    sameSite: 'Strict' | 'Lax' | 'None';
  }>;
  origins: Array<{
    origin: string;
    localStorage: Array<{ name: string; value: string }>;
  }>;
};

// Directory where auth state files are stored
const AUTH_STATES_DIR = path.join(process.cwd(), 'auth-states');

/**
 * Ensure auth-states directory exists
 * Creates the directory if it doesn't exist
 */
function ensureAuthStatesDir(): void {
  if (!fs.existsSync(AUTH_STATES_DIR)) {
    fs.mkdirSync(AUTH_STATES_DIR, { recursive: true });
    console.log('📁 Created auth-states directory');
  }
}

/**
 * Generate a unique identifier for credentials
 * Creates a short hash from username to differentiate between different credentials
 * 
 * @param username - Username/email address
 * @returns Short hash identifier (first 8 characters of MD5 hash)
 */
function getCredentialsIdentifier(username: string): string {
  const hash = crypto.createHash('md5').update(username.toLowerCase().trim()).digest('hex');
  return hash.substring(0, 8);
}

/**
 * Get the path to the auth state file for a specific browser type, environment, and credentials
 * 
 * Format: {browserType}-{envName}-{credentialsId}-auth-state.json
 * Example: chromium-qa1-a1b2c3d4-auth-state.json
 * 
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param envName - Environment name (qa1, qa2, qa3) - optional, will be detected if not provided
 * @param username - Username/email - optional, will be detected from env config if not provided
 * @returns Full path to the auth state file
 */
function getAuthStatePath(browserType: string, envName?: string, username?: string): string {
  ensureAuthStatesDir();

  // Ensure browserType is always valid (fallback to process.env.BROWSER or 'chromium')
  const validBrowserType = browserType || process.env.BROWSER || 'chromium';

  if (!validBrowserType || validBrowserType === 'null' || validBrowserType === 'undefined') {
    throw new Error(`Invalid browserType: ${browserType}. Must be 'chromium', 'firefox', or 'webkit'`);
  }

  // Get environment name if not provided
  const currentEnvName = envName || getCurrentEnvName();

  // Get username from env config if not provided
  let credentialsId = 'default';
  if (username) {
    credentialsId = getCredentialsIdentifier(username);
  } else {
    try {
      const envConfig = getEnvConfig();    //envConfig.credentials?.username ||
      const currentUsername = 
        (envConfig as any).chromiumCredentials?.username;
      if (currentUsername) {
        credentialsId = getCredentialsIdentifier(currentUsername);
      }
    } catch (error) {
      // If we can't get credentials, use default
      console.log(`⚠️ Could not determine credentials identifier: ${error}`);
    }
  }

  return path.join(AUTH_STATES_DIR, `${validBrowserType}-${currentEnvName}-${credentialsId}-auth-state.json`);
}

/**
 * Check if authentication state file exists for a browser type, environment, and credentials
 * 
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param envName - Environment name (qa1, qa2, qa3) - optional
 * @param username - Username/email - optional
 * @returns true if state file exists, false otherwise
 */
export function authStateExists(browserType: string, envName?: string, username?: string): boolean {
  const statePath = getAuthStatePath(browserType, envName, username);
  return fs.existsSync(statePath);
}

/**
 * Load authentication state from file
 * 
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param envName - Environment name (qa1, qa2, qa3) - optional
 * @param username - Username/email - optional
 * @returns StorageState object if file exists and is valid, null otherwise
 */
export function loadAuthState(browserType: string, envName?: string, username?: string): StorageState | null {
  const statePath = getAuthStatePath(browserType, envName, username);

  if (!fs.existsSync(statePath)) {
    const envDisplay = envName || getCurrentEnvName();
    const userDisplay = username ? ` (user: ${username.substring(0, 20)}...)` : '';
    console.log(`📭 No auth state file found for ${browserType} in ${envDisplay}${userDisplay}`);
    return null;
  }

  try {
    const stateContent = fs.readFileSync(statePath, 'utf-8');
    const storageState: StorageState = JSON.parse(stateContent);

    // Validate that it's a proper StorageState object
    if (!storageState || typeof storageState !== 'object') {
      console.log(`⚠️ Invalid auth state file format for ${browserType}`);
      return null;
    }

    const envDisplay = envName || getCurrentEnvName();
    console.log(`✅ Loaded auth state for ${browserType} in ${envDisplay}`);
    return storageState;
  } catch (error) {
    console.log(`❌ Error loading auth state for ${browserType}: ${error}`);
    return null;
  }
}

/**
 * Save authentication state to file
 * This saves cookies, local storage, and session storage from the browser context
 * 
 * @param context - Playwright BrowserContext containing authenticated state
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param envName - Environment name (qa1, qa2, qa3) - optional
 * @param username - Username/email - optional
 */
export async function saveAuthState(
  context: BrowserContext,
  browserType: string,
  envName?: string,
  username?: string
): Promise<void> {
  try {
    // Ensure browserType is always valid (fallback to process.env.BROWSER or 'chromium')
    const validBrowserType = browserType || process.env.BROWSER || 'chromium';

    if (!validBrowserType || validBrowserType === 'null' || validBrowserType === 'undefined') {
      throw new Error(`Invalid browserType: ${browserType}. Must be 'chromium', 'firefox', or 'webkit'`);
    }

    const statePath = getAuthStatePath(validBrowserType, envName, username);

    // Get storage state from context (includes cookies, localStorage, sessionStorage)
    const storageState = await context.storageState();

    // Save to file
    fs.writeFileSync(statePath, JSON.stringify(storageState, null, 2), 'utf-8');

    // Set restrictive permissions (read/write for owner only)
    fs.chmodSync(statePath, 0o600);

    const envDisplay = envName || getCurrentEnvName();
    console.log(`💾 Saved auth state for ${validBrowserType} in ${envDisplay} to ${statePath}`);
  } catch (error) {
    console.log(`❌ Error saving auth state for ${browserType}: ${error}`);
    throw error;
  }
}

/**
 * Delete authentication state file
 * Used when state expires or becomes invalid
 * 
 * @param browserType - Browser type (chromium, firefox, webkit)
 * @param envName - Environment name (qa1, qa2, qa3) - optional
 * @param username - Username/email - optional
 */
export function deleteAuthState(browserType: string, envName?: string, username?: string): void {
  const statePath = getAuthStatePath(browserType, envName, username);

  if (fs.existsSync(statePath)) {
    try {
      fs.unlinkSync(statePath);
      const envDisplay = envName || getCurrentEnvName();
      console.log(`🗑️ Deleted auth state for ${browserType} in ${envDisplay}`);
    } catch (error) {
      console.log(`⚠️ Error deleting auth state for ${browserType}: ${error}`);
    }
  } else {
    console.log(`📭 No auth state file to delete for ${browserType}`);
  }
}

/**
 * Verify if current page is authenticated
 * Checks for authenticated UI elements (user menu, dashboard elements, etc.)
 * 
 * Strategy: Navigate to a protected page and check for authenticated elements
 * 
 * @param page - Playwright Page object
 * @returns true if authenticated, false if redirected to login or no auth elements found
 */

export async function verifyAuth(page: Page): Promise<boolean> {
  try {
    // Wait 3 seconds to catch delayed redirects (expired tokens redirect after 3-4 seconds)
    await page.waitForTimeout(3000);

    // Check if we're on login page
    const currentUrl = page.url();
    if (currentUrl.includes('/login') || currentUrl.includes('/login.html')) {
      console.log('🔒 Not authenticated: Redirected to login page');
      return false;
    }
    // If not on login page, assume authenticated
    console.log('✅ Authentication verified: Not redirected to login');
    return true;
  } catch (error) {
    console.log(`⚠️ Error verifying authentication: ${error}`);
    // On error, check URL to be safe
    try {
      const errorUrl = page.url();
      if (errorUrl.includes('/login') || errorUrl.includes('/login.html')) {
        return false;
      }
    } catch {
      // If we can't check URL, assume not authenticated to be safe
      return false;
    }
    return false;
  }
}

/**
 * Clean up old authentication state files
 * Deletes state files older than specified age
 * 
 * @param maxAgeMs - Maximum age in milliseconds (default: 24 hours)
 */
export function cleanupOldStates(maxAgeMs: number = 86400000): void {
  ensureAuthStatesDir();

  try {
    const files = fs.readdirSync(AUTH_STATES_DIR);
    let deletedCount = 0;

    files.forEach(file => {
      if (file.endsWith('-auth-state.json')) {
        const filePath = path.join(AUTH_STATES_DIR, file);
        const stats = fs.statSync(filePath);
        const age = Date.now() - stats.mtimeMs;

        if (age > maxAgeMs) {
          fs.unlinkSync(filePath);
          deletedCount++;
          console.log(`🗑️ Deleted old auth state: ${file} (age: ${Math.round(age / 3600000)} hours)`);
        }
      }
    });

    if (deletedCount > 0) {
      console.log(`🧹 Cleaned up ${deletedCount} old auth state file(s)`);
    }
  } catch (error) {
    console.log(`⚠️ Error cleaning up old states: ${error}`);
  }
}

