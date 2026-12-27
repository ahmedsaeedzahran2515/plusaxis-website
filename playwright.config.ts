import { defineConfig, devices } from "@playwright/test";
const launchOptions = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
/** Tests run against the real build in Cloudflare's own local runtime, functions included. Build first. */
export default defineConfig({
  testDir: "tests", fullyParallel: true, workers: 2, forbidOnly: Boolean(process.env.CI), retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: "http://localhost:8788", launchOptions, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "npx wrangler pages dev out --port 8788 --compatibility-date=2026-12-01", url: "http://localhost:8788/en", reuseExistingServer: !process.env.CI, timeout: 60_000 },
});
