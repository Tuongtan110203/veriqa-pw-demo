import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

if (existsSync('.env')) {
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

export default defineConfig({
  testDir: './tests',
  retries: 1,
  use: {
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  reporter: [
    ['list'],
    [
      '@veriqa-digiex/playwright-reporter',
      {
        apiUrl: process.env.VERIQA_API_URL,
        apiToken: process.env.VERIQA_API_TOKEN,
        projectId: process.env.VERIQA_PROJECT_ID,
        environment: (process.env.VERIQA_ENVIRONMENT as 'development' | 'staging' | 'uat' | 'production') ?? 'staging',
      },
    ],
  ],
});
