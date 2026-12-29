import { Suspense } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { activities } from "@/content/activities";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActivityTile } from "@/components/activities/ActivityTile";
import { FilteredList } from "@/components/activities/FilteredList";

/** Two double-width tiles turn thirteen activities into five full rows of three. */
const WIDE = ["northern-lights-hunt", "midnight-sun-hike"];

export async function generateMetadata({ params }: PageProps<"/[locale]/activities">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "activities.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/activities", title: t("title"), description: t("description") });
}

export default async function ActivitiesPage({ params }: PageProps<"/[locale]/activities">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("activities");
  const items = activities.map((a) => ({
      slug: a.slug, seasons: a.seasons, durationMin: a.durationMin, difficulty: a.difficulty,
      dogFriendly: a.dogFriendly, familyFriendly: a.familyFriendly, minAge: a.minAge,
      wide: WIDE.includes(a.slug),
      node: <ActivityTile a={a} detail frame="aspect-[3/2] lg:aspect-auto lg:h-[16.5rem]" sizes={WIDE.includes(a.slug) ? "(min-width: 1360px) 840px, (min-width: 1024px) 62vw, (min-width: 640px) 46vw, 92vw" : undefined} />,
  }));
  return (
    <main>
      <PageHeader title={t("title")} lead={t("lead")} />
      <section className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <Suspense
          fallback={
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it) => (
                <li key={it.slug} data-activity-row>{it.node}</li>
              ))}
            </ul>
          }
        >
          <FilteredList items={items} />
        </Suspense>
      </section>
    </main>
  );
}
