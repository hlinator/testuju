import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { activities } from "@/content/activities";
import { faq } from "@/content/faq";
import { photo } from "@/content/photos";
import type { Locale, SeasonKey } from "@/content/types";
import { ActivityRow } from "@/components/activities/ActivityRow";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Particles } from "@/components/motion/Particles";
import { Parallax } from "@/components/motion/Parallax";
import { Snowflake, Sun } from "@/components/brand/icons";

const SEASON_FAQ: Record<SeasonKey, string[]> = {
  winter: ["clothing-winter", "aurora-when", "cold", "kids-cold"],
  summer: ["clothing-summer", "mosquitoes", "midnight-sun", "dogs-which"],
};

/** Shared layout for /winter and /summer: forces its season's palette locally. */
export async function SeasonPage({ season, locale }: { season: SeasonKey; locale: Locale }) {
  const t = await getTranslations(`season.page.${season}`);
  const ts = await getTranslations("season");
  const raw = (await getTranslations()).raw(`season.page.${season}`) as { facts: { k: string; v: string }[]; bring: string[] };
  const list = activities.filter((a) => a.seasons.includes(season));
  const rows = await Promise.all(list.map((a, i) => ActivityRow({ a, locale, index: i })));
  const hero = photo(`season-${season}`);
  const Icon = season === "winter" ? Snowflake : Sun;
  const qs = SEASON_FAQ[season].map((id) => faq.find((f) => f.id === id)).filter((f) => !!f).map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }));

  return (
    <main data-season-scope={season}>
      <section data-fullbleed className="relative isolate flex min-h-[88svh] items-end overflow-hidden">
        <Parallax className="absolute -inset-y-[10%] inset-x-0 -z-20">
          <Image src={hero.src} alt={hero.alt[locale]} fill priority sizes="100vw" className="object-cover" />
        </Parallax>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,20,28,.55)_0%,rgba(10,20,28,.1)_35%,var(--bg)_100%)]" />
        <Particles density={season === "winter" ? 60 : 30} className="-z-10" />
        <Reveal className="mx-auto w-full max-w-[1440px] px-5 pb-20 md:px-10">
          <p className="flex items-center gap-4 text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">
            <Icon size={26} draw className="text-snow" />
            {t("eyebrow")}
          </p>
          <h1 className="font-display mt-6 text-[clamp(3.4rem,10vw,9rem)] leading-[0.95]">
            <SplitText text={t("title")} />
            <span className="font-script text-gold-soft block pl-[0.4em] text-[0.45em] leading-[1.2]">{t("script")}</span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 py-32 md:grid-cols-12 md:px-10 md:py-44">
        <Reveal as="p" className="font-display text-[clamp(1.5rem,2.6vw,2.3rem)] leading-snug md:col-span-7">{t("lead")}</Reveal>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:col-span-4 md:col-start-9">
          {raw.facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 100}>
              <dt className="font-display text-3xl text-gold-soft">{f.k}</dt>
              <dd className="mt-2 text-sm break-words hyphens-auto text-mist">{f.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-36 md:px-10">
        <h2 className="text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{ts("activities")}</h2>
        <ul className="mt-16 space-y-24 md:space-y-36">
          {rows.map((node, i) => (
            <li key={list[i].slug} data-activity-row>{node}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 pb-40 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <h2 className="font-display text-3xl">{ts("bringTitle")}</h2>
          <ul className="mt-8 space-y-3">
            {raw.bring.map((b) => (
              <li key={b} className="flex gap-3 text-snow/90">
                <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-gold" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <h2 className="font-display text-3xl">{ts("faqTitle")}</h2>
          <div className="mt-8">
            <Accordion items={qs} />
          </div>
        </div>
      </section>
    </main>
  );
}
