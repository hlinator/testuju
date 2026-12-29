import { Suspense } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { activities } from "@/content/activities";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActivityRow } from "@/components/activities/ActivityRow";
import { FilteredList } from "@/components/activities/FilteredList";

export async function generateMetadata({ params }: PageProps<"/[locale]/activities">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "activities.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/activities", title: t("title"), description: t("description") });
}

export default async function ActivitiesPage({ params }: PageProps<"/[locale]/activities">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("activities");
  const items = await Promise.all(
    activities.map(async (a, i) => ({
      slug: a.slug, seasons: a.seasons, durationMin: a.durationMin, difficulty: a.difficulty,
      dogFriendly: a.dogFriendly, familyFriendly: a.familyFriendly, minAge: a.minAge,
      node: await ActivityRow({ a, locale: locale as Locale, index: i }),
    })),
  );
  return (
    <main>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <section className="mx-auto max-w-[1440px] px-5 pb-40 md:px-10">
        <Suspense
          fallback={
            <ul className="mt-16 space-y-24 md:space-y-36">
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
