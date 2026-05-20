/**
 * ============================================================================
 * ALLURE SETUP HELPER
 * ============================================================================
 * Helper functions for Allure initialization and metadata.
 * 
 * Functions:
 * - generateAllureEnvironmentProperties: Generate environment.properties file
 * - addAllureMetadata: Add labels, environment variables, tags to Allure
 * - generateAllureExecutorInfo: Generate executor.json for Allure
 * ============================================================================
 */

import * as path from 'path';
import * as fs from 'fs';
import { addLabel, addEnvironment } from '../../../../src/utils/allure-helper';
import { getEnvConfig, getCurrentEnvName } from '../../../../src/utils/env-helper';

/**
 * Generate environment.properties for Allure (only once per test run)
 * @param browserType - Browser type (chromium, firefox, webkit)
 */
export async function generateAllureEnvironmentProperties(browserType: string): Promise<void> {
  try {
    const envPropertiesPath = path.join(process.cwd(), 'reports/allure-results', 'environment.properties');
    const envPropertiesDir = path.dirname(envPropertiesPath);

    // Only generate if it doesn't exist (to avoid overwriting in parallel runs)
    if (!fs.existsSync(envPropertiesPath)) {
      if (!fs.existsSync(envPropertiesDir)) {
        fs.mkdirSync(envPropertiesDir, { recursive: true });
      }

      const envName = getCurrentEnvName();
      const envConfig = getEnvConfig();

      // Get browser version (will be set after browser is launched)
      let browserVersion = 'Unknown';
      try {
        // Try to get browser version from Playwright
        const { chromium, firefox, webkit } = require('playwright');
        let browserInstance;
        if (browserType === 'chromium') {
          browserInstance = chromium;
        } else if (browserType === 'firefox') {
          browserInstance = firefox;
        } else if (browserType === 'webkit') {
          browserInstance = webkit;
        }

        if (browserInstance) {
          // Launch browser temporarily to get version
          const tempBrowser = await browserInstance.launch({ headless: true });
          browserVersion = tempBrowser.version();
          await tempBrowser.close();
        }
      } catch (versionError) {
        console.warn(`Could not detect browser version: ${versionError}`);
      }

      // Get Playwright version from package.json
      let playwrightVersion = 'Unknown';
      try {
        const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf-8'));
        playwrightVersion =
          packageJson.devDependencies?.['@playwright/test'] ||
          packageJson.devDependencies?.['playwright'] ||
          'Unknown';
        // Remove ^ or ~ prefix if present
        playwrightVersion = playwrightVersion.replace(/^[\^~]/, '');
      } catch (error) {
        console.warn(`Could not read Playwright version: ${error}`);
      }

      // Get Cucumber version from package.json
      let cucumberVersion = 'Unknown';
      try {
        const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf-8'));
        cucumberVersion = packageJson.devDependencies?.['@cucumber/cucumber'] || 'Unknown';
        // Remove ^ or ~ prefix if present
        cucumberVersion = cucumberVersion.replace(/^[\^~]/, '');
      } catch (error) {
        console.warn(`Could not read Cucumber version: ${error}`);
      }

      // Get application URL from environment config
      const applicationUrl = envConfig.loginUrl || 'Unknown';

      // Get OS information
      const osType = process.platform;
      const osVersion = require('os').release();

      // Get execution mode
      const executionMode = process.env.HEADED === 'true' ? 'headed' : 'headless';

      // Build environment properties content
      const envProperties = [
        '# ============================================================================',
        '# ALLURE ENVIRONMENT PROPERTIES',
        '# Generated automatically during test execution',
        '# ============================================================================',
        '',
        '# Application Configuration',
        `Application.URL=${applicationUrl}`,
        `Application.Environment=${envName}`,
        '',
        '# Browser Information',
        `Browser.Type=${browserType}`,
        `Browser.Version=${browserVersion}`,
        `Browser.Chromium=${browserType === 'chromium' ? browserVersion : 'N/A'}`,
        `Browser.Firefox=${browserType === 'firefox' ? browserVersion : 'N/A'}`,
        `Browser.WebKit=${browserType === 'webkit' ? browserVersion : 'N/A'}`,
        '',
        '# System Information',
        `OS=${osType}`,
        `OS.Version=${osVersion}`,
        `Node.Version=${process.version}`,
        '',
        '# Framework Versions',
        `Playwright.Version=${playwrightVersion}`,
        `Cucumber.Version=${cucumberVersion}`,
        `Framework.Version=1.0.0`,
        '',
        '# Test Execution',
        `Execution.Type=${process.env.JENKINS ? 'Jenkins' : 'Local'}`,
        `Execution.Browser=${browserType}`,
        `Execution.Mode=${executionMode}`,
        `Execution.Parallel=${process.env.PARALLEL === 'true' ? 'true' : 'false'}`,
        '',
        '# Credentials (masked for security)',
        `Credentials.Environment=${envName}`,
        `Credentials.Username=***masked***`,
        '',
      ].join('\n');

      fs.writeFileSync(envPropertiesPath, envProperties);
      console.log(`📋 Environment properties generated: ${envPropertiesPath}`);
    }
  } catch (envError) {
    console.warn(`Failed to generate environment.properties: ${envError}`);
  }
}

/**
 * Add dynamic metadata to Allure
 * Adds labels, environment variables, and tags
 * @param scenario - Cucumber scenario object
 * @param browserType - Browser type (chromium, firefox, webkit)
 */
export function addAllureMetadata(scenario: any, browserType: string): void {
  try {
    const envName = getCurrentEnvName();

    // Add browser and environment labels
    addLabel('browser', browserType);
    addLabel('environment', envName);

    // Add environment variables
    addEnvironment('Browser Type', browserType);
    addEnvironment('Test Environment', envName);
    addEnvironment('Node Version', process.version);
    addEnvironment('OS', process.platform);

    // Add scenario tags as labels
    const tags = scenario.pickle.tags.map((t: any) => t.name);
    tags.forEach((tag: string) => {
      if (tag.startsWith('@')) {
        const tagName = tag.substring(1);
        // Skip allure tags (they're handled by reporter)
        if (!tagName.startsWith('allure.')) {
          addLabel('tag', tagName);
        }
      }
    });
  } catch (metadataError) {
    console.warn(`Failed to add dynamic metadata: ${metadataError}`);
  }
}

/**
 * Generate executor.json for Allure (for trend tracking)
 * Only generates once per test run (check if already exists)
 */
export function generateAllureExecutorInfo(): void {
  try {
    const executorPath = path.join(process.cwd(), 'reports/allure-results', 'executor.json');
    const executorDir = path.dirname(executorPath);

    // Only generate if it doesn't exist (to avoid overwriting in parallel runs)
    if (!fs.existsSync(executorPath)) {
      if (!fs.existsSync(executorDir)) {
        fs.mkdirSync(executorDir, { recursive: true });
      }

      const executorData = {
        buildName: process.env.JENKINS_BUILD_NUMBER ? `Build ${process.env.JENKINS_BUILD_NUMBER}` : 'Local Build',
        buildUrl: process.env.BUILD_URL || '',
        reportUrl: process.env.ALLURE_REPORT_URL || '',
        reportName: 'Allure Report',
        buildOrder: parseInt(process.env.BUILD_NUMBER || '0'),
        name: process.env.JENKINS ? 'Jenkins' : 'Local',
        type: process.env.JENKINS ? 'jenkins' : 'local',
        url: process.env.JENKINS_URL || '',
      };

      fs.writeFileSync(executorPath, JSON.stringify(executorData, null, 2));
      console.log(`📊 Executor info generated: ${executorPath}`);
    }
  } catch (executorError) {
    console.warn(`Failed to generate executor.json: ${executorError}`);
  }
}

