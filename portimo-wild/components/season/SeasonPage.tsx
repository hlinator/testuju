import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { activities } from "@/content/activities";
import { faq } from "@/content/faq";
import { photo } from "@/content/photos";
import type { Locale, SeasonKey } from "@/content/types";
import { ActivityTile } from "@/components/activities/ActivityTile";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { RememberSeason } from "./RememberSeason";

const SEASON_FAQ: Record<SeasonKey, string[]> = {
  winter: ["clothing-winter", "aurora-when", "cold", "kids-cold"],
  summer: ["clothing-summer", "mosquitoes", "midnight-sun", "dogs-which"],
};

/** Two double-width tiles turn seven trips into three full rows. */
const WIDE = ["northern-lights-hunt", "sauna-ice-hole", "midnight-sun-hike", "lakeside-sauna-evening"];

/** Shared layout for /winter and /summer. data-season-scope gives the page its season's light (globals.css). */
export async function SeasonPage({ season, locale }: { season: SeasonKey; locale: Locale }) {
  const t = await getTranslations(`season.page.${season}`);
  const ts = await getTranslations("season");
  const facts = t.raw("facts") as { k: string; v: string }[];
  const bring = t.raw("bring") as string[];
  const list = activities.filter((a) => a.seasons.includes(season));
  const hero = photo(`season-${season}`);
  const qs = SEASON_FAQ[season].map((id) => faq.find((f) => f.id === id)).filter((f) => !!f).map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }));

  return (
    <main data-season-scope={season}>
      <RememberSeason season={season} />
      <section data-fullbleed className="on-photo relative isolate flex min-h-[80svh] items-end overflow-hidden bg-[#12243a]">
        <Image src={hero.src} alt={hero.alt[locale]} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,38,.6)_0%,rgba(10,22,38,.1)_30%),linear-gradient(0deg,rgba(10,22,38,.82)_0%,rgba(10,22,38,.35)_45%,rgba(10,22,38,0)_75%)]" />
        <div className="wrap pt-32 pb-12 md:pb-16">
          <h1 className="title-xl">{t("title")}</h1>
          <p className="mt-5 text-lg md:text-xl">{t("months")}</p>
        </div>
      </section>

      <section className="wrap section-y grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <p className="max-w-[40ch] text-2xl leading-snug lg:col-span-7 lg:text-[1.75rem]">{t("lead")}</p>
        <dl className="border-b border-ink/20 lg:col-span-5">
          {facts.map((f) => (
            <div key={f.v} className="flex items-baseline justify-between gap-6 border-t border-ink/20 py-3">
              <dt className="text-muted">{f.v}</dt>
              <dd className="text-right text-xl font-semibold tabular-nums">{f.k}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <h2 className="title-md">{t("activities")}</h2>
        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-10 lg:grid-flow-dense lg:grid-cols-3">
          {list.map((a) => (
            <li key={a.slug} data-activity-row className={WIDE.includes(a.slug) ? "lg:col-span-2" : undefined}>
              <ActivityTile a={a} detail frame="aspect-[3/2] lg:aspect-auto lg:h-[16.5rem]" sizes={WIDE.includes(a.slug) ? "(min-width: 1360px) 840px, (min-width: 1024px) 62vw, (min-width: 640px) 46vw, 92vw" : undefined} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bg-2">
        <div className="wrap section-y grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="title-md">{ts("bringTitle")}</h2>
            <ul className="mt-6 border-b border-ink/20">
              {bring.map((b) => <li key={b} className="border-t border-ink/20 py-3">{b}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h2 className="title-md">{ts("faqTitle")}</h2>
            <div className="mt-6"><Accordion items={qs} /></div>
            <div className="mt-10"><Button href="/book" variant="primary">{t("book")}</Button></div>
          </div>
        </div>
      </section>
    </main>
  );
}
