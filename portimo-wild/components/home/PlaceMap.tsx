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
    <section data-section="place" className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 pb-36 md:grid-cols-12 md:gap-16 md:px-10 md:pb-56">
      <div className="md:col-span-5">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")}>
          <p className="mt-8 max-w-md text-mist">{t("text")}</p>
        </SectionHeading>
        <Reveal as="ul" delay={200} className="mt-10 space-y-3 border-l border-gold/40 pl-6 text-sm text-snow/85">
          <li>{t("facts.arc")}</li>
          <li>{t("facts.circle")}</li>
          <li>{t("facts.border")}</li>
        </Reveal>
      </div>
      <Reveal className="md:col-span-6 md:col-start-7">
        <LocationPhoto
          locale={locale}
          variants={[
            { season: "winter", photo: photo("forest-aerial") },
            { season: "summer", photo: photo("river-aerial"), position: "object-[50%_70%]" },
          ]}
          label={t("hill")}
          coords={coordsLabel}
          sizes="(min-width: 768px) 50vw, 100vw"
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
