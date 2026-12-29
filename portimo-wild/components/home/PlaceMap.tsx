import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { coordsLabel, mapsUrl } from "@/lib/maps";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { LocationPhoto, mapLinkClass } from "@/components/ui/LocationPhoto";

export async function PlaceMap() {
  const t = await getTranslations("home.place");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="place" className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-16 lg:grid-cols-12 lg:gap-16 md:px-10 md:py-28">
      <div className="lg:col-span-5">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")}>
          <p className="mt-8 max-w-md md:max-lg:max-w-xl text-mist">{t("text")}</p>
        </SectionHeading>
        <Reveal as="dl" delay={200} className="mt-10 grid max-w-lg grid-cols-2 gap-5 min-[23rem]:grid-cols-3 border-t border-gold/40 pt-6">
          {(["hill", "circle", "arc"] as const).map((k) => (
            <div key={k}>
              <dt className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none whitespace-nowrap text-gold-soft">{t(`facts.${k}.value`)}</dt>
              <dd className="mt-2 text-sm leading-snug break-words hyphens-auto text-mist">{t(`facts.${k}.label`)}</dd>
            </div>
          ))}
        </Reveal>
      </div>
      <Reveal className="lg:col-span-6 lg:col-start-7">
        <LocationPhoto
          locale={locale}
          variants={[
            { season: "winter", photo: photo("forest-aerial") },
            { season: "summer", photo: photo("hike-2"), position: "object-[45%_50%]" },
          ]}
          label={t("hill")}
          coords={coordsLabel}
          sizes="(min-width: 1024px) 50vw, 100vw"
          action={
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={mapLinkClass}>
              {t("openMap")} <span aria-hidden>↗</span>
            </a>
          }
        />
      </Reveal>
    </section>
  );
}
