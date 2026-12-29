import { test, expect } from "@playwright/test";
import { trackConsoleErrors } from "./helpers";
import { activities } from "../../content/activities";

test("sitemap lists every locale × route", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const l of ["en", "fi", "de"]) {
    for (const p of ["", "/winter", "/summer", "/activities", "/about", "/gallery", "/faq", "/contact"]) expect(xml).toContain(`/${l}${p}</loc>`);
    for (const a of activities) expect(xml).toContain(`/${l}/activities/${a.slug}</loc>`);
  }
  expect(xml).not.toContain("/book");
});

test("robots points at the sitemap", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  expect(txt).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
});

test("activity page: hreflang + TouristTrip JSON-LD", async ({ page }) => {
  await page.goto("/en/activities/northern-lights-hunt");
  await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute("href", /\/de\/activities\/northern-lights-hunt$/);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/activities\/northern-lights-hunt$/);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(ld["@type"]).toBe("TouristTrip");
  expect(ld.offers.price).toBe(109);
  expect(ld.offers.priceCurrency).toBe("EUR");
});

test("contact page: LocalBusiness JSON-LD", async ({ page }) => {
  await page.goto("/en/contact");
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(ld["@type"]).toBe("LocalBusiness");
  expect(ld.address.addressLocality).toBe("Ylitornio");
});

test("og image is a png", async ({ request }) => {
  const r = await request.get("/en/opengraph-image");
  expect(r.status()).toBe(200);
  expect(r.headers()["content-type"]).toContain("image/png");
});

test("soft navigation to an activity (JSON-LD) logs no errors", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/en/activities");
  await page.getByRole("link", { name: "Northern Lights Hunt" }).first().click();
  await expect(page).toHaveURL(/northern-lights-hunt$/);
  await page.waitForTimeout(1500);
  expect(errors).toEqual([]);
});
