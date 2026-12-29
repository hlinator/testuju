import { describe, it, expect } from "vitest";
import { activities, activitiesFor, getActivity } from "@/content/activities";
import { photos, photo } from "@/content/photos";

describe("activities content", () => {
  it("has 13 activities with unique slugs", () => {
    expect(activities).toHaveLength(13);
    expect(new Set(activities.map((a) => a.slug)).size).toBe(13);
  });
  it("every image id exists in the photo registry", () => {
    for (const a of activities) for (const id of a.images) expect(photos[id], `${a.slug}:${id}`).toBeDefined();
  });
  it("every activity has itinerary and start times", () => {
    for (const a of activities) {
      expect(a.itinerary.en.length, a.slug).toBeGreaterThanOrEqual(3);
      expect(a.startTimes.length, a.slug).toBeGreaterThanOrEqual(1);
    }
  });
  it("season split is 6 + dog walk each", () => {
    expect(activitiesFor("winter")).toHaveLength(7);
    expect(activitiesFor("summer")).toHaveLength(7);
    expect(activitiesFor("all")).toHaveLength(13);
    expect(activitiesFor("winter").map((a) => a.slug)).toContain("dog-friendly-walk");
  });
  it("prices and rules match the spec", () => {
    expect(getActivity("northern-lights-hunt")?.price).toEqual({ adult: 109, child: 65 });
    expect(getActivity("snowshoe-forest-trail")?.durationMin).toBe(180);
    expect(getActivity("tornio-river-canoeing")?.minAge).toBe(12);
    expect(getActivity("river-fishing")?.minAge).toBe(12);
    expect(getActivity("campfire-evening")?.minAge).toBe(4);
    for (const a of activities) {
      expect(a.groupMax).toBe(8);
      expect(a.price.child).toBe(Math.round(a.price.adult * 0.6));
    }
  });
  it("getActivity returns undefined for unknown slugs", () => {
    expect(getActivity("nope")).toBeUndefined();
  });
  it("photo() resolves ids", () => {
    expect(photo("hero-winter").src).toMatch(/^https:\/\/images\.unsplash\.com\//);
  });
});
