export type BrowserName = 'chromium' | 'firefox' | 'webkit';

/**
 * Credential set interface
 */
export interface CredentialSet {
  username: string;
  password: string;
}

/**
 * Key-based credential block
 */
export interface KeyedCredentialBlock {
  chromiumCredentials?: CredentialSet;
  firefoxCredentials?: CredentialSet;
  webkitCredentials?: CredentialSet;
}

/**
 * Environment config interface (partial)
 */
export interface EnvironmentConfig {
  /** Optional map of credential key -> per-browser credentials (e.g. credentials["ishanparnami"]) */
  credentials?: Record<string, KeyedCredentialBlock>;
  chromiumCredentials?: CredentialSet;
  firefoxCredentials?: CredentialSet;
  webkitCredentials?: CredentialSet;
}

/**
 * Get browser-specific credentials from environment config, optionally by key.
 * If credentialKey is set and envConfig.credentials[credentialKey] exists, uses that block;
 * otherwise uses top-level chromiumCredentials / firefoxCredentials / webkitCredentials.
 *
 * @param browserType - Browser type ('chromium', 'firefox', or 'webkit')
 * @param envConfig - Environment configuration object (e.g., qa1, qa2)
 * @param credentialKey - Optional key (e.g. "ishanparnami") to look up under envConfig.credentials
 * @returns Credential set for the specified browser
 */
export function getBrowserCredentialsWithKey(
  browserType: BrowserName | string,
  envConfig: EnvironmentConfig,
  credentialKey?: string
): CredentialSet {
  const normalizedBrowser = normalizeBrowserType(browserType);

  let source: KeyedCredentialBlock | EnvironmentConfig | undefined;

  if (credentialKey && envConfig.credentials?.[credentialKey]) {
    source = envConfig.credentials[credentialKey];
  }

  if (!source) {
    source = envConfig;
  }

  let browserCreds: CredentialSet | undefined;
  switch (normalizedBrowser) {
    case 'chromium':
      browserCreds = source.chromiumCredentials;
      break;
    case 'firefox':
      browserCreds = source.firefoxCredentials;
      break;
    case 'webkit':
      browserCreds = source.webkitCredentials;
      break;
  }
  return browserCreds || { username: '', password: '' };
}

/**
 * Get browser-specific credentials from environment config (default credentials only).
 *
 * @param browserType - Browser type ('chromium', 'firefox', or 'webkit')
 * @param envConfig - Environment configuration object (e.g., qa3Env)
 * @returns Credential set for the specified browser
 */
export function getBrowserCredentials(
  browserType: BrowserName | string,
  envConfig: EnvironmentConfig
): CredentialSet {
  return getBrowserCredentialsWithKey(browserType, envConfig);
}

/**
 * Normalize browser type string to standard format
 * 
 * @param browserType - Browser type string (may vary)
 * @returns Normalized browser type ('chromium', 'firefox', or 'webkit')
 */
function normalizeBrowserType(browserType: string): BrowserName {
  const normalized = browserType.toLowerCase().trim();

  // Handle common variations
  if (normalized.includes('chrome') || normalized.includes('chromium')) {
    return 'chromium';
  }
  if (normalized.includes('firefox')) {
    return 'firefox';
  }
  if (normalized.includes('webkit') || normalized.includes('safari')) {
    return 'webkit';
  }

  // Default to chromium if unknown
  console.warn(`Unknown browser type: ${browserType}. Defaulting to chromium.`);
  return 'chromium';
}

