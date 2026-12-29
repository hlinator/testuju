import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { photo, type PhotoId } from "@/content/photos";
import { getActivity } from "@/content/activities";
import type { Locale } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Snowflake, Sun, Arrow, iconMap } from "@/components/brand/icons";

type SeasonDef = {
  key: "winter" | "summer";
  href: "/winter" | "/summer";
  Icon: typeof Snowflake;
  tone: string;
  main: PhotoId;
  mainPos: string;
  detail: PhotoId;
  detailPos: string;
  trips: string[];
};

const SEASONS: SeasonDef[] = [
  {
    key: "winter",
    href: "/winter",
    Icon: Snowflake,
    tone: "text-aurora",
    main: "river-winter",
    mainPos: "50% 62%",
    detail: "aurora-1",
    detailPos: "50% 30%",
    trips: ["northern-lights-hunt", "kicksled-reindeer", "ice-fishing-tornio"],
  },
  {
    key: "summer",
    href: "/summer",
    Icon: Sun,
    tone: "text-sun",
    main: "canoe-1",
    mainPos: "35% 50%",
    detail: "hike-1",
    detailPos: "68% 50%",
    trips: ["midnight-sun-hike", "tornio-river-canoeing", "berry-mushroom-foraging"],
  },
];

const FACTS = ["light", "temp", "snow"] as const;

/**
 * "Same river, two seasons" diptych: on large screens the two landscape photos meet at a
 * seam (one continuous band), with the season's name + pitch above and facts + signature
 * trips below, aligned across both halves via subgrid. Stacks on small screens.
 */
export async function Seasons() {
  const t = await getTranslations("home.seasons");
  const locale = (await getLocale()) as Locale;

  return (
    <section data-section="seasons" className="seasons-split mx-auto max-w-[1440px] px-5 pb-32 md:px-10 md:pb-48">
      <div className="grid gap-8 xl:grid-cols-12 xl:items-end">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="xl:col-span-7" />
        <Reveal delay={200} className="xl:col-span-4 xl:col-start-9">
          <p className="max-w-md leading-relaxed text-mist">{t("lead")}</p>
        </Reveal>
      </div>

      <div className="relative mt-16 grid gap-y-20 sm:gap-y-24 lg:mt-24 lg:grid-cols-2 lg:grid-rows-[auto_auto_auto] lg:gap-y-0">
        {SEASONS.map((s, i) => {
          const outer = i === 0 ? "left" : "right";
          const main = photo(s.main);
          const detail = photo(s.detail);
          return (
            <article
              key={s.key}
              data-season-card={s.key}
              aria-labelledby={`season-${s.key}`}
              className={`seasons-card group grid lg:row-span-3 lg:grid-rows-subgrid ${i === 0 ? "lg:col-start-1" : "lg:col-start-2"}`}
            >
              {/* 1 — what it is: name, months, pitch (read before the photo) */}
              <Reveal delay={i * 120} className={`pb-8 lg:pb-10 ${i === 0 ? "lg:pr-14" : "lg:pl-14"}`}>
                <p className="flex items-center gap-3 text-[0.68rem] font-medium tracking-[0.3em] text-mist uppercase">
                  <s.Icon size={22} draw className={s.tone} />
                  {t(`${s.key}.months`)}
                </p>
                <h3 id={`season-${s.key}`} className="font-display mt-4 text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.95]">
                  <Link href={s.href} className="transition-colors hover:text-gold-soft">
                    {t(`${s.key}.name`)}
                  </Link>
                </h3>
                <p className="mt-4 max-w-md text-[1.05rem] text-snow/80">{t(`${s.key}.pitch`)}</p>
              </Reveal>

              {/* 2 — the photo band; both halves meet at the seam */}
              <Reveal delay={i * 120} className="relative">
                <Link
                  href={s.href}
                  tabIndex={-1}
                  className={`seasons-wipe seasons-wipe--${i === 0 ? "from-right" : "from-left"} relative block aspect-[3/2] overflow-hidden sm:aspect-[16/10] ${
                    i === 0 ? "rounded-[4px] lg:rounded-r-none" : "rounded-[4px] lg:rounded-l-none"
                  }`}
                >
                  <Image
                    src={main.src}
                    alt={main.alt[locale]}
                    fill
                    sizes="(min-width: 1440px) 680px, (min-width: 1024px) 48vw, 100vw"
                    style={{ objectPosition: s.mainPos }}
                    className="seasons-zoom object-cover"
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" />
                </Link>
                {/* detail shot overlapping the outer bottom corner */}
                <figure
                  className={`seasons-detail absolute -bottom-14 w-[36%] max-w-[230px] sm:-bottom-20 lg:w-[26%] xl:w-[32%] ${
                    outer === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"
                  }`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] shadow-[0_24px_48px_-18px_rgb(0_0_0/0.7)] ring-[6px] ring-bg">
                    <Image
                      src={detail.src}
                      alt={detail.alt[locale]}
                      fill
                      sizes="(min-width: 1024px) 230px, 36vw"
                      style={{ objectPosition: s.detailPos }}
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.05]"
                    />
                  </div>
                </figure>
              </Reveal>

              {/* 3 — facts + signature trips, beside the detail shot */}
              <Reveal
                delay={160 + i * 120}
                className={`pt-24 sm:pt-28 lg:pt-12 ${i === 0 ? "lg:pr-10 lg:pl-[35%] xl:pr-14 xl:pl-[38%]" : "lg:pr-[35%] lg:pl-10 xl:pr-[38%] xl:pl-14"}`}
              >
                <dl className="divide-y divide-snow/10 border-y border-snow/10">
                  {FACTS.map((f) => (
                    <div key={f} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[0.66rem] font-medium tracking-[0.16em] text-mist uppercase xl:tracking-[0.22em]">{t(`${s.key}.facts.${f}.label`)}</dt>
                      <dd className={`font-display shrink-0 text-xl ${s.tone}`}>{t(`${s.key}.facts.${f}.value`)}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-9 text-[0.66rem] font-medium tracking-[0.3em] text-gold uppercase">{t("tripsLabel")}</p>
                <ul className="mt-3">
                  {s.trips.map((slug) => {
                    const a = getActivity(slug);
                    if (!a) return null;
                    const TripIcon = iconMap[a.icon];
                    return (
                      <li key={slug}>
                        <Link
                          href={`/activities/${slug}`}
                          className="group/trip flex items-center gap-4 py-2.5 text-snow/90 transition-colors hover:text-gold-soft"
                        >
                          <TripIcon size={20} className="shrink-0 text-gold/80" />
                          <span className="font-display text-lg leading-snug">{a.title[locale]}</span>
                          <Arrow size={14} className="ml-auto shrink-0 opacity-40 transition-all group-hover/trip:translate-x-1 group-hover/trip:opacity-100" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href={s.href}
                  className="group/cta mt-8 inline-flex items-center gap-3 border-b border-gold/50 pb-1 text-[0.72rem] font-semibold tracking-[0.22em] text-gold-soft uppercase transition-colors hover:border-gold"
                >
                  {t(`${s.key}.link`)} <Arrow size={14} className="transition-transform group-hover/cta:translate-x-1" />
                </Link>
              </Reveal>
            </article>
          );
        })}

        {/* the seam where winter meets summer */}
        <div aria-hidden className="seasons-seam pointer-events-none absolute inset-0 hidden lg:col-[1/3] lg:row-[2/3] lg:block">
          <span className="seasons-seam__line absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold/70" />
          <span className="seasons-seam__badge absolute top-1/2 left-1/2 grid size-[6.5rem] place-items-center rounded-full border border-gold/60 bg-bg text-center">
            <span>
              <span className="font-display block text-2xl leading-none text-gold-soft">66°N</span>
              <span className="mt-1.5 block px-2 text-[0.55rem] leading-tight font-medium tracking-[0.2em] text-mist uppercase">{t("seam")}</span>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
