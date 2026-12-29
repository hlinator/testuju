import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getActivity } from "@/content/activities";
import { photo } from "@/content/photos";
import type { Locale, PhotoId } from "@/content/types";
import { SEASONS } from "@/lib/season";
import { Link } from "@/i18n/navigation";
import { YearOfLight } from "@/components/light/YearOfLight";

const SIDES: Record<"winter" | "summer", { photo: PhotoId; position: string; trips: string[] }> = {
  winter: { photo: "river-winter", position: "50% 60%", trips: ["kicksled-reindeer", "ice-fishing-tornio", "sauna-ice-hole"] },
  summer: { photo: "season-summer", position: "50% 60%", trips: ["tornio-river-canoeing", "berry-mushroom-foraging", "river-fishing"] },
};

/** Why the two seasons feel like two places: the light. Chart first, then the way into each season. */
export async function LightSection() {
  const t = await getTranslations("home.light");
  const n = await getTranslations("season");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="light" className="section-y bg-bg-2">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12">
          <h2 className="title-lg lg:col-span-7">{t("title")}</h2>
          <p className="max-w-[48ch] text-lg text-muted lg:col-span-5 lg:pt-2">{t("lead")}</p>
        </div>
        <div className="mt-12 md:mt-16">
          <YearOfLight />
        </div>
        <div className="mt-16 grid gap-x-6 gap-y-14 md:mt-20 md:grid-cols-2">
          {SEASONS.map((s) => {
            const side = SIDES[s];
            const p = photo(side.photo);
            return (
              <article key={s}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                  <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width: 768px) 46vw, 92vw" style={{ objectPosition: side.position }} className="object-cover" />
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="title-md">{n(s)}</h3>
                  <p className="text-muted">{t(`${s}.months`)}</p>
                </div>
                <p className="mt-2 max-w-[48ch]">{t(`${s}.text`)}</p>
                <ul className="mt-5">
                  {side.trips.map((slug) => (
                    <li key={slug} className="border-t border-ink/20">
                      <Link href={`/activities/${slug}`} className="block py-3 font-semibold decoration-2 underline-offset-4 hover:underline">
                        {getActivity(slug)!.title[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/${s}`} className="link mt-4 inline-block py-1">{t(`${s}.link`)}</Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
