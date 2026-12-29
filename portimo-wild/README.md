# Portimo Wild

Production: https://portimo-wild.vercel.app

Year-round outdoor activities on Aavasaksa hill (Ylitornio, Finnish Lapland) — a design proposal. Next.js 16 App Router, React 19, Tailwind 4, next-intl (EN / FI / DE), static pages, content in code. Booking is a demo: no payment, nothing is sent.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

On machines where Windows Application Control blocks the native SWC binary, use `npm run dev:local` / `npm run build:local` / `npm run start:local` (WASM SWC + webpack).

## Test

```bash
npm run lint
npm run typecheck        # route typegen + tsc
npm test                 # Vitest: content, availability, pricing, booking params, i18n parity …
npx playwright test      # e2e against a dev server on :3100
PW_BASE_URL=https://portimo-wild.vercel.app npx playwright test   # same suite against a deployment
```

## Design

- Two seasons, two themes: winter is the blue hour (dark), summer is daylight (light). Tokens live at the top of `app/globals.css`.
- One typeface (Familjen Grotesk) and one action colour (falu red). Red is only for buttons and the chosen day.
- The “year of light” chart and the figures in the hero are calculated from the sun’s position at Aavasaksa (`lib/sun.ts`, `lib/light.ts`), not typed in.
- Voice: short, dry, concrete. No superlatives, no promises about the weather.

## Before real use

Reviews, team names and portraits are samples; booking and the contact form send nothing; there is no privacy page yet.

## Deploy

```bash
npx vercel@latest deploy --prod --yes
```

Vercel builds with `next build --webpack`. Set `NEXT_PUBLIC_SITE_URL` to the final domain; canonical URLs, hreflang, sitemap and Open Graph all use it.

## Rename the brand

“Portimo Wild” is a working name. Change `name` in `site.config.ts` (wordmark, titles, JSON-LD, footer all read it), then the copy in `messages/*.json` that mentions the name (`grep -rn "Portimo" messages content`).

## Swap photos and content

- Photos: `content/photos.ts` — one entry per photo (`id`, Unsplash URL, `alt` in three languages, credit). Activities, gallery and pages refer to photos by `id`. New hosts must be allowed in `next.config.ts` → `images.remotePatterns`.
- Activities: `content/activities.en.ts` (facts, prices, start times, texts) + `content/activities.l10n.ts`.
- FAQ, team, reviews: `content/faq.ts`, `content/team.ts`, `content/reviews.ts`.
- Contact facts (phone, address, coordinates): `site.config.ts`.

### CMS-ready

All content goes through typed objects in `content/` (`content/types.ts`). Moving to a headless CMS means replacing those modules with fetchers that return the same types; pages and components do not change.

## Translations need native review

English is the source language. Finnish (warm, short, informal *sinä*) and German (formal *Sie*) were written by the developer, not by native speakers. Have a native speaker read them before launch.

Where the copy lives:

- UI strings: `messages/{en,fi,de}.json` (same keys in every file)
- Activities: `content/activities.en.ts` (English) and `content/activities.l10n.ts` (FI/DE; itinerary times always come from English)
- FAQ: `content/faq.ts` and `content/faq.l10n.ts`
- Team, reviews, photo alt texts: `content/team.ts`, `content/reviews.ts`, `content/photos.ts`

`tests/unit/i18n-parity.test.ts` fails when a key is missing or a FI/DE value is still an English copy. Names and numbers are allowed through its `ALLOW` list.
