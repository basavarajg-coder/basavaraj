/**
 * Playwright Configuration for Discovery Scripts
 * 
 * This config is ONLY for running discovery scripts in tests/discovery/ directory
 * Main test execution uses Cucumber BDD
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/discovery',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: process.env.BASE_URL || 'https://vivekkumar-jrf1890.app.qa5.jivox.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: process.env.HEADED !== 'true',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(process.env.HEADED === 'true' ? { viewport: null } : {}),
      },
      ...(process.env.HEADED === 'true'
        ? { launchOptions: { args: ['--start-maximized'] } }
        : {}),
    },
  ],
});

