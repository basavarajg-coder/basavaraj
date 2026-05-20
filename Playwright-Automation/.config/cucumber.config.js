/**
 * ============================================================================
 * CUCUMBER CONFIGURATION
 * ============================================================================
 * Configuration for Cucumber BDD integration with Playwright.
 *
 * This file configures:
 * - Feature files location (modular: all vs specific)
 * - Step definitions location
 * - TypeScript support
 * - Reporters
 *
 * RUN OPTIONS (modular):
 * - All features:     npm run test:cucumber   OR   npm run test:cucumber:all
 * - Specific file:   npm run test:cucumber -- tests/features/login/login.feature
 * - Specific folder: npm run test:cucumber -- tests/features/davinci-accounts
 * - Via env:         FEATURES=tests/features/login npm run test:cucumber
 * ============================================================================
 */

const path = require('path');

// Load environment variables from .env file FIRST (Playwright-Automation root)
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// Use project-local Playwright browsers (run: npm run playwright:install)
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) {
  process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(__dirname, '..', '.playwright-browsers');
}

// Resolve feature paths: run all by default, or only what user asked for.
// Cucumber merges config + CLI paths (repeatable), so we set config paths only when
// no CLI/env paths are given — then "specific" runs use only the passed paths.
function getFeaturePaths() {
  const envPath = process.env.FEATURES;
  if (envPath) {
    return envPath.split(',').map((p) => p.trim()).filter(Boolean);
  }
  const argv = process.argv.slice(2);
  const cliPaths = argv.filter(
    (arg) =>
      !arg.startsWith('-') &&
      (arg.endsWith('.feature') || arg.includes('tests/features') || arg.includes('tests/commerce-content-studio') || arg.includes('tests/commerce-media-campaign-manager') || arg.includes('tests/brandstore-studio'))
  );
  if (cliPaths.length > 0) {
    return cliPaths;
  }
  return ['tests/**/**/**/*.feature','tests/features/**/*.feature'];
}

module.exports = {
  default: {
    // Paths: all features when no args; specific file/folder when passed
    paths: getFeaturePaths(),

    // Step definitions location (TypeScript files)
    requireModule: ['ts-node/register'],
    require: [
      'tests/step-definitions/hooks/allure.hooks.ts',
      'tests/step-definitions/hooks/browser.hooks.ts',
      'tests/step-definitions/common/navigation.steps.ts',
      'tests/step-definitions/common/assertions.steps.ts',
      'tests/step-definitions/people/navigate-to-people.steps.ts',
      'tests/step-definitions/template-account/ads-navigation.steps.ts',
      'tests/step-definitions/templates/template-creation.steps.ts',
      'tests/step-definitions/davinci-accounts/campaign-template-selection.steps.ts',
      
      // Auth
      'tests/Auth/step-definitions/login/login.steps.ts',
      
      // Commerce Content Studio
      'tests/commerce-content-studio/step-definitions/managing-accounts/manage-accounts.steps.ts',
      'tests/commerce-content-studio/step-definitions/asset-sources/add-asset-source.steps.ts',
      'tests/commerce-content-studio/step-definitions/ads/html-ad-creation.steps.ts',
      
      // BrandStore Studio
      'tests/brandstore-studio/step-definitions/Accounts/BrandStore/brandstorebasics.steps.ts',

      // Commerce Media Campaign Manager
      'tests/commerce-media-campaign-manager/step-definitions/Accounts/Campaigns/agenticTemplateBuilder.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Common/manage-accounts.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Common/Davinci-common-functions.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Common/davinci-account-navigation.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Mediachannels/media-channel-creation.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Accounts/Campaigns/create-non-integrated-rpf-campaign.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Accounts/Campaigns/create-Nonint-HybridCampain.steps.ts',
      'tests/commerce-media-campaign-manager/step-definitions/Accounts/creating-davinci-account.steps.ts',
    ],

    // Format options
    format: [
      'pretty',  // Shows organized scenario/step names with ✓ (green) for passed and ✗ (red) for failed
      'json:reports/test-results/cucumber-report.json',
      'html:reports/test-results/cucumber-report.html',
      'message:reports/test-results/cucumber-messages.ndjson',
      './src/reporters/allure-reporter.js:./dummy.txt',  // Allure formatter - generates Allure results
    ],

    // Format options for pretty formatter (colors and symbols)
    formatOptions: {
      'pretty': {
        colorsEnabled: true,
      }
    },

    // Publish quiet mode (suppress publishing to Cucumber Reports)
    publishQuiet: true,

    // Default timeout for steps (in milliseconds)
    defaultTimeout: 60000, // 60 seconds

    // Parallel execution configuration
    // Run tests in parallel across multiple workers
    // Each worker will use different browser and credentials
    parallel: process.env.PARALLEL === 'true' ? 3 : 1, // 3 workers for 3 browsers

    // World parameters (shared context)
    worldParameters: {
      // Browser type can be set via environment variable
      // For parallel execution, each worker gets different browser
      browser: process.env.BROWSER || 'chromium',
      // Headed mode can be set via environment variable
      headed: process.env.HEADED === 'true',
      // // Worker index for parallel execution (0-based)
      // workerIndex: process.env.CUCUMBER_WORKER_ID ? parseInt(process.env.CUCUMBER_WORKER_ID) : 0,
    },
  },
};

