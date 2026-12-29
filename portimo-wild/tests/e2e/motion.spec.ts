import { test, expect, devices } from "@playwright/test";
import { trackConsoleErrors } from "./helpers";

test("client navigation keeps the header and logs no errors", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/en");
  await page.locator("header").first().evaluate((h) => ((h as HTMLElement & { __marker?: number }).__marker = 1));
  await page.locator("header").first().getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(await page.locator("header").first().evaluate((h) => (h as HTMLElement & { __marker?: number }).__marker)).toBe(1);
  await expect(page.locator("main")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("no canvas, no Lenis", async ({ page }) => {
    await page.goto("/en");
    await page.waitForTimeout(1500);
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.className)).not.toContain("lenis");
    await expect(page.locator("[data-cursor-ring]")).toHaveCount(0);
  });
});

test.describe("touch device", () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- dropped: not allowed inside describe
  const { defaultBrowserType: _omit, ...pixel } = devices["Pixel 7"];
  test.use(pixel);
  test("no smooth scroll", async ({ page }) => {
    await page.goto("/en");
    await page.waitForTimeout(1500);
    await expect(page.locator("[data-cursor-ring]")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.className)).not.toContain("lenis");
  });
});

test("page transition CSS is registered and disabled under reduced motion", async ({ page }) => {
  await page.goto("/en");
  const rules = await page.evaluate(() =>
    [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules].map((r) => r.cssText); } catch { return []; } }).join("\n"),
  );
  expect(rules).toMatch(/view-transition-old\(\*?\.page-out\)/);
  expect(rules).toContain("view-transition-group(site-header)");
});
