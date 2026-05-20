import * as dotenv from 'dotenv';
dotenv.config();

import { BeforeAll } from '@cucumber/cucumber';
import * as fs from 'fs';
import * as path from 'path';

BeforeAll(async function () {
  const allureResultsDir = path.join(process.cwd(), 'reports/allure-results');
  const shouldClean = process.env.CLEAN_ALLURE_RESULTS !== 'false';

  if (shouldClean) {
    try {
      if (fs.existsSync(allureResultsDir)) {
        fs.rmSync(allureResultsDir, { recursive: true, force: true });
      }
      fs.mkdirSync(allureResultsDir, { recursive: true });
    } catch (error) {
      console.error('Failed to clean Allure results directory:', error);
    }
  }
});
