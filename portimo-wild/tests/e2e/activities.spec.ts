import { test, expect } from "@playwright/test";

test("list filters by season from the URL", async ({ page }) => {
  await page.goto("/en/activities?season=winter");
  await expect(page.locator("[data-activity-row]")).toHaveCount(7);
});

test("dog filter updates URL and list", async ({ page }) => {
  await page.goto("/en/activities");
  await expect(page.locator("[data-activity-row]")).toHaveCount(13);
  await page.getByRole("checkbox", { name: "Dog-friendly" }).check();
  await expect(page).toHaveURL(/dog=1/);
  // exiting rows animate out first, so wait for the list to settle
  await expect.poll(() => page.locator("[data-activity-row]").count()).toBeLessThan(13);
  expect(await page.locator("[data-activity-row]").count()).toBeGreaterThan(0);
});

test("detail page shows facts and booking link", async ({ page }) => {
  await page.goto("/en/activities/northern-lights-hunt");
  await expect(page.getByRole("heading", { level: 1, name: "Northern Lights Hunt" })).toBeVisible();
  await expect(page.locator("[data-facts]")).toContainText("€109");
  await expect(page.getByRole("link", { name: "Book this activity" })).toHaveAttribute("href", "/en/book?activity=northern-lights-hunt");
});

test("mobile sticky booking bar", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("/en/activities/northern-lights-hunt");
  await page.mouse.wheel(0, 1200);
  await expect(page.locator("[data-sticky-book]")).toBeVisible();
});

test("unknown activity is a 404", async ({ page }) => {
  const r = await page.goto("/en/activities/nope");
  expect(r?.status()).toBe(404);
});

test("season pages render", async ({ page }) => {
  for (const s of ["winter", "summer"]) {
    const r = await page.goto(`/en/${s}`);
    expect(r?.status()).toBe(200);
    await expect(page.locator("[data-activity-row]")).toHaveCount(7);
  }
});

test("meeting point shows a photo with Google Maps links to that activity's spot, not the drawn map", async ({ page }) => {
  await page.goto("/en/activities/tornio-river-canoeing");
  const meet = page.locator("[data-meeting]");
  await expect(meet.getByText("Tornio river jetty, Aavasaksa")).toBeVisible();
  await expect(meet.getByRole("link", { name: /Get directions/ })).toHaveAttribute("href", "https://www.google.com/maps/dir/?api=1&destination=66.3958,23.7158");
  await expect(meet.getByRole("link", { name: /Open in Google Maps/ })).toHaveAttribute("href", /query=66\.3958,23\.7158/);
  await expect(meet.locator("img").first()).toBeVisible();
  await expect(page.locator(".map-draw")).toHaveCount(0);
});
