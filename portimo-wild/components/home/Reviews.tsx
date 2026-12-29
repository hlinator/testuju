import { getLocale, getTranslations } from "next-intl/server";
import { reviews } from "@/content/reviews";
import type { Locale } from "@/content/types";
import { getActivity } from "@/content/activities";

/** Layout for guest quotes. The texts are invented samples and say so on the page until real ones replace them. */
export async function Reviews() {
  const t = await getTranslations("home.reviews");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="reviews" className="section-y bg-bg-2">
      <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <h2 className="title-md">{t("title")}</h2>
          <p className="text-muted">{t("sample")}</p>
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name}>
              <figure className="flex h-full flex-col">
                <blockquote className="text-xl leading-normal">{t("quote", { text: r.text[locale] })}</blockquote>
                <figcaption className="mt-5 lg:mt-auto lg:pt-5">
                  <span className="block font-semibold">{r.name}, {r.country}</span>
                  <span className="text-muted">{getActivity(r.activity)?.title[locale]}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
