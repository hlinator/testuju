import { siteConfig } from "@/site.config";

export type Point = { lat: number; lon: number };

/** 66.3906 → 66°23′ — degrees and rounded minutes. */
const dm = (v: number) => {
  const d = Math.floor(v);
  return `${d}°${String(Math.round((v - d) * 60)).padStart(2, "0")}′`;
};
const ll = (p: Point) => `${p.lat},${p.lon}`;

export const coordsLabelFor = (p: Point) => `${dm(p.lat)}N ${dm(p.lon)}E`;
export const mapsUrlFor = (p: Point) => `https://www.google.com/maps/search/?api=1&query=${ll(p)}`;
export const directionsUrlFor = (p: Point) => `https://www.google.com/maps/dir/?api=1&destination=${ll(p)}`;

/** Site-wide defaults: the Aavasaksa base. */
export const coordsLabel = coordsLabelFor(siteConfig.coords);
export const mapsUrl = mapsUrlFor(siteConfig.coords);
export const directionsUrl = directionsUrlFor(siteConfig.coords);
export const embedUrl = (locale: string) => `https://www.google.com/maps?q=${ll(siteConfig.coords)}&z=10&hl=${locale}&output=embed`;
