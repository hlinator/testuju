import { test, expect } from "@playwright/test";
import { photoList } from "../../content/photos";

test("gallery season filter and lightbox", async ({ page }) => {
  await page.goto("/en/gallery");
  const items = page.locator("[data-gallery-item]");
  const all = await items.count();
  expect(all).toBeGreaterThan(20);
  await page.locator("main fieldset label", { hasText: "Summer" }).click();
  await expect(page.locator("main fieldset").getByRole("radio", { name: "Summer" })).toBeChecked();
  await expect.poll(() => items.count()).toBeLessThan(all);

  const first = items.first().getByRole("button");
  await first.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const src1 = await dialog.locator("img").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => dialog.locator("img").getAttribute("src")).not.toBe(src1);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test("faq search filters questions", async ({ page }) => {
  await page.goto("/en/faq");
  const qs = page.locator("[data-faq-item]");
  const all = await qs.count();
  expect(all).toBeGreaterThanOrEqual(18);
  await page.getByRole("searchbox").fill("dog");
  await expect.poll(() => qs.count()).toBeLessThan(all);
});

test("contact form validates and never posts", async ({ page }) => {
  const posts: string[] = [];
  page.on("request", (r) => r.method() === "POST" && posts.push(r.url()));
  await page.goto("/en/contact");
  await page.getByLabel("Name").fill("Test Person");
  await page.getByLabel("Email").fill("not-an-email");
  await page.getByLabel("Message").fill("Hello, do you have space for four in January?");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  await page.getByLabel("Email").fill("test@example.test");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("main").getByRole("status")).toContainText("Thank you");
  expect(posts).toEqual([]);
});

test("credits list every photo", async ({ page }) => {
  await page.goto("/en/credits");
  for (const p of photoList) await expect(page.locator(`[data-credit="${p.id}"]`)).toHaveCount(1);
});

test("about shows the team", async ({ page }) => {
  await page.goto("/en/about");
  await expect(page.getByRole("heading", { name: "Mikko Rautio" })).toBeVisible();
});

test("404 page", async ({ page }) => {
  const r = await page.goto("/en/does-not-exist");
  expect(r?.status()).toBe(404);
  await expect(page.getByText("You’ve wandered off the trail")).toBeVisible();
  await expect(page.getByRole("link", { name: /back to the start/i })).toHaveAttribute("href", "/en");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the page is readable and one season is shown", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('[data-section="activities"] h3').filter({ visible: true })).toHaveCount(7);
    await expect(page.getByRole("heading", { name: "Before you pack" })).toBeVisible();
  });
});

test("contact map: directions link, click-to-load Google Maps", async ({ page }) => {
  const google: string[] = [];
  page.on("request", (r) => /(^|\.)google\.com|gstatic\.com/.test(new URL(r.url()).hostname) && google.push(r.url()));
  await page.goto("/en/contact");
  const dir = page.getByRole("link", { name: /Get directions/ });
  await expect(dir).toHaveAttribute("href", "https://www.google.com/maps/dir/?api=1&destination=66.3906,23.7286");
  await expect(page.locator("main iframe")).toHaveCount(0);
  expect(google).toEqual([]);
  await page.getByRole("button", { name: "Show map" }).click();
  const frame = page.locator("main iframe");
  await expect(frame).toHaveCount(1);
  expect(await frame.getAttribute("src")).toMatch(/^https:\/\/www\.google\.com\/maps/);
  await expect(frame).toHaveAttribute("title", /Aavasaksa/);
});

test("home place section links to Google Maps", async ({ page }) => {
  await page.goto("/en");
  const link = page.locator('[data-section="place"]').getByRole("link", { name: /Open in Google Maps/ });
  await expect(link).toHaveAttribute("href", /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=66\.3906,23\.7286$/);
});
