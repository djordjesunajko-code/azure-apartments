import { defineConfig } from '@playwright/test'

const url = process.env.AZURE_TEST_URL || 'http://127.0.0.1:4176/azure-apartments/'
const executablePath = process.env.AZURE_CHROMIUM_PATH
const webkit = process.env.AZURE_TEST_BROWSER === 'webkit'

export default defineConfig({
  testDir: './tests',
  workers: 3,
  reporter: 'list',
  use: {
    baseURL: url,
    browserName: webkit ? 'webkit' : 'chromium',
    launchOptions: executablePath && !webkit ? { executablePath } : undefined,
    reducedMotion: 'reduce',
  },
  webServer: process.env.AZURE_TEST_URL ? undefined : {
    command: 'npm run preview -- --port 4176 --strictPort',
    url,
    reuseExistingServer: !process.env.CI,
  },
})
