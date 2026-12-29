import { getLocale, getTranslations } from "next-intl/server";
import { photo, type PhotoId } from "@/content/photos";
import { getActivity } from "@/content/activities";
import type { Locale } from "@/content/types";
import type { Season } from "@/lib/season";
import type { IconName } from "@/components/brand/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SeasonsSplit } from "./SeasonsSplit";

/** One photo per season, both from the air over a northern river: the same place, twice. */
const SEASONS: { key: Season; image: PhotoId; position: string; trips: string[] }[] = [
  { key: "winter", image: "river-winter", position: "50% 45%", trips: ["northern-lights-hunt", "kicksled-reindeer", "ice-fishing-tornio"] },
  { key: "summer", image: "river-aerial", position: "50% 60%", trips: ["midnight-sun-hike", "tornio-river-canoeing", "berry-mushroom-foraging"] },
];
const FACTS = ["light", "temp", "snow"] as const;

/** Sized so heading and both seasons fit one screen on a laptop. */
export async function Seasons() {
  const t = await getTranslations("home.seasons");
  const locale = (await getLocale()) as Locale;
  const panels = SEASONS.map((s) => {
    const img = photo(s.image);
    return {
      key: s.key,
      name: t(`${s.key}.name`),
      months: t(`${s.key}.months`),
      pitch: t(`${s.key}.pitch`),
      link: t(`${s.key}.link`),
      image: { src: img.src, alt: img.alt[locale], position: s.position },
      facts: FACTS.map((f) => ({ label: t(`${s.key}.facts.${f}.label`), value: t(`${s.key}.facts.${f}.value`) })),
      trips: s.trips.map((slug) => {
        const a = getActivity(slug)!;
        return { slug, title: a.title[locale], icon: a.icon as IconName };
      }),
    };
  });

  return (
    <section data-section="seasons" className="mx-auto flex max-w-[1440px] flex-col justify-center px-5 py-16 md:min-h-[100svh] md:px-10 md:py-20">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="lg:col-span-8" />
        <Reveal delay={200} className="hidden md:block lg:col-span-4">
          <p className="max-w-md leading-relaxed text-mist">{t("lead")}</p>
        </Reveal>
      </div>
      <SeasonsSplit panels={panels} seam={t("seam")} />
    </section>
  );
}
