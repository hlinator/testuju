import { describe, it, expect } from "vitest";
import { parseConfirmation } from "@/lib/confirmation";

const q = (s: string) => parseConfirmation(new URLSearchParams(s));
const OK = "ref=PW-ABC123&activity=northern-lights-hunt&date=2027-01-12&time=20:00&adults=2&children=1";

describe("parseConfirmation", () => {
  it("accepts a well-formed booking", () => {
    expect(q(OK)).toMatchObject({ ref: "PW-ABC123", date: "2027-01-12", time: "20:00", adults: 2, children: 1 });
  });
  it.each([
    ["impossible date", OK.replace("2027-01-12", "2026-13-45")],
    ["month zero", OK.replace("2027-01-12", "2026-00-10")],
    ["impossible time", OK.replace("20:00", "99:99")],
    ["a time the activity never starts at", OK.replace("20:00", "07:00")],
    ["a date outside the activity's season", OK.replace("2027-01-12", "2027-07-12")],
    ["children on a 12+ activity", OK.replace("northern-lights-hunt", "tornio-river-canoeing").replace("20:00", "10:00").replace("2027-01-12", "2027-07-12")],
    ["a bad reference", OK.replace("PW-ABC123", "<script>")],
    ["zero adults", OK.replace("adults=2", "adults=0")],
  ])("rejects %s", (_label, s) => expect(q(s)).toBeNull());
});
