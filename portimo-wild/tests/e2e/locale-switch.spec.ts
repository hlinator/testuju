import { test, expect, type Page } from "@playwright/test";

test.describe.configure({ timeout: 45_000 });

async function switchTo(page: Page, label: string) {
  await page.locator("header").first().getByRole("button", { name: /language|sprache|kieli/i }).click();
  await page.getByRole("menuitem", { name: label }).click();
}

test("locale switch keeps an activity page", async ({ page }) => {
  await page.goto("/en/activities/northern-lights-hunt");
  await switchTo(page, "Deutsch");
  await expect(page).toHaveURL(/\/de\/activities\/northern-lights-hunt$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Polarlicht-Jagd");
});

test("locale switch keeps the booking step and activity", async ({ page }) => {
  await page.goto("/en/book?activity=snowshoe-forest-trail&step=2");
  await expect(page.getByRole("heading", { name: "Pick a day" })).toBeVisible();
  await switchTo(page, "Suomi");
  await expect(page).toHaveURL(/\/fi\/book\?activity=snowshoe-forest-trail&step=2$/);
  await expect(page.getByRole("heading", { name: "Valitse päivä" })).toBeVisible();
});
