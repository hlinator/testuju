import { describe, it, expect } from "vitest";
import { sunTimes, AURORA_DARK, BLUE_LIGHT } from "@/lib/sun";

const LAT = 66.3906, LON = 23.7286;

describe("sunTimes at Aavasaksa", () => {
  it("winter solstice: almost no daylight", () => {
    const s = sunTimes(new Date("2026-12-21T10:00:00Z"), LAT, LON);
    expect(s.daylightMinutes).toBeGreaterThanOrEqual(0);
    expect(s.daylightMinutes).toBeLessThanOrEqual(180); // real-world ~2 h at 66.4°N
    expect([null, "night"]).toContain(s.polar);
  });
  it("summer solstice: polar day", () => {
    const s = sunTimes(new Date("2027-06-21T10:00:00Z"), LAT, LON);
    expect(s.polar).toBe("day");
    expect(s.daylightMinutes).toBe(1440);
    expect(s.sunrise).toBeNull();
  });
  it("equinox: about 12 hours", () => {
    const s = sunTimes(new Date("2027-03-20T10:00:00Z"), LAT, LON);
    expect(Math.abs(s.daylightMinutes - 720)).toBeLessThanOrEqual(30);
    expect(s.sunrise).toBeInstanceOf(Date);
    expect(s.sunset!.getTime()).toBeGreaterThan(s.sunrise!.getTime());
  });
});

describe("darkness for aurora", () => {
  const dark = (d: string) => 1440 - sunTimes(new Date(d), LAT, LON, AURORA_DARK).daylightMinutes;
  it("there is none in June and plenty in December", () => {
    expect(dark("2027-06-15T12:00:00Z")).toBe(0);
    expect(dark("2026-12-15T12:00:00Z")).toBeGreaterThan(14 * 60);
  });
  it("blue light lasts longer than the sun is up", () => {
    const d = new Date("2026-12-21T10:00:00Z");
    expect(sunTimes(d, LAT, LON, BLUE_LIGHT).daylightMinutes).toBeGreaterThan(sunTimes(d, LAT, LON).daylightMinutes);
  });
});
