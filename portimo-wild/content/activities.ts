import type { Activity, ActivityText, L10n } from "./types";
import { activityBases } from "./activities.en";
import { activityTranslations } from "./activities.l10n";

type Tr = (typeof activityTranslations)["fi"][string];
/** Translations give itinerary texts only; the times always come from English. */
function pick<K extends keyof ActivityText>(en: ActivityText, tr: Tr | undefined, key: K): ActivityText[K] {
  if (!tr) return en[key];
  if (key === "itinerary") return en.itinerary.map((s, i) => ({ time: s.time, text: tr.itinerary[i] ?? s.text })) as ActivityText[K];
  return (tr[key as Exclude<K, "itinerary">] ?? en[key]) as ActivityText[K];
}

function l10n<K extends keyof ActivityText>(slug: string, en: ActivityText, key: K): L10n<ActivityText[K]> {
  return { en: en[key], fi: pick(en, activityTranslations.fi[slug], key), de: pick(en, activityTranslations.de[slug], key) };
}

export const activities: Activity[] = activityBases.map(({ en, ...b }) => ({
  ...b,
  title: l10n(b.slug, en, "title"),
  short: l10n(b.slug, en, "short"),
  long: l10n(b.slug, en, "long"),
  includes: l10n(b.slug, en, "includes"),
  bring: l10n(b.slug, en, "bring"),
  itinerary: l10n(b.slug, en, "itinerary"),
}));

const bySlug = new Map(activities.map((a) => [a.slug, a]));

export function getActivity(slug: string): Activity | undefined {
  return bySlug.get(slug);
}

export function activitiesFor(season: "winter" | "summer" | "all"): Activity[] {
  return season === "all" ? activities : activities.filter((a) => a.seasons.includes(season));
}
