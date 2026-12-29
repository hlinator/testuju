import { test, expect } from "@playwright/test";
import { trackConsoleErrors } from "./helpers";

for (const l of ["en", "fi", "de"]) {
  test(`/${l} renders with lang=${l} and no console errors`, async ({ page }) => {
    const errors = trackConsoleErrors(page);
    const res = await page.goto(`/${l}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", l);
    expect(errors).toEqual([]);
  });
}

test("/ redirects by Accept-Language", async ({ browser }) => {
  const ctx = await browser.newContext({ locale: "de-DE" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
  await ctx.close();
});

const ROUTES = [
  "", "/activities", "/activities/northern-lights-hunt", "/activities/tornio-river-canoeing",
  "/winter", "/summer", "/book", "/about", "/gallery", "/faq", "/contact", "/credits",
];

for (const l of ["en", "fi", "de"]) {
  test(`every route answers 200 in ${l}`, async ({ request }) => {
    for (const r of ROUTES) {
      const res = await request.get(`/${l}${r}`);
      expect(res.status(), `/${l}${r}`).toBe(200);
    }
  });
}

test("fi and de pages show translated copy, not English", async ({ page }) => {
  await page.goto("/fi/activities/northern-lights-hunt");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Revontulijahti");
  await page.goto("/de/faq");
  await expect(page.getByText("Wie buche ich ein Erlebnis?")).toBeVisible();
});
