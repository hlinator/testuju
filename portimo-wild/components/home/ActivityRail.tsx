import { getLocale, getTranslations } from "next-intl/server";
import { activities } from "@/content/activities";
import type { Locale } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ActivityCard } from "./ActivityCard";
import { RailScroller } from "./RailScroller";

export async function ActivityRail() {
  const t = await getTranslations("home.rail");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="activities" className="py-16 md:py-20">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8 px-5 md:px-10">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <Button href="/activities">{t("all")}</Button>
      </div>
      <RailScroller label={t("title")} prev={t("prev")} next={t("next")}>
        {activities.map((a) => (
          <li
            key={a.slug}
            data-rail-card
            data-in-winter={a.seasons.includes("winter") || undefined}
            data-in-summer={a.seasons.includes("summer") || undefined}
            className="w-[75vw] shrink-0 snap-start sm:w-[44vw] lg:w-[26vw] xl:w-[22vw]"
          >
            <ActivityCard a={a} locale={locale} fromLabel={t("from")} />
          </li>
        ))}
      </RailScroller>
    </section>
  );
}
