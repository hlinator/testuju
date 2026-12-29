import { describe, it, expect } from "vitest";
import { activities } from "@/content/activities";
import { filterActivities, parseFilter, filterToQuery } from "@/lib/filters";

describe("filterActivities", () => {
  it("summer season returns 7", () => expect(filterActivities(activities, { season: "summer" })).toHaveLength(7));
  it("dog filter includes the dog walk and only dog-friendly", () => {
    const r = filterActivities(activities, { season: "all", dogFriendly: true });
    expect(r.map((a) => a.slug)).toContain("dog-friendly-walk");
    expect(r.every((a) => a.dogFriendly)).toBe(true);
  });
  it("maxDuration filters by minutes", () => {
    const r = filterActivities(activities, { season: "all", maxDuration: 120 });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((a) => a.durationMin <= 120)).toBe(true);
  });
  it("family filter excludes 12+ activities", () => {
    const r = filterActivities(activities, { season: "all", familyFriendly: true });
    expect(r.map((a) => a.slug)).not.toContain("tornio-river-canoeing");
  });
});

describe("filter URL round-trip", () => {
  it("parses and serialises", () => {
    const f = parseFilter(new URLSearchParams("season=summer&dog=1&max=180&level=easy"));
    expect(f).toEqual({ season: "summer", dogFriendly: true, maxDuration: 180, difficulty: "easy" });
    expect(filterToQuery(f)).toBe("season=summer&max=180&level=easy&dog=1");
  });
  it("ignores garbage", () => {
    expect(parseFilter(new URLSearchParams("season=autumn&max=abc&level=x"))).toEqual({ season: "all" });
  });
});
