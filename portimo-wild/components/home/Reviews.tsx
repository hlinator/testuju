import { getLocale, getTranslations } from "next-intl/server";
import { reviews } from "@/content/reviews";
import { photo } from "@/content/photos";
import type { Locale, PhotoId } from "@/content/types";
import { getActivity } from "@/content/activities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewsCarousel } from "./ReviewsCarousel";

/** A different picture from the trip than the one its card already shows. */
const PHOTOS: Record<string, PhotoId> = { "northern-lights-hunt": "aurora-3", "sauna-ice-hole": "sauna-2", "midnight-sun-hike": "hike-2" };

export async function Reviews() {
  const t = await getTranslations("home.reviews");
  const locale = (await getLocale()) as Locale;
  const items = reviews.map((r) => ({
    text: r.text[locale],
    who: `${r.name}, ${r.country}`,
    trip: { href: `/activities/${r.activity}`, title: getActivity(r.activity)!.title[locale] },
    image: { src: photo(PHOTOS[r.activity] ?? getActivity(r.activity)!.images[0]).src },
    rating: r.rating,
  }));
  return (
    <section data-section="reviews" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-28">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
      <div className="mt-10 md:mt-14">
        <ReviewsCarousel items={items} />
      </div>
    </section>
  );
}
