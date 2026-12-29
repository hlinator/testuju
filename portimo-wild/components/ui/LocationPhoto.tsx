import Image from "next/image";
import type { Locale, Photo } from "@/content/types";

export type LocationVariant = { season: "winter" | "summer" | "all"; photo: Photo; position?: string };

/** A landscape photo of the kind of place it is. Two variants follow html[data-season]; one ("all") always shows. */
export function LocationPhoto({ variants, locale, aspect = "aspect-[4/3]", sizes, className = "" }: {
  variants: LocationVariant[];
  locale: Locale;
  aspect?: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-sm bg-bg-2 ${aspect} ${className}`}>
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
    </div>
  );
}
