import { loadEnvironmentConfig } from '../framework/env-loader';

export function getEnvConfig() {
  const envName = process.env.TEST_ENV || 'qa3';
  return loadEnvironmentConfig(envName);
}

export function getCurrentEnvName(): string {
  return process.env.TEST_ENV || 'qa3';
}

