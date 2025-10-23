import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    // Pass custom launch arguments to the browser
    launchOptions: {
      args: [
        // This disables CORS and Mixed Content checks
        // Headed mode already works (if manually allowing - "local.drizzle.studio wants to Look for and connect to any device on your network")
        // This arg: --disable-web-security, allows Headless to bypass that dialog to run the test.
        '--disable-web-security',
      ],
    },

    // Leave baseUrl because we might want to test other api points.
    // This is a boilerplate which just currently tests drizzle studio
    // The url is determined inside the test itself.
    // baseURL: 'http://local.drizzle.studio/',
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true, // useful if using self-signed certs locally
    actionTimeout: 0,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
