// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { defaultSeasonFor, initSeasonScript, SEASON_STORAGE_KEY } from "@/lib/season";

describe("defaultSeasonFor", () => {
  it.each([
    ["2026-12-17", "winter"],
    ["2027-04-30", "winter"],
    ["2027-05-01", "summer"],
    ["2027-10-31", "summer"],
    ["2027-11-01", "winter"],
  ])("%s -> %s", (d, s) => {
    expect(defaultSeasonFor(new Date(`${d}T12:00:00Z`))).toBe(s);
  });
});

describe("initSeasonScript", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-17T12:00:00Z"));
    localStorage.clear();
    delete document.documentElement.dataset.season;
  });
  afterEach(() => vi.useRealTimers());

  it("uses the stored season over the date", () => {
    localStorage.setItem(SEASON_STORAGE_KEY, "summer");
    new Function(initSeasonScript)();
    expect(document.documentElement.dataset.season).toBe("summer");
  });

  it("falls back to the date when storage holds garbage", () => {
    localStorage.setItem(SEASON_STORAGE_KEY, "bogus");
    new Function(initSeasonScript)();
    expect(document.documentElement.dataset.season).toBe("winter");
  });
});
