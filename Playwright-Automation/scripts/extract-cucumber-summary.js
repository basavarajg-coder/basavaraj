const fs = require('fs');
const path = require('path');

const reportPath = path.join(
  __dirname,
  '..',
  'reports',
  'test-results',
  'cucumber-report.json'
);

let total = 0;
let passed = 0;
let failed = 0;
const failedScenarios = [];

if (!fs.existsSync(reportPath)) {
  console.error('Cucumber report not found:', reportPath);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

data.forEach(feature => {
  feature.elements?.forEach(scenario => {
    total++;

    let failedStep = null;
    let hasFailure = false;

    for (const step of scenario.steps) {
      const status = step.result?.status;

      // ❌ FAILED step or hook
      if (status === 'failed') {
        hasFailure = true;

        if (step.hidden === true) {
          failedStep = `${step.keyword} hook failed`;
        } else {
          failedStep = step.name;
        }
        break;
      }

      // ❌ UNDEFINED step (very important)
      if (status === 'undefined') {
        hasFailure = true;
        failedStep = step.name || 'Undefined step';
        break;
      }
    }

    if (hasFailure) {
      failed++;

      const featureName = scenario.id?.split(';')[0] || 'Unknown Feature';

      failedScenarios.push({
        feature: featureName,
        scenario: scenario.name,
        failedStep
      });
    } else {
      passed++;
    }
  });
});

const summary = {
  total,
  passed,
  failed,
  failedScenarios
};

console.log(JSON.stringify(summary, null, 2));
