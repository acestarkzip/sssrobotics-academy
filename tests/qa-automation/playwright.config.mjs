import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.QA_BASE_URL || 'http://127.0.0.1:4173';
const USE_LOCAL_SERVER = !process.env.QA_BASE_URL;

export default defineConfig({
  testDir: path.join(__dirname, 'specs'),
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  retries: 0,
  workers: 2,
  outputDir: path.join(__dirname, 'test-results'),
  reporter: [
    ['list'],
    ['json', { outputFile: path.join(__dirname, 'test-results', 'playwright-results.json') }]
  ],
  use: {
    baseURL: BASE_URL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
    locale: 'ko-KR'
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } }
    },
    {
      name: 'desktop-webkit',
      use: { ...devices['Desktop Safari'], viewport: { width: 1280, height: 800 } }
    },
    {
      name: 'desktop-firefox',
      use: { ...devices['Desktop Firefox'], viewport: { width: 1280, height: 800 } }
    },
    {
      name: 'mobile-android-chromium',
      use: { ...devices['Pixel 7'] }
    },
    {
      name: 'mobile-ios-webkit',
      use: { ...devices['iPhone 14 Pro'] }
    },
    {
      name: 'mobile-firefox',
      use: {
        ...devices['Desktop Firefox'],
        viewport: { width: 390, height: 844 },
        hasTouch: true
      }
    }
  ],
  ...(USE_LOCAL_SERVER
    ? {
        webServer: {
          command: 'node runners/static-server.mjs',
          cwd: __dirname,
          url: BASE_URL,
          reuseExistingServer: true,
          timeout: 15_000
        }
      }
    : {})
});
