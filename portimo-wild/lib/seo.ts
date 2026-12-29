import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig, brandName } from "@/site.config";
import type { Locale } from "@/content/types";

/** Absolute, locale-prefixed URL for a route path like "/activities". */
export function localizedUrl(locale: Locale, path: string): string {
  return `${siteConfig.url}/${locale}${path === "/" ? "" : path}`;
}

/** Title, description, canonical and hreflang alternates (+ x-default → English) for one page. */
export function pageMetadata(opts: { locale: Locale; path: string; title?: string; description: string; noindex?: boolean; image?: string }): Metadata {
  const { locale, path, title, description } = opts;
  const languages = Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)]));
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: localizedUrl(locale, path), languages: { ...languages, "x-default": localizedUrl(routing.defaultLocale, path) } },
    openGraph: {
      type: "website",
      siteName: brandName,
      locale,
      url: localizedUrl(locale, path),
      title: title ? `${title} · ${brandName}` : brandName,
      description,
      ...(opts.image ? { images: [{ url: opts.image, width: 1200, height: 630 }] } : {}),
    },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
