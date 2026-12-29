import { describe, it, expect } from "vitest";
import { getActivity } from "@/content/activities";
import { getAvailability, availableDates } from "@/lib/availability";

const nl = getActivity("northern-lights-hunt")!;
const walk = getActivity("dog-friendly-walk")!;
const TODAY = "2026-12-17";

describe("getAvailability", () => {
  it("is empty outside the activity's seasons", () => expect(getAvailability(nl, "2027-07-10", TODAY)).toEqual([]));
  it("is empty on Sundays", () => expect(getAvailability(nl, "2027-01-10", TODAY)).toEqual([]));
  it("is empty in the past", () => expect(getAvailability(nl, "2026-12-16", TODAY)).toEqual([]));
  it("is empty more than 180 days ahead", () => expect(getAvailability(walk, "2027-07-01", TODAY)).toEqual([]));
  it("is empty for malformed dates", () => expect(getAvailability(nl, "2027-02-30", TODAY)).toEqual([]));
  it("gives deterministic slots in season", () => {
    const a = getAvailability(nl, "2027-01-12", TODAY);
    expect(a.length).toBeGreaterThan(0);
    expect(a.every((s) => s.spotsLeft >= 0 && s.spotsLeft <= 8)).toBe(true);
    expect(getAvailability(nl, "2027-01-12", TODAY)).toEqual(a);
    expect(a.map((s) => s.time)).toEqual(nl.startTimes);
  });
});

describe("availableDates", () => {
  it("lists only bookable days of the month", () => {
    const d = availableDates(nl, "2027-01", TODAY);
    expect(d.length).toBeGreaterThan(15);
    expect(d).not.toContain("2027-01-10");
    expect(d.every((x) => x.startsWith("2027-01-"))).toBe(true);
  });
  it("is empty for a summer month", () => expect(availableDates(nl, "2027-07", TODAY)).toEqual([]));
});
