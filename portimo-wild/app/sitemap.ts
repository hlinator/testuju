import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { activities } from "@/content/activities";
import { localizedUrl } from "@/lib/seo";

const PATHS = ["/", "/winter", "/summer", "/activities", "/about", "/gallery", "/faq", "/contact", ...activities.map((a) => `/activities/${a.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    routing.locales.map((l) => ({
      url: localizedUrl(l, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/activities/") ? 0.8 : 0.6,
      alternates: { languages: Object.fromEntries(routing.locales.map((x) => [x, localizedUrl(x, path)])) },
    })),
  );
}
