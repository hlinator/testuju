import { describe, it, expect } from "vitest";
import { sunTimes, auroraChance } from "@/lib/sun";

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

describe("auroraChance", () => {
  it("is low in the bright summer months", () => {
    expect(auroraChance(new Date("2027-06-15T12:00:00Z"))).toBe("low");
  });
  it("is deterministic per date", () => {
    const d = new Date("2027-01-12T12:00:00Z");
    expect(auroraChance(d)).toBe(auroraChance(new Date("2027-01-12T20:00:00Z")));
  });
});
