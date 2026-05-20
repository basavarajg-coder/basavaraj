/**
 * ============================================================================
 * ALLURE REPORTER FOR CUCUMBER
 * ============================================================================
 * Custom Allure reporter for Cucumber.js integration.
 * 
 * This reporter extends CucumberJSAllureFormatter and configures:
 * - Results directory: reports/allure-results
 * - Labels mapping from tags
 * - Links mapping from tags
 * ============================================================================
 */

const { AllureRuntime } = require('allure-js-commons');
const { CucumberJSAllureFormatter } = require('allure-cucumberjs');

class AllureReporter extends CucumberJSAllureFormatter {
  constructor(options) {
    super(
      options,
      new AllureRuntime({ resultsDir: './reports/allure-results' }),
      {
        labels: [
          {
            pattern: [/@allure\.epic\.(.*)/],
            name: 'epic',
          },
          {
            pattern: [/@allure\.feature\.(.*)/],
            name: 'feature',
          },
          {
            pattern: [/@allure\.story\.(.*)/],
            name: 'story',
          },
          {
            pattern: [/@allure\.severity\.(.*)/],
            name: 'severity',
          },
          {
            pattern: [/@allure\.owner\.(.*)/],
            name: 'owner',
          },
          {
            pattern: [/@feature:(.*)/],
            name: 'epic',
          },
          {
            pattern: [/@severity:(.*)/],
            name: 'severity',
          },
          {
            pattern: [/@browser:(.*)/],
            name: 'browser',
          },
          {
            pattern: [/@environment:(.*)/],
            name: 'environment',
          },
          {
            pattern: [/@smoke/],
            name: 'tag',
            value: 'smoke',
          },
          {
            pattern: [/@critical/],
            name: 'tag',
            value: 'critical',
          },
          {
            pattern: [/@negative/],
            name: 'tag',
            value: 'negative',
          },
          {
            pattern: [/@validation/],
            name: 'tag',
            value: 'validation',
          },
        ],
        links: [
          {
            pattern: [/@issue=(.*)/],
            type: 'issue',
            urlTemplate: 'http://localhost:8080/issue/%s',
          },
          {
            pattern: [/@tms=(.*)/],
            type: 'tms',
            urlTemplate: 'http://localhost:8080/tms/%s',
          },
        ],
      }
    );
  }
}

module.exports = AllureReporter;

