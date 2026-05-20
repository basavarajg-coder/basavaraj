/**
 * ============================================================================
 * LOGGER CONFIGURATION
 * ============================================================================
 * Centralized configuration for enabling/disabling loggers via environment variables.
 * 
 * Purpose:
 * - Control which loggers are enabled/disabled via environment variables
 * - Works both locally and in Jenkins CI/CD
 * - Default: All loggers enabled (backward compatible)
 * 
 * Environment Variables:
 * - ENABLE_VALIDATION_LOG=true|false (default: true)
 * - ENABLE_NETWORK_LOG=true|false (default: true)
 * - ENABLE_TEST_LOG=true|false (default: true)
 * - ENABLE_FAILURE_LOG=true|false (default: true)
 * - ENABLE_API_LOG=true|false (default: true)
 * - ENABLE_CONSOLE_LOG=true|false (default: true)
 * - KEEP_TEST_LOG_ON_PASS=true|false (default: false) - Keep test logs even when tests pass
 * 
 * Usage:
 * - Local: ENABLE_VALIDATION_LOG=false npm run test:cucumber
 * - Jenkins: Set environment variable in Jenkins job configuration
 * ============================================================================
 */

/**
 * Parse boolean environment variable
 * Supports: 'true', 'false', '1', '0', 'yes', 'no' (case insensitive)
 * @param envVar - Environment variable value
 * @param defaultValue - Default value if envVar is not set
 * @returns boolean value
 */
function parseBooleanEnv(envVar: string | undefined, defaultValue: boolean): boolean {
  if (envVar === undefined || envVar === '') {
    return defaultValue;
  }
  
  const normalized = envVar.toLowerCase().trim();
  
  // Support multiple formats
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
    return true;
  }
  
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false;
  }
  
  // If value is not recognized, return default
  console.warn(`⚠️  Invalid boolean value "${envVar}" for logger config, using default: ${defaultValue}`);
  return defaultValue;
}

/**
 * Logger configuration interface
 */
export interface LoggerConfig {
  validationLog: boolean;
  networkLog: boolean;
  testLog: boolean;
  failureLog: boolean;
  apiLog: boolean;
  consoleLog: boolean;
  keepTestLogOnPass: boolean;
}

/**
 * Get logger configuration from environment variables
 * @returns LoggerConfig object with enabled/disabled flags
 */
export function getLoggerConfig(): LoggerConfig {
  return {
    validationLog: parseBooleanEnv(process.env.ENABLE_VALIDATION_LOG, true),
    networkLog: parseBooleanEnv(process.env.ENABLE_NETWORK_LOG, true),
    testLog: parseBooleanEnv(process.env.ENABLE_TEST_LOG, true),
    failureLog: parseBooleanEnv(process.env.ENABLE_FAILURE_LOG, true),
    apiLog: parseBooleanEnv(process.env.ENABLE_API_LOG, true),
    consoleLog: parseBooleanEnv(process.env.ENABLE_CONSOLE_LOG, true),
    keepTestLogOnPass: parseBooleanEnv(process.env.KEEP_TEST_LOG_ON_PASS, false),
  };
}

/**
 * Check if validation logging is enabled
 * @returns true if validation logging is enabled
 */
export function isValidationLogEnabled(): boolean {
  return getLoggerConfig().validationLog;
}

/**
 * Check if network logging is enabled
 * @returns true if network logging is enabled
 */
export function isNetworkLogEnabled(): boolean {
  return getLoggerConfig().networkLog;
}

/**
 * Check if test logging is enabled
 * @returns true if test logging is enabled
 */
export function isTestLogEnabled(): boolean {
  return getLoggerConfig().testLog;
}

/**
 * Check if failure logging is enabled
 * @returns true if failure logging is enabled
 */
export function isFailureLogEnabled(): boolean {
  return getLoggerConfig().failureLog;
}

/**
 * Check if API logging is enabled
 * @returns true if API logging is enabled
 */
export function isApiLogEnabled(): boolean {
  return getLoggerConfig().apiLog;
}

/**
 * Check if console logging is enabled
 * @returns true if console logging is enabled
 */
export function isConsoleLogEnabled(): boolean {
  return getLoggerConfig().consoleLog;
}

/**
 * Log current logger configuration (for debugging)
 */
export function logLoggerConfig(): void {
  const config = getLoggerConfig();
  console.log('\n📋 Logger Configuration:');
  console.log(`   Validation Log: ${config.validationLog ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`   Network Log: ${config.networkLog ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`   Test Log: ${config.testLog ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`   Failure Log: ${config.failureLog ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`   API Log: ${config.apiLog ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`   Console Log: ${config.consoleLog ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`   Keep Test Log On Pass: ${config.keepTestLogOnPass ? '✅ Enabled' : '❌ Disabled'}\n`);
}

