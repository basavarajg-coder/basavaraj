/**
 * ============================================================================
 * ALLURE CONFIGURATION
 * ============================================================================
 * Configuration for Allure reporting integration.
 * 
 * This file configures:
 * - Allure results directory
 * - Allure report directory
 * - Environment variables
 * - Attachments path
 * ============================================================================
 */

module.exports = {
  // Results directory - where Allure results are stored during test execution
  resultsDir: 'reports/allure-results',
  
  // Report directory - where generated Allure HTML report is stored
  reportDir: 'reports/allure-report',
  
  // Configuration directory - where Allure config files are stored
  configDir: 'reports/allure-config',
  
  // Clean results directory before generating report
  cleanResultsDir: true,
  
  // Environment variables to include in report
  environment: {
    // These will be populated dynamically during test execution
    NODE_ENV: process.env.NODE_ENV || 'development',
    TEST_ENV: process.env.TEST_ENV || 'qa3',
    BROWSER: process.env.BROWSER || 'chromium',
    HEADED: process.env.HEADED || 'false',
  },
};

 