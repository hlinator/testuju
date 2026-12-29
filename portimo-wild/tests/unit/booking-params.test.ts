import { describe, it, expect } from "vitest";
import { parseBookingParams, toSearchParams } from "@/lib/booking-params";
import { getActivity } from "@/content/activities";
import { getAvailability } from "@/lib/availability";

const TODAY = "2026-12-17";
const p = (s: string) => parseBookingParams(new URLSearchParams(s), TODAY);
// A slot on 2027-01-12 with room for 3 — derived, so the test doesn't hard-code mock spots.
const nl = getActivity("northern-lights-hunt")!;
const SLOT = getAvailability(nl, "2027-01-12", TODAY).find((s) => s.spotsLeft >= 3)!.time;

describe("parseBookingParams", () => {
  it("never throws on garbage and falls back to step 1", () => {
    const r = p("activity=nope&date=2020-01-01&adults=0&children=99");
    expect(r.params.step).toBe(1);
    expect(r.error).toBe("unknown-activity");
  });
  it("defaults to step 1 with 2 adults", () => {
    expect(p("").params).toEqual({ step: 1, adults: 2, children: 0, addOns: [] });
  });
  it("an activity alone moves to step 2", () => expect(p("activity=northern-lights-hunt").params.step).toBe(2));
  it("keeps a valid full state at the given step", () => {
    const r = p(`activity=northern-lights-hunt&date=2027-01-12&time=${SLOT}&adults=2&children=1&addons=gear,transfer&step=5`);
    expect(r.error).toBeUndefined();
    expect(r.params).toMatchObject({ step: 5, date: "2027-01-12", time: SLOT, adults: 2, children: 1, addOns: ["gear", "transfer"] });
  });
  it("rejects an unavailable date", () => {
    const r = p("activity=northern-lights-hunt&date=2027-07-10&step=4");
    expect(r.error).toBe("invalid-date");
    expect(r.params.step).toBe(2);
    expect(r.params.date).toBeUndefined();
  });
  it("cannot skip ahead without a time", () => expect(p("activity=northern-lights-hunt&date=2027-01-12&step=5").params.step).toBe(2));
  it("rejects zero adults", () => expect(p(`activity=northern-lights-hunt&date=2027-01-12&time=${SLOT}&adults=0&step=4`).error).toBe("invalid-guests"));
  it("rejects more guests than the group size", () =>
    expect(p(`activity=northern-lights-hunt&date=2027-01-12&time=${SLOT}&adults=6&children=3&step=4`).error).toBe("invalid-guests"));
  it("rejects children on a 12+ activity", () => {
    const r = p("activity=tornio-river-canoeing&adults=1&children=1&step=3");
    expect(r.error).toBe("invalid-guests");
  });
  it("repairs tampered guest counts so the guest step stays usable (still flags the error)", () => {
    const r = p(`activity=northern-lights-hunt&date=2027-01-12&time=${SLOT}&adults=0&children=999&step=3`);
    expect(r.error).toBe("invalid-guests");
    expect(r.params.adults).toBe(1);
    expect(r.params.adults + r.params.children).toBeLessThanOrEqual(nl.groupMax);
  });
  it("drops children on a 12+ activity", () => {
    const r = p("activity=tornio-river-canoeing&adults=1&children=1");
    expect(r.error).toBe("invalid-guests");
    expect(r.params.children).toBe(0);
  });
  it("drops unknown add-ons", () => expect(p("addons=gear,caviar").params.addOns).toEqual(["gear"]));
  it("round-trips", () => {
    const r = p(`activity=northern-lights-hunt&date=2027-01-12&time=${SLOT}&adults=2&children=1&addons=gear&step=4`);
    expect(p(toSearchParams(r.params).toString()).params).toEqual(r.params);
  });
});
