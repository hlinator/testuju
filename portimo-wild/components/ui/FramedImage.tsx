import Image from "next/image";
import type { Photo, Locale } from "@/content/types";

/** Framed photo with a gold hairline frame that offsets on hover. */
export function FramedImage({
  photo,
  locale,
  sizes,
  className = "",
  aspect = "aspect-[4/5]",
  priority,
}: {
  photo: Photo;
  locale: Locale;
  sizes: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`group/frame relative ${className}`}>
      <span aria-hidden className="absolute inset-0 translate-x-0 translate-y-0 border border-gold/0 transition-all duration-700 ease-[var(--ease-out)] group-hover/frame:translate-x-[6px] group-hover/frame:translate-y-[6px] group-hover/frame:border-gold/50" />
      <div className={`relative overflow-hidden rounded-[4px] ${aspect}`}>
        <Image
          src={photo.src}
          alt={photo.alt[locale]}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out)] group-hover/frame:scale-[1.03]"
        />
      </div>
    </figure>
  );
}
