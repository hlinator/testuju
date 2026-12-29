"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSeason } from "@/lib/use-season";
import { useClientValue } from "@/lib/use-client-value";
import { defaultSeasonFor, SEASONS, type Season } from "@/lib/season";
import { lightOf } from "@/lib/light";
import { formatDuration } from "@/lib/format";
import { Arrow } from "@/components/brand/icons";

type Props = {
  images: Record<Season, { src: string; alt: string }>;
  quotes: Record<Season, string>;
  notes: string[];
  trips: Record<Season, { slug: string; title: string }[]>;
  bookable: Record<Season, number[]>;
};

/** The 15th stands for its month. */
const mid = (m: number) => new Date(Date.UTC(2027, m, 15, 12));
const LIGHT = Array.from({ length: 12 }, (_, m) => lightOf(mid(m)));
const TYPICAL: Record<Season, number> = { winter: 1, summer: 5 };
const thisMonth = () => new Date().getMonth();

export function WhenToCome({ images, quotes, notes, trips, bookable }: Props) {
  const t = useTranslations("home.interlude");
  const locale = useLocale();
  const { season } = useSeason();
  const now = useClientValue<number | null>(thisMonth, null);
  const [pick, setPick] = useState<{ month: number; season: Season } | null>(null);

  // A pick holds until the visitor flips the site's season; then we start from that season again.
  const start = now !== null && bookable[season].includes(now + 1) ? now : TYPICAL[season];
  const month = pick && pick.season === season ? pick.month : start;
  const scene = defaultSeasonFor(mid(month));
  const light = LIGHT[month];
  const running = SEASONS.find((s) => bookable[s].includes(month + 1));

  const lang = locale === "en" ? "en-GB" : locale;
  const names = useMemo(() => {
    const f = (style: "long" | "short" | "narrow") => Array.from({ length: 12 }, (_, m) => new Intl.DateTimeFormat(lang, { month: style, timeZone: "UTC" }).format(mid(m)));
    return { long: f("long"), short: f("short"), narrow: f("narrow") };
  }, [lang]);
  // Finnish month names are lower case and appear here as a heading.
  const title = names.long[month].charAt(0).toUpperCase() + names.long[month].slice(1);
  const darkMinutes = light.dark ? Math.round((light.dark[1].getTime() - light.dark[0].getTime()) / 60_000) : 0;
  const hours = (min: number) => formatDuration(Math.round(min / 60) * 60, locale);

  return (
    <section data-section="interlude" data-fullbleed className="relative isolate flex min-h-[100svh] flex-col justify-between gap-12 overflow-hidden pt-28 pb-10 md:pt-32 md:pb-14">
      {SEASONS.map((s) => (
        <div key={s} aria-hidden={scene !== s} className={`absolute inset-0 -z-20 transition-opacity duration-[1.2s] ease-[var(--ease-in-out)] ${scene === s ? "opacity-100" : "opacity-0"}`}>
          <Image src={images[s].src} alt={images[s].alt} fill sizes="100vw" className="object-cover object-[50%_45%]" />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--bg)_0%,rgba(10,20,28,.35)_22%,rgba(10,20,28,.3)_42%,rgba(10,20,28,.86)_70%,var(--bg)_100%)]" />

      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <p className="font-script max-w-3xl text-[clamp(2.5rem,5.4vw,5rem)] leading-[1.05] text-gold-soft drop-shadow-[0_2px_18px_rgba(0,0,0,.75)]">{quotes[scene]}</p>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <h2 className="text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{t("title")}</h2>
        <div aria-live="polite" className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-none">{title}</p>
            <p className="mt-4 min-h-[3.3em] max-w-md text-snow/85">{notes[month]}</p>
          </div>
          <dl className="flex gap-8 md:col-span-3 md:flex-col md:gap-4">
            <div>
              <dt className="text-sm text-snow/70">{t("daylight")}</dt>
              <dd className="font-display mt-0.5 text-2xl text-sun">{light.polar === "day" ? t("always") : hours(light.minutes)}</dd>
            </div>
            <div>
              <dt className="text-sm text-snow/70">{t("dark")}</dt>
              <dd className="font-display mt-0.5 text-2xl text-aurora">{darkMinutes ? hours(darkMinutes) : t("noDark")}</dd>
            </div>
          </dl>
          <div className="md:col-span-4">
            <p className="text-sm text-snow/70">{running ? t("running", { n: trips[running].length }) : t("resting")}</p>
            {running && (
              <ul className="mt-2 hidden md:block">
                {trips[running].slice(0, 3).map((a) => (
                  <li key={a.slug}><Link href={`/activities/${a.slug}`} className="inline-block py-1 transition-colors hover:text-gold-soft">{a.title}</Link></li>
                ))}
              </ul>
            )}
            <Link href={running ? `/activities?season=${running}` : "/contact"} className="group/cta mt-3 inline-flex items-center gap-3 border-b border-gold/60 pb-1 text-[0.72rem] font-semibold tracking-[0.2em] text-gold-soft uppercase transition-colors hover:border-gold">
              {running ? t(`see.${running}`) : t("ask")} <Arrow size={14} className="transition-transform group-hover/cta:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Twelve months; the height of each bar is its daylight. */}
        <fieldset className="mt-8 border-t border-snow/20 pt-4">
          <legend className="sr-only">{t("pick")}</legend>
          <div className="grid grid-cols-12 gap-1 md:gap-2">
            {LIGHT.map((l, m) => (
              <label key={m} className="group/m relative cursor-pointer text-center">
                <input type="radio" name="month" className="peer absolute inset-0 size-full cursor-pointer opacity-0" checked={m === month} onChange={() => setPick({ month: m, season })} aria-label={names.long[m]} />
                <span aria-hidden className="flex h-14 items-end rounded-[2px] outline-offset-4 peer-focus-visible:outline-2 peer-focus-visible:outline-gold md:h-20">
                  <span className={`block w-full rounded-[2px] transition-colors duration-300 ${m === month ? "bg-gold" : "bg-snow/25 group-hover/m:bg-snow/45"}`} style={{ height: `${Math.max(6, (l.minutes / 1440) * 100)}%` }} />
                </span>
                <span aria-hidden className={`mt-2 block text-xs transition-colors ${m === month ? "font-semibold text-gold-soft" : "text-snow/70"}`}>
                  <span className="md:hidden">{names.narrow[m]}</span>
                  <span className="hidden md:inline">{names.short[m]}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-snow/60">{t("bars")}</p>
        </fieldset>
      </div>
    </section>
  );
}
