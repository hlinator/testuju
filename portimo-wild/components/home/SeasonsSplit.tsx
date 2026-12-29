"use client";
import Image from "next/image";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { useSeason } from "@/lib/use-season";
import type { Season } from "@/lib/season";
import { Snowflake, Sun, Arrow, iconMap, type IconName } from "@/components/brand/icons";

export type SeasonPanel = {
  key: Season;
  name: string;
  months: string;
  pitch: string;
  link: string;
  image: { src: string; alt: string; position: string };
  facts: { label: string; value: string }[];
  trips: { slug: string; title: string; icon: IconName }[];
};

const TONE = { winter: "text-aurora", summer: "text-sun" } as const;

/**
 * One river, two halves. The chosen season takes most of the frame and shows its facts and trips;
 * the other waits as a narrow slice. Opens on hover (mouse) or press (touch, keyboard).
 */
export function SeasonsSplit({ panels, seam }: { panels: SeasonPanel[]; seam: string }) {
  const { season } = useSeason();
  const [picked, setPicked] = useState<Season | null>(null);
  const open = picked ?? season;

  return (
    <div className="seasons-split relative mt-10 flex h-[clamp(39rem,86svh,46rem)] flex-col md:h-[clamp(27rem,60svh,38rem)] md:flex-row">
      {panels.map((p, i) => {
        const on = open === p.key;
        const Icon = p.key === "winter" ? Snowflake : Sun;
        return (
          <article
            key={p.key}
            data-season-card={p.key}
            data-open={on || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(p.key)}
            className={`seasons-panel relative min-h-0 min-w-0 basis-0 ${on ? "grow-[5] md:grow-[2.6]" : "grow"}`}
          >
            <div className={`absolute inset-0 overflow-hidden bg-bg-2 ${i === 0 ? "rounded-t-[4px] md:rounded-l-[4px] md:rounded-tr-none" : "rounded-b-[4px] md:rounded-r-[4px] md:rounded-bl-none"}`}>
              {/* The photo keeps one size while the frame opens over it, so nothing rescales mid-motion. */}
              <div className="absolute top-1/2 left-1/2 h-[max(100%,33rem)] max-md:top-[35%] max-md:h-[max(130%,33rem)] w-[max(100%,64rem)] -translate-1/2 max-md:w-[max(100%,40rem)]">
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 768px) 75vw, 40rem" style={{ objectPosition: p.image.position }} className={`object-cover transition-[scale,filter] duration-[1.4s] ease-[var(--ease-out)] ${on ? "scale-100" : "scale-105 brightness-[.72] saturate-[.8]"}`} />
              </div>
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,20,28,.96)_0%,rgba(10,20,28,.8)_45%,rgba(10,20,28,.5)_72%,rgba(10,20,28,.05)_100%)]" />
              <div aria-hidden className={`absolute inset-0 bg-[linear-gradient(75deg,rgba(10,20,28,.75),rgba(10,20,28,0)_62%)] transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} />

              <div className={`absolute inset-x-0 bottom-0 p-5 ${on ? "md:p-8" : ""} lg:p-10 ${i === 1 ? `lg:pl-20 ${on ? "md:pl-16" : ""}` : ""}`}>
                <p className={`flex items-center gap-3 text-[0.68rem] font-medium whitespace-nowrap uppercase ${on ? "tracking-[0.24em] text-snow" : "tracking-[0.24em] text-snow/85 md:max-lg:flex-col md:max-lg:items-start md:max-lg:gap-1.5 md:max-lg:tracking-[0.1em]"}`}>
                  <Icon size={20} className={`shrink-0 ${TONE[p.key]}`} />
                  {p.months}
                </p>
                <h3 className="font-display mt-2 text-[clamp(2.2rem,4.6vw,4.2rem)] leading-none">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`season-${p.key}`}
                    onClick={() => setPicked(p.key)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPicked(p.key)}
                    className={`cursor-pointer text-left ${on ? "" : "after:absolute after:inset-0 after:content-['']"}`}
                  >
                    {p.name}
                  </button>
                </h3>

                <div className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div id={`season-${p.key}`} inert={!on} className={`min-h-0 overflow-hidden transition-opacity ${on ? "opacity-100 delay-300 duration-700" : "opacity-0 duration-200"}`}>
                    <div className="md:w-[min(38rem,58vw)] lg:w-[min(46rem,60vw)]">
                      <p className="mt-3 max-w-md text-snow/85">{p.pitch}</p>
                      <dl className="mt-5 border-t border-snow/20 pt-1 md:mt-6 md:grid md:grid-cols-3 md:gap-6 md:pt-4">
                        {p.facts.map((f) => (
                          <div key={f.label} className="flex items-baseline justify-between gap-4 py-1.5 md:block md:py-0">
                            <dt className="text-sm text-snow/70 md:text-[0.8rem]">{f.label}</dt>
                            <dd className={`font-display shrink-0 text-lg md:mt-1 md:text-[1.35rem] ${TONE[p.key]}`}>{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <ul className="mt-6 hidden flex-wrap gap-x-7 gap-y-2 lg:flex">
                        {p.trips.map((a) => {
                          const TripIcon = iconMap[a.icon];
                          return (
                            <li key={a.slug}>
                              <Link href={`/activities/${a.slug}`} className="flex items-center gap-2.5 py-1 text-snow/90 transition-colors hover:text-gold-soft">
                                <TripIcon size={18} className="shrink-0 text-gold" />
                                {a.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <Link href={`/${p.key}`} className="group/cta mt-5 inline-flex items-center gap-3 border-b border-gold/60 pb-1 text-[0.72rem] font-semibold tracking-[0.2em] text-gold-soft uppercase transition-colors hover:border-gold md:mt-6">
                        {p.link} <Arrow size={14} className="transition-transform group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {i === 0 && (
              <span aria-hidden className="pointer-events-none absolute right-14 bottom-0 z-10 grid size-[5.25rem] translate-y-1/2 place-items-center rounded-full border border-gold/60 bg-bg text-center md:top-[26%] md:right-0 md:bottom-auto md:size-[6.25rem] md:translate-x-1/2 md:-translate-y-1/2">
                <span>
                  <span className="font-display block text-xl leading-none text-gold-soft md:text-2xl">66°N</span>
                  <span className="mt-1 block px-1 text-[0.6rem] leading-tight text-mist">{seam}</span>
                </span>
              </span>
            )}
          </article>
        );
      })}
    </div>
  );
}
