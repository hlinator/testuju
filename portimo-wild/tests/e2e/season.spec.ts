import { test, expect } from "@playwright/test";

test("stored summer season is applied before first paint", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("pw-season", "summer"));
  const seen: string[] = [];
  await page.exposeFunction("report", (s: string) => seen.push(s));
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () =>
      // @ts-expect-error injected
      window.report(document.documentElement.dataset.season),
    );
  });
  await page.goto("/en");
  await expect.poll(() => seen[0]).toBe("summer");
});

test("season switch toggles and persists", async ({ page }) => {
  await page.goto("/en");
  await page.evaluate(() => localStorage.setItem("pw-season", "winter"));
  await page.reload();
  await page.locator('[data-season-option="summer"]').first().click();
  await expect(page.locator("html")).toHaveAttribute("data-season", "summer");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-season", "summer");
});
