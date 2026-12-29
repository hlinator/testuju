import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PW_PORT ?? 3100);
const prod = process.env.PW_PROD === "1";
// PW_BASE_URL=https://… runs the suite against a deployed site (no local server).
const remote = process.env.PW_BASE_URL;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: 2,
  reporter: [["list"]],
  use: { baseURL: remote ?? `http://localhost:${PORT}`, trace: "retain-on-failure", launchOptions: { executablePath: process.env.PW_CHROMIUM } },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: remote ? undefined : {
    command: prod ? `node scripts/next-local.mjs start -p ${PORT}` : `node scripts/next-local.mjs dev -p ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    reuseExistingServer: true,
    timeout: 180_000,
  },
});
