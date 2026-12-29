import { describe, it, expect } from "vitest";
import { coordsLabelFor, mapsUrlFor, directionsUrlFor, coordsLabel, directionsUrl } from "@/lib/maps";

describe("maps helpers", () => {
  const jetty = { lat: 66.3958, lon: 23.7158 };
  it("formats degrees and minutes for any point", () => expect(coordsLabelFor(jetty)).toBe("66°24′N 23°43′E"));
  it("links Google Maps to the point", () => {
    expect(mapsUrlFor(jetty)).toBe("https://www.google.com/maps/search/?api=1&query=66.3958,23.7158");
    expect(directionsUrlFor(jetty)).toBe("https://www.google.com/maps/dir/?api=1&destination=66.3958,23.7158");
  });
  it("keeps the site-wide defaults", () => {
    expect(coordsLabel).toBe("66°23′N 23°44′E");
    expect(directionsUrl).toBe("https://www.google.com/maps/dir/?api=1&destination=66.3906,23.7286");
  });
});
