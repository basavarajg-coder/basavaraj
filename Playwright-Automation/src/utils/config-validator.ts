/**
 * ============================================================================
 * CONFIG VALIDATION UTILITY
 * ============================================================================
 * Validates environment configuration to ensure all required values are present.
 * 
 * Purpose:
 * - Ensure all environments have required config values
 * - Provide clear error messages for missing values
 * - Prevent runtime errors from missing config
 * ============================================================================
 */

import { getEnvConfig, getCurrentEnvName } from './env-helper';

/**
 * Required configuration fields
 */
interface RequiredConfigFields {
  baseUrl: string;
  loginUrl?: string;
  credentials: {
    username: string;
    password: string;
  };
  templateAccountId?: string | number;
}

/**
 * Validation result
 */
interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validate environment configuration
 * Checks for required fields and provides clear error messages
 * 
 * @param envName - Optional environment name (defaults to current environment)
 * @returns Validation result with errors and warnings
 */
export function validateEnvironmentConfig(envName?: string): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const currentEnv = envName || getCurrentEnvName();

  try {
    const envConfig = getEnvConfig();

    // Validate baseUrl
    if (!envConfig.baseUrl || typeof envConfig.baseUrl !== 'string' || envConfig.baseUrl.trim() === '') {
      errors.push(`[${currentEnv}] Missing or invalid baseUrl in environment configuration`);
    }

    // Validate credentials
    if (!envConfig.chromiumCredentials || !envConfig.firefoxCredentials || !envConfig.webkitCredentials) {
      errors.push(`[${currentEnv}] Missing credentials object in environment configuration`);
    } else {
      if (!envConfig.chromiumCredentials.username || typeof envConfig.chromiumCredentials.username !== 'string' || envConfig.chromiumCredentials.username.trim() === '') {
        errors.push(`[${currentEnv}] Missing or invalid credentials.username in environment configuration`);
      }
      if (!envConfig.chromiumCredentials.password || typeof envConfig.chromiumCredentials.password !== 'string' || envConfig.chromiumCredentials.password.trim() === '') {
        errors.push(`[${currentEnv}] Missing or invalid credentials.password in environment configuration`);
      }
    }
    if (!envConfig.firefoxCredentials.username || typeof envConfig.firefoxCredentials.username !== 'string' || envConfig.firefoxCredentials.username.trim() === '') {
      errors.push(`[${currentEnv}] Missing or invalid credentials.username in environment configuration`);
    }
    if (!envConfig.firefoxCredentials.password || typeof envConfig.firefoxCredentials.password !== 'string' || envConfig.firefoxCredentials.password.trim() === '') {
      errors.push(`[${currentEnv}] Missing or invalid credentials.password in environment configuration`);
    }
    if (!envConfig.webkitCredentials.username || typeof envConfig.webkitCredentials.username !== 'string' || envConfig.webkitCredentials.username.trim() === '') {
      errors.push(`[${currentEnv}] Missing or invalid credentials.username in environment configuration`);
    }
    if (!envConfig.webkitCredentials.password || typeof envConfig.webkitCredentials.password !== 'string' || envConfig.webkitCredentials.password.trim() === '') {
      errors.push(`[${currentEnv}] Missing or invalid credentials.password in environment configuration`);
    } 

    // Validate templateAccountId (optional but recommended)
    const templateAccountId = (envConfig as any).templateAccountId;
    if (!templateAccountId) {
      warnings.push(`[${currentEnv}] templateAccountId not found in environment configuration (optional but recommended for template account tests)`);
    } else if (typeof templateAccountId !== 'string' && typeof templateAccountId !== 'number') {
      warnings.push(`[${currentEnv}] templateAccountId should be a string or number, found: ${typeof templateAccountId}`);
    }

    // Validate testPerson.organization (optional but recommended)
    const testPerson = (envConfig as any).testPerson;
    if (!testPerson) {
      warnings.push(`[${currentEnv}] testPerson object not found in environment configuration (optional but recommended for people/account tests)`);
    } else if (!testPerson.organization || typeof testPerson.organization !== 'string' || testPerson.organization.trim() === '') {
      warnings.push(`[${currentEnv}] testPerson.organization missing or invalid in environment configuration`);
    }

    // Validate loginUrl (optional - falls back to baseUrl)
    const loginUrl = (envConfig as any).loginUrl;
    if (!loginUrl) {
      warnings.push(`[${currentEnv}] loginUrl not found in environment configuration (will use baseUrl as fallback)`);
    } else if (typeof loginUrl !== 'string' || loginUrl.trim() === '') {
      warnings.push(`[${currentEnv}] loginUrl is invalid (will use baseUrl as fallback)`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  } catch (error) {
    errors.push(`[${currentEnv}] Error loading environment configuration: ${error}`);
    return {
      isValid: false,
      errors,
      warnings,
    };
  }
}

/**
 * Validate and throw error if configuration is invalid
 * Use this at application startup to fail fast if config is missing
 * 
 * @param envName - Optional environment name (defaults to current environment)
 * @throws Error if configuration is invalid
 */
export function validateConfigOrThrow(envName?: string): void {
  const result = validateEnvironmentConfig(envName);
  
  if (!result.isValid) {
    const errorMessage = [
      'Environment configuration validation failed:',
      ...result.errors,
      ...(result.warnings.length > 0 ? ['\nWarnings:', ...result.warnings] : []),
    ].join('\n');
    
    throw new Error(errorMessage);
  }
  
  // Log warnings but don't fail
  if (result.warnings.length > 0) {
    console.warn('Configuration warnings:');
    result.warnings.forEach(warning => console.warn(`  ${warning}`));
  }
}

/**
 * Get validation summary for all environments
 * Useful for documentation or CI/CD checks
 * 
 * @returns Map of environment names to validation results
 */
export function validateAllEnvironments(): Map<string, ValidationResult> {
  const environments = ['qa1', 'qa2', 'qa3', 'qa4'];
  const results = new Map<string, ValidationResult>();

  environments.forEach(env => {
    try {
      const result = validateEnvironmentConfig(env);
      results.set(env, result);
    } catch (error) {
      results.set(env, {
        isValid: false,
        errors: [`Error validating ${env}: ${error}`],
        warnings: [],
      });
    }
  });

  return results;
}

