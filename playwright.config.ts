import { defineConfig, devices } from '@playwright/test';

/**
 * Generate Timestamp
 */
function getTimestamp() {
  const now = new Date();

  const pad = (n: number) =>
    n.toString().padStart(2, '0');

  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
}

const timestamp = getTimestamp();

/**
 * Playwright Test Configuration
 */
export default defineConfig({

  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  retries: (globalThis as any).process?.env?.CI ? 2 : 0,

  workers: (globalThis as any).process?.env?.CI ? 1 : undefined,

  forbidOnly: (globalThis as any).process?.env?.CI,

  // Reporters
  reporter: [

    // Playwright HTML Report
    [
      'html',
      {
        open: 'never',
        outputFolder: `playwright-report/${timestamp}`
      }
    ],

    // Allure Report
    [
      'allure-playwright',
      {
        resultsDir: `allure-results/${timestamp}`,
        detail: true,
        suiteTitle: true
      }
    ]
  ],

  // Global test settings
  use: {

    // baseURL: 'http://localhost:3000',

    trace: 'on-first-retry',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',
  },

  // Browser projects
  projects: [

    {
      name: 'chromium',

      use: {

        ...devices['Desktop Chrome'],

        viewport: {
          width: 1920,
          height: 1080
        },

        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },

    {
      name: 'firefox',

      use: {

        ...devices['Desktop Firefox'],

        viewport: {
          width: 1920,
          height: 1080
        },

        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },

    /*
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
  ],
});