import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import { activities } from "@/content/activities";
import type { Locale } from "@/content/types";
import { BOOKABLE_MONTHS } from "@/lib/availability";
import { WhenToCome } from "./WhenToCome";

/** The pause between trips and practicalities, put to work: pick a month, see its light and what runs. */
export async function Interlude() {
  const t = await getTranslations("home.interlude");
  const locale = (await getLocale()) as Locale;
  const img = (s: "winter" | "summer") => {
    const p = photo(s === "winter" ? "interlude-winter" : "season-summer");
    return { src: p.src, alt: p.alt[locale] };
  };
  const trips = Object.fromEntries(
    (["winter", "summer"] as const).map((s) => [s, activities.filter((a) => a.seasons.includes(s)).map((a) => ({ slug: a.slug, title: a.title[locale] }))]),
  ) as Record<"winter" | "summer", { slug: string; title: string }[]>;
  return (
    <WhenToCome
      images={{ winter: img("winter"), summer: img("summer") }}
      quotes={{ winter: t("winter"), summer: t("summer") }}
      notes={t.raw("months") as string[]}
      trips={trips}
      bookable={{ winter: [...BOOKABLE_MONTHS.winter], summer: [...BOOKABLE_MONTHS.summer] }}
    />
  );
}
