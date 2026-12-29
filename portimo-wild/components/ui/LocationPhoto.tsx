import Image from "next/image";
import type { ReactNode } from "react";
import type { Locale, Photo } from "@/content/types";

export type LocationVariant = { season: "winter" | "summer" | "all"; photo: Photo; position?: string };

/**
 * A landscape photo standing in for a map: survey-point marker, place name and coordinates
 * over a dark foot gradient, plus an action slot (e.g. a Google Maps link). With two variants
 * the photo follows html[data-season]; with one ("all") it always shows.
 */
export function LocationPhoto({
  variants, locale, label, coords, action, aspect = "aspect-[4/5] sm:aspect-[4/3]", sizes, className = "",
}: {
  variants: LocationVariant[];
  locale: Locale;
  label: string;
  coords: string;
  action?: ReactNode;
  aspect?: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[4px] border border-gold/30" />
      <figure className={`relative overflow-hidden rounded-[4px] bg-bg-2 ${aspect}`}>
        {variants.map(({ season, photo, position = "object-center" }) => (
          <Image
            key={season}
            data-variant={season === "all" ? undefined : season}
            src={photo.src}
            alt={photo.alt[locale]}
            fill
            sizes={sizes}
            className={`object-cover ${position}`}
          />
        ))}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,28,.35)_0%,rgba(10,20,28,0)_30%,rgba(10,20,28,0)_50%,rgba(10,20,28,.88)_100%)]" />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 p-5 md:p-7">
          <div className="flex items-end gap-3">
            <span aria-hidden className="mb-1 flex flex-col items-center">
              <svg viewBox="0 0 12 11" className="size-3 text-gold"><path d="M6 10 L1 1 H11 Z" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
              <span className="h-8 w-px bg-gold/60" />
            </span>
            <span>
              <span className="block font-display text-lg leading-tight md:text-xl">{label}</span>
              <span className="mt-1 block text-[0.7rem] tracking-[0.22em] text-snow/75 tabular-nums">{coords}</span>
            </span>
          </div>
          {action}
        </figcaption>
      </figure>
    </div>
  );
}

export const mapLinkClass =
  "border-b border-gold/50 pb-1 text-[0.7rem] tracking-[0.2em] text-gold-soft uppercase transition-colors hover:border-gold-soft hover:text-snow";
