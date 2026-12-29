import { test, expect } from "@playwright/test";

const NAV = ["Winter", "Summer", "Activities", "About", "Gallery", "Contact"];

test("desktop header has primary nav and booking CTA", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const n of NAV) await expect(nav.getByRole("link", { name: n, exact: true })).toBeVisible();
  await expect(page.getByRole("banner").getByRole("link", { name: /Book your adventure/ })).toHaveAttribute("href", "/en/book");
});

test("mobile menu opens, closes on Escape and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("/en");
  const btn = page.getByRole("button", { name: "Menu" });
  await btn.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (const n of NAV) await expect(dialog.getByRole("link", { name: n, exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(btn).toBeFocused();
});

test("locale switch keeps the page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en");
  await page.getByRole("button", { name: /Language/ }).click();
  await page.getByRole("menuitem", { name: "Suomi" }).click();
  await expect(page).toHaveURL(/\/fi$/, { timeout: 30_000 });
  await expect(page.locator("html")).toHaveAttribute("lang", "fi");
});

test("footer shows contact email and credits link", async ({ page }) => {
  await page.goto("/en");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByText("hello@portimowild.fi")).toBeVisible();
  await expect(footer.getByRole("link", { name: "Photo credits" })).toHaveAttribute("href", "/en/credits");
});
