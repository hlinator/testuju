/** Winter and summer live in the season switch; their guide pages are linked from the home page and footer. */
export const NAV_ITEMS = [
  { key: "activities", href: "/activities" },
  { key: "about", href: "/about" },
  { key: "gallery", href: "/gallery" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
] as const;

export const SEASON_ITEMS = [
  { key: "winter", href: "/winter" },
  { key: "summer", href: "/summer" },
] as const;
