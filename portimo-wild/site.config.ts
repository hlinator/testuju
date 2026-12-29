/** Single source of brand + contact facts. Rename the brand here only. */
export const siteConfig = {
  name: { primary: "Portimo", script: "Wild" },
  tagline: "Outdoor activities in Lapland",
  /** Public origin, used for canonical URLs, sitemap and OG. Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://portimo-wild.vercel.app").replace(/\/$/, ""),
  email: "hello@portimowild.fi",
  phone: "+358 40 018 8899",
  whatsapp: "+358452160803",
  address: "Aavasaksantie 1, 95600 Ylitornio, Finland",
  postal: { street: "Aavasaksantie 1", code: "95600", city: "Ylitornio", region: "Lapland", country: "FI" },
  coords: { lat: 66.3906, lon: 23.7286 },
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
  },
  parent: "Santa Claus Station",
  parentUrl: "https://www.santaclausstation.com/en/",
} as const;

export const brandName = `${siteConfig.name.primary} ${siteConfig.name.script}`;
