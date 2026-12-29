import Image from "next/image";
import { ViewTransition } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Activity, Locale } from "@/content/types";
import { photo } from "@/content/photos";
import { iconMap, Paw, Arrow } from "@/components/brand/icons";
import { formatDuration, formatPrice } from "@/lib/format";

/** Editorial row: framed image + text, alternating sides. */
export async function ActivityRow({ a, locale, index }: { a: Activity; locale: Locale; index: number }) {
  const t = await getTranslations("activities");
  const Icon = iconMap[a.icon];
  const img = photo(a.images[0]);
  const flip = index % 2 === 1;
  return (
    <article className="group grid items-center gap-8 md:grid-cols-12 md:gap-10">
      <Link href={`/activities/${a.slug}`} tabIndex={-1} aria-hidden className={`relative block aspect-[4/3] overflow-hidden rounded-[4px] md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}>
        <ViewTransition name={`activity-${a.slug}`} share="morph" default="none">
          <Image src={img.src} alt={img.alt[locale]} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.04]" />
        </ViewTransition>
      </Link>
      <div className={`md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
        <div className="flex items-center gap-4 text-[0.68rem] font-medium tracking-[0.26em] text-gold uppercase">
          <Icon size={26} className="text-snow" />
          <span>{a.seasons.map((s) => t(`seasons.${s}`)).join(" · ")}</span>
          {a.dogFriendly && <Paw size={16} className="text-snow/70" title={t("dogFriendly")} />}
        </div>
        <h2 className="font-display mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)] leading-tight">
          <Link href={`/activities/${a.slug}`} className="transition-colors hover:text-gold-soft">
            {a.title[locale]}
          </Link>
        </h2>
        <p className="mt-4 max-w-lg text-mist">{a.short[locale]}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span>{formatDuration(a.durationMin, locale)}</span>
          <span className="text-mist">{t(`difficulty.${a.difficulty}`)}</span>
          <span className="text-gold-soft">{t("facts.from", { price: formatPrice(a.price.adult, locale) })}</span>
          <Link href={`/activities/${a.slug}`} className="ml-auto inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.22em] uppercase hover:text-gold-soft">
            {t("view")} <Arrow size={14} />
          </Link>
        </p>
      </div>
    </article>
  );
}
