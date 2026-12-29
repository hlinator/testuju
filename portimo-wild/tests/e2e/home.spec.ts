import { test, expect } from "@playwright/test";

const ORDER = ["hero", "activities", "light", "company", "place", "reviews", "faq", "final-cta"];

test("homepage sections in order with exactly 2 full-bleed photos", async ({ page }) => {
  await page.goto("/en");
  const found = await page.locator("[data-section]").evaluateAll((els) => els.map((e) => e.getAttribute("data-section")));
  expect(found).toEqual(ORDER);
  expect(await page.locator("[data-fullbleed]").count()).toBe(2);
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

test("phones get a swipeable activity row, larger screens a grid", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  const rail = page.locator("[data-rail]");
  const scrollable = () => rail.evaluate((e) => e.scrollWidth > e.clientWidth + 1);
  expect(await scrollable()).toBe(true);
  await page.setViewportSize({ width: 820, height: 1100 });
  await expect.poll(scrollable).toBe(false);
});

test("year of light: picking a day updates the figures", async ({ page }) => {
  await page.goto("/en");
  const light = page.locator('[data-section="light"]');
  const slider = light.getByRole("slider", { name: "Day of the year" });
  await slider.fill("171"); // 21 June
  await expect(light.getByText("21 June")).toBeVisible();
  await expect(light.getByText("Doesn’t set")).toBeVisible();
  await expect(light.getByText("Not tonight, too light")).toBeVisible();
  await slider.fill("354"); // 21 December
  await expect(light.getByText("21 December")).toBeVisible();
  await slider.press("ArrowRight");
  await expect(light.getByText("22 December")).toBeVisible();
});

for (const width of [320, 390, 768, 1024, 1280, 1920]) {
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/de", "/fi/activities", "/de/activities/northern-lights-hunt", "/de/winter", "/de/book?activity=snowshoe-forest-trail&step=2", "/de/contact", "/fi/faq", "/de/about"]) {
      await page.goto(path);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(extra, path).toBeLessThanOrEqual(0);
    }
  });
}

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("no canvas is created", async ({ page }) => {
    await page.goto("/en");
    await page.waitForTimeout(2500);
    expect(await page.locator("canvas").count()).toBe(0);
  });
});

test("desktop has the native cursor only", async ({ page }) => {
  await page.goto("/en");
  await page.mouse.move(400, 400);
  await page.waitForTimeout(800);
  await expect(page.locator("[data-cursor-ring], [data-cursor]")).toHaveCount(0);
});

test("a click on an activity tile opens the activity", async ({ page }) => {
  await page.goto("/en");
  const link = page.locator("[data-rail] a").filter({ visible: true }).first();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 30_000 });
});
