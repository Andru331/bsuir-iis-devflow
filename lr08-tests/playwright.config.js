import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4129',
    browserName: 'chromium',
    launchOptions: { chromiumSandbox: true },
    screenshot: 'only-on-failure',
    trace: 'on',
  },
  webServer: {
    command: 'npm run start -- -p 4129',
    url: 'http://127.0.0.1:4129',
    timeout: 30000,
  },
  reporter: [['list'], ['html', { open: 'never' }]],
});
