import { describe, it, expect } from "vitest";
import { buildIcs } from "@/lib/ics";

describe("buildIcs", () => {
  const ics = buildIcs({ ref: "PW-ABC123", title: "Northern Lights Hunt", start: new Date("2027-01-12T17:00:00Z"), durationMin: 180, location: "Aavasaksa, Finland" });
  it("is a calendar with CRLF lines", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.split("\r\n").length).toBeGreaterThan(8);
    expect(ics.replace(/\r\n/g, "")).not.toContain("\n");
  });
  it("has UTC start and end", () => {
    expect(ics).toContain("DTSTART:20270112T170000Z");
    expect(ics).toContain("DTEND:20270112T200000Z");
  });
  it("has title and escapes commas", () => {
    expect(ics).toContain("SUMMARY:Northern Lights Hunt");
    expect(ics).toContain("LOCATION:Aavasaksa\\, Finland");
    expect(ics).toContain("UID:PW-ABC123@");
  });
});

import { helsinkiToUtc } from "@/lib/ics";
describe("helsinkiToUtc", () => {
  it("handles winter (UTC+2)", () => expect(helsinkiToUtc("2027-01-12", "20:00").toISOString()).toBe("2027-01-12T18:00:00.000Z"));
  it("handles summer (UTC+3)", () => expect(helsinkiToUtc("2027-07-12", "20:00").toISOString()).toBe("2027-07-12T17:00:00.000Z"));
});
