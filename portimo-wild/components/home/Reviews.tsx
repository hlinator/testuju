import { getLocale, getTranslations } from "next-intl/server";
import { reviews } from "@/content/reviews";
import type { Locale } from "@/content/types";
import { getActivity } from "@/content/activities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewsCarousel } from "./ReviewsCarousel";

export async function Reviews() {
  const t = await getTranslations("home.reviews");
  const locale = (await getLocale()) as Locale;
  const items = reviews.map((r) => ({
    text: r.text[locale],
    who: `${r.name}, ${r.country}`,
    meta: `${r.source} · ${getActivity(r.activity)?.title[locale] ?? ""}`,
    rating: r.rating,
  }));
  return (
    <section data-section="reviews" className="mx-auto grid max-w-[1440px] gap-14 px-5 pb-36 md:grid-cols-12 md:px-10 md:pb-56">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="md:col-span-4" />
      <div className="md:col-span-7 md:col-start-6">
        <ReviewsCarousel items={items} />
      </div>
    </section>
  );
}
