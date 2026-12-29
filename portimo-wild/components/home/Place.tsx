import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { coordsLabel, mapsUrl } from "@/lib/maps";
import { LocationPhoto } from "@/components/ui/LocationPhoto";

export async function Place() {
  const t = await getTranslations("home.place");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="place" className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
      <LocationPhoto
        locale={locale}
        variants={[
          { season: "winter", photo: photo("interlude-winter"), position: "object-[50%_60%]" },
          { season: "summer", photo: photo("river-aerial"), position: "object-[50%_60%]" },
        ]}
        aspect="aspect-[4/3] md:aspect-[21/9]"
        sizes="(min-width: 1360px) 1264px, 92vw"
      />
      <div className="mt-8 grid gap-x-10 gap-y-5 lg:grid-cols-12">
        <h2 className="title-md lg:col-span-5">{t("title")}</h2>
        <div className="lg:col-span-7">
          <p className="max-w-[62ch] text-lg">{t("text")}</p>
          <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
            <span className="text-muted tabular-nums">{coordsLabel}</span>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link">{t("openMap")}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
