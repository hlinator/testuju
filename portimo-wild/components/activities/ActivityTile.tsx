import Image from "next/image";
import { ViewTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Activity, Locale } from "@/content/types";
import { photo } from "@/content/photos";
import { Paw } from "@/components/brand/icons";
import { formatDuration, formatPrice } from "@/lib/format";

/** One activity: photo, name, optional sentence, and the two facts people compare: length and price. */
export function ActivityTile({ a, detail = false, frame = "aspect-[3/2]", sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" }: { a: Activity; detail?: boolean; frame?: string; sizes?: string }) {
  const t = useTranslations("activities");
  const locale = useLocale() as Locale;
  const img = photo(a.images[0]);
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden rounded-sm bg-bg-2 ${frame}`}>
        <ViewTransition name={`activity-${a.slug}`} share="morph" default="none">
          <Image src={img.src} alt={img.alt[locale]} fill sizes={sizes} className="object-cover" />
        </ViewTransition>
      </div>
      <h3 className="mt-4 text-[1.375rem] leading-tight">
        <Link href={`/activities/${a.slug}`} className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">
          {a.title[locale]}
        </Link>
      </h3>
      {detail && <p className="mt-2 max-w-[48ch] text-muted">{a.short[locale]}</p>}
      <p className={`flex items-center gap-4 ${detail ? "mt-3" : "mt-1 text-muted"}`}>
        <span>{formatDuration(a.durationMin, locale)}</span>
        <span>{t("facts.from", { price: formatPrice(a.price.adult, locale) })}</span>
        {a.dogFriendly && <Paw size={20} strokeWidth={1.6} title={t("dogFriendly")} />}
      </p>
    </article>
  );
}
