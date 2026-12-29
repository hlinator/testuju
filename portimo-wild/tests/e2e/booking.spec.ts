import { test, expect } from "@playwright/test";

test("full booking flow from an activity page", async ({ page }) => {
  await page.goto("/en/activities/snowshoe-forest-trail");
  await page.getByRole("link", { name: "Book this activity" }).click();
  await expect(page).toHaveURL(/\/en\/book\?activity=snowshoe-forest-trail/);
  await expect(page.getByRole("heading", { name: "Pick a day" })).toBeVisible();

  // keyboard: focus the grid's roving day, then walk right to the first available day
  const day = page.locator('[role="grid"] button[tabindex="0"]');
  await day.focus();
  for (let i = 0; i < 40 && (await day.getAttribute("data-available")) === null; i++) await page.keyboard.press("ArrowRight");
  await expect(day).toHaveAttribute("data-available", "true");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/date=\d{4}-\d{2}-\d{2}/);

  await page.getByRole("radiogroup", { name: "Start time" }).getByRole("radio").and(page.locator(":enabled")).first().click();
  await expect(page.getByRole("heading", { name: "Who’s coming?" })).toBeVisible();

  // reload mid-flow keeps state
  await page.reload();
  await expect(page.getByRole("heading", { name: "Who’s coming?" })).toBeVisible();

  await page.getByRole("checkbox", { name: /Warm gear rental/ }).check();
  await expect(page).toHaveURL(/addons=gear/);
  const total = (await page.locator("[data-running-total]").textContent())!.trim();
  expect(total).toBe("€188"); // 2 × 79 + 2 × 15

  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click(); // empty form → errors
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Email").fill("test@example.test");
  await page.getByLabel("Country").selectOption("DE");
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("Full name")).toHaveValue("Test Person"); // kept in sessionStorage
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByRole("heading", { name: "Check and confirm" })).toBeVisible();
  await expect(page.locator("[data-total]")).toHaveText(total);
  await expect(page.getByText("Free cancellation up to 48 h before the start.")).toBeVisible();
  await page.getByRole("button", { name: "Confirm booking" }).click();

  await expect(page).toHaveURL(/\/en\/book\/confirmed\?/);
  await expect(page.locator("[data-ref]")).toHaveText(/^PW-[A-Z0-9]{6}$/);
  await expect(page.locator("[data-total]")).toHaveText(total);
  expect(page.url()).not.toContain("example.test");
  await expect(page.getByText("A confirmation would be sent to test@example.test.")).toBeVisible();

  const dl = page.waitForEvent("download");
  await page.getByRole("button", { name: "Add to calendar" }).click();
  expect((await dl).suggestedFilename()).toMatch(/^PW-[A-Z0-9]{6}\.ics$/);
});

test("unknown activity shows the error on step 1", async ({ page }) => {
  await page.goto("/en/book?activity=nope");
  await expect(page.locator("[data-booking-error]")).toContainText("couldn’t find that activity");
  await expect(page.getByRole("heading", { name: "Which activity?" })).toBeVisible();
});

test("tampered step cannot skip ahead", async ({ page }) => {
  await page.goto("/en/book?activity=northern-lights-hunt&step=5");
  await expect(page.getByRole("heading", { name: "Pick a day" })).toBeVisible();
});

test("confirmation with a garbage URL shows a recovery link", async ({ page }) => {
  await page.goto("/en/book/confirmed?ref=<script>&activity=x");
  await expect(page.getByText("We couldn’t read this booking.")).toBeVisible();
});

test("confirmation with an impossible date shows the recovery view, not a crash", async ({ page }) => {
  await page.goto("/en/book/confirmed?ref=PW-ABCDEF&activity=northern-lights-hunt&date=2026-13-45&time=20:00&adults=2");
  await expect(page.getByText("We couldn’t read this booking.")).toBeVisible();
});

async function toDetailsStep(page: import("@playwright/test").Page) {
  await page.goto("/en/book?activity=snowshoe-forest-trail");
  const day = page.locator('[role="grid"] button[tabindex="0"]');
  await day.focus();
  for (let i = 0; i < 40 && (await day.getAttribute("data-available")) === null; i++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await page.getByRole("radiogroup", { name: "Start time" }).getByRole("radio").and(page.locator(":enabled")).first().click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("heading", { name: "Your details" })).toBeVisible();
}

test("details step works when the browser blocks storage", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(() =>
    Object.defineProperty(window, "sessionStorage", { get() { throw new DOMException("blocked", "SecurityError"); } }),
  );
  await toDetailsStep(page);
  await page.getByLabel("Full name").fill("Test Person");
  await expect(page.getByLabel("Full name")).toHaveValue("Test Person");
  expect(errors).toEqual([]);
});

test("notes are capped at 1000 characters", async ({ page }) => {
  await toDetailsStep(page);
  await page.getByLabel(/Anything we should know/).fill("x".repeat(1200));
  expect((await page.getByLabel(/Anything we should know/).inputValue()).length).toBe(1000);
});
