/**
 * ============================================================================
 * LOGGER SETUP HELPER
 * ============================================================================
 * Helper functions for logger initialization.
 * 
 * Functions:
 * - initializeAllLoggers: Initialize all loggers (test, validation, failure, network)
 * - resetAllLoggers: Reset all loggers
 * ============================================================================
 */

import { initializeLogger, resetLogger } from '../../../../src/utils/test-logger';
import {
  initializeValidationLogger,
  resetValidationLogger,
} from '../../../../src/utils/validation-logger';
import {
  initializeFailureLogger,
  resetFailureLogger,
} from '../../../../src/utils/failure-logger';
import {
  initializeNetworkLogger,
  resetNetworkLogger,
  setLoggingConfig,
  configureFromTags,
} from '../../../../src/utils/network-logger';
import { getEnvConfig } from '../../../../src/utils/env-helper';
import { getLoggerConfig, logLoggerConfig } from '../../../../src/utils/logger-config';

/**
 * Initialize all loggers for this scenario
 * @param scenarioName - Scenario name
 * @param tags - Array of scenario tags
 */
export function initializeAllLoggers(scenarioName: string, tags: string[]): void {
  // Get logger configuration from environment variables
  const loggerConfig = getLoggerConfig();
  
  // Log logger configuration (only once, on first scenario)
  if (process.env.LOGGER_CONFIG_LOGGED !== 'true') {
    logLoggerConfig();
    process.env.LOGGER_CONFIG_LOGGED = 'true';
  }
  
  // Initialize logger for this scenario (creates log file) - only if enabled
  if (loggerConfig.testLog) {
    initializeLogger();
  }

  // Initialize validation logger for this scenario (creates validation log file) - only if enabled
  if (loggerConfig.validationLog) {
    initializeValidationLogger(scenarioName);
  }

  // Initialize failure logger for this scenario (always call so module state is set; when disabled no file is created)
  initializeFailureLogger(scenarioName);

  // Initialize network logger for this scenario (creates network log files) - only if enabled
  if (loggerConfig.networkLog || loggerConfig.apiLog) {
    initializeNetworkLogger(scenarioName);
  }

  // Load network logging config from environment (only if network logging is enabled)
  if (loggerConfig.networkLog || loggerConfig.apiLog) {
    const networkEnvConfig = getEnvConfig();
    if ((networkEnvConfig as any).networkLogging) {
      setLoggingConfig((networkEnvConfig as any).networkLogging);
    }

    // Apply tag-based overrides
    configureFromTags(tags);
  }
}

/**
 * Reset all loggers for next scenario
 */
export function resetAllLoggers(): void {
  resetLogger();
  resetValidationLogger();
  resetFailureLogger();
  resetNetworkLogger();
}

