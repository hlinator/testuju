import { test, expect } from "@playwright/test";

const ORDER = ["hero", "intro", "seasons", "activities", "interlude", "why-us", "place", "reviews", "faq", "final-cta"];

test("homepage sections in order with exactly 3 full-bleed photos", async ({ page }) => {
  await page.goto("/en");
  const found = await page.locator("[data-section]").evaluateAll((els) => els.map((e) => e.getAttribute("data-section")));
  expect(found).toEqual(ORDER);
  expect(await page.locator("[data-fullbleed]").count()).toBe(3);
});

test("activity rail follows the season", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("pw-season", "winter"));
  await page.goto("/en");
  const rail = page.locator('[data-section="activities"]');
  await expect(rail.getByRole("link", { name: /Northern Lights Hunt/ }).first()).toBeVisible();
  await expect(rail.getByRole("link", { name: /Tornio River Canoeing/ })).toBeHidden();
  await page.locator('[data-season-option="summer"]').first().click();
  await expect(rail.getByRole("link", { name: /Tornio River Canoeing/ }).first()).toBeVisible();
  await expect(rail.getByRole("link", { name: /Northern Lights Hunt/ })).toBeHidden();
});

test("activity rail is keyboard scrollable", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en");
  const scroller = page.locator('[data-rail]').first();
  await scroller.focus();
  const before = await scroller.evaluate((e) => e.scrollLeft);
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => scroller.evaluate((e) => e.scrollLeft)).toBeGreaterThan(before);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("no canvas is created", async ({ page }) => {
    await page.goto("/en");
    await page.waitForTimeout(2500);
    expect(await page.locator("canvas").count()).toBe(0);
  });
});

test("dragging the activity rail by a photo scrolls it instead of dragging the link", async ({ page }) => {
  await page.goto("/en");
  const rail = page.locator("[data-rail]");
  await rail.scrollIntoViewIfNeeded();
  const img = rail.locator("img").first();
  const box = (await img.boundingBox())!;
  const before = await rail.evaluate((el) => el.scrollLeft);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(box.x + box.width / 2 - i * 30, box.y + box.height / 2);
  await page.mouse.up();
  expect(await rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before + 150);
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/\/en$/);
});

test("desktop has the native cursor only", async ({ page }) => {
  await page.goto("/en");
  await page.mouse.move(400, 400);
  await page.waitForTimeout(800);
  await expect(page.locator("[data-cursor-ring], [data-cursor]")).toHaveCount(0);
});

test("a plain click on a rail card still opens the activity", async ({ page }) => {
  await page.goto("/en");
  const link = page.locator("[data-rail] a").first();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 30_000 });
});

test("both seasons fit one laptop screen and open on hover and keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  const seasons = page.locator('[data-section="seasons"]');
  await seasons.scrollIntoViewIfNeeded();
  expect((await seasons.boundingBox())!.height).toBeLessThanOrEqual(910);
  const summer = seasons.locator('[data-season-card="summer"]');
  const winter = seasons.locator('[data-season-card="winter"]');
  await summer.hover();
  await expect(summer).toHaveAttribute("data-open", "true");
  await expect(summer.getByRole("link", { name: /Canoeing/ })).toBeVisible();
  await seasons.getByRole("button", { name: "Winter" }).press("Enter");
  await expect(winter).toHaveAttribute("data-open", "true");
  await expect(winter.getByRole("link", { name: /Northern Lights/ })).toBeVisible();
});

test("month picker shows the light and the trips of the month", async ({ page }) => {
  await page.goto("/en");
  const s = page.locator('[data-section="interlude"]');
  await s.getByRole("radio", { name: "June" }).check();
  await expect(s.getByText("All 24 hours")).toBeVisible();
  await expect(s.getByRole("link", { name: /summer trips/i })).toHaveAttribute("href", /season=summer/);
  await s.getByRole("radio", { name: "October" }).check();
  await expect(s.getByText(/No regular trips/)).toBeVisible();
});

test("rail arrows move the row", async ({ page }) => {
  await page.goto("/en");
  const rail = page.locator("[data-rail]");
  await expect(page.getByRole("button", { name: "Previous activities" })).toBeDisabled();
  await page.getByRole("button", { name: "More activities" }).click();
  await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(150);
  await expect(page.getByRole("button", { name: "Previous activities" })).toBeEnabled();
});
