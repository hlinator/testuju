import Image from "next/image";
import { ViewTransition } from "react";
import { Link } from "@/i18n/navigation";
import type { Activity, Locale } from "@/content/types";
import { photo } from "@/content/photos";
import { iconMap, Paw } from "@/components/brand/icons";
import { formatDuration, formatPrice } from "@/lib/format";

export function ActivityCard({ a, locale, fromLabel }: { a: Activity; locale: Locale; fromLabel: string }) {
  const Icon = iconMap[a.icon];
  const img = photo(a.images[0]);
  return (
    <Link href={`/activities/${a.slug}`} className="group block">
      <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-[4px]">
        <ViewTransition name={`activity-${a.slug}`} share="morph" default="none">
          <Image
            src={img.src}
            alt={img.alt[locale]}
            fill
            sizes="(min-width: 1024px) 26vw, 75vw"
            className="scale-[1.08] object-cover transition-transform duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-100"
          />
        </ViewTransition>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,20,28,.85),rgba(10,20,28,0)_55%)]" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <Icon size={30} className="text-snow transition-colors group-hover:text-gold-soft" />
          {a.dogFriendly && <Paw size={18} className="text-snow/70" title="Dog-friendly" />}
        </div>
      </div>
      <h3 className="font-display mt-5 text-2xl leading-tight transition-colors group-hover:text-gold-soft">{a.title[locale]}</h3>
      <p className="mt-2 text-[0.95rem] leading-snug text-mist">{a.short[locale]}</p>
      <p className="mt-3 text-sm text-snow/85">
        {formatDuration(a.durationMin, locale)}, {fromLabel} {formatPrice(a.price.adult, locale)}
      </p>
    </Link>
  );
}
