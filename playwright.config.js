import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 3,        // 👈 controls parallel execution
  retries: 0,
  use: {
    headless: true,
  },
});
