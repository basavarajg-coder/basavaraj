import qa1Env from '../../config/environments/qa1';
import qa2Env from '../../config/environments/qa2';
import qa3Env from '../../config/environments/qa3';
import qa4Env from '../../config/environments/qa4';
import qa5Env from '../../config/environments/qa5';
import auto2Env from '../../config/environments/auto2';
import { NetworkLoggingConfig } from '../utils/network-logger';

export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  loginUrl: string;
  orgId?: string;
  davinciAccountId?: string;
  davinciAccountName?: string;
  templateAccountId?: string;
  credentials?: {
    [key: string]: {
      chromiumCredentials: {
        username: string;
        password: string;
      };
      firefoxCredentials: {
        username: string;
        password: string;
      };
      webkitCredentials: {
        username: string;
        password: string;
      };
    };
  };
  chromiumCredentials: {
    username: string;
    password: string;
  };
  firefoxCredentials: {
    username: string;
    password: string;
  };
  webkitCredentials: {
    username: string;
    password: string;
  };
  ttdAccessToken?: string; 
  networkLogging?: NetworkLoggingConfig;
}

export function loadEnvironmentConfig(envName?: string): EnvironmentConfig {
  const testEnv = envName || process.env.TEST_ENV || 'qa3';

  let config: EnvironmentConfig;

  switch (testEnv.toLowerCase()) {
    case 'qa1':
      config = { ...qa1Env } as EnvironmentConfig;
      break;
    case 'qa2':
      config = { ...qa2Env } as EnvironmentConfig;
      break;
    case 'qa3':
      config = { ...qa3Env } as EnvironmentConfig;
      break;
    case 'qa4':
      config = { ...qa4Env } as EnvironmentConfig;
      break;
    case 'qa5':
      config = { ...qa5Env } as EnvironmentConfig;
      break;
    case 'auto2':
        config = { ...auto2Env } as EnvironmentConfig;
        break;  
    default:
      console.warn(`Unknown environment: ${testEnv}, defaulting to qa3`);
      config = { ...qa3Env } as EnvironmentConfig;
  }

  return config;
}

export function getCurrentEnvironment(): string {
  return process.env.TEST_ENV || 'qa3';
}

