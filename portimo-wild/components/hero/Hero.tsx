import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/i18n/routing";
import { defaultSeasonFor, SEASONS, type Season } from "@/lib/season";
import { Button } from "@/components/ui/Button";
import { SkyNow } from "@/components/light/SkyNow";
import { AuroraLayer } from "./AuroraLayer";

const BUILD_SEASON: Season = defaultSeasonFor(new Date());

export async function Hero() {
  const t = await getTranslations("hero");
  const locale = (await getLocale()) as Locale;

  return (
    <section data-section="hero" data-fullbleed className="on-photo relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#12243a]">
      {SEASONS.map((s) => {
        const p = photo(s === "winter" ? "hero-winter" : "hero-summer");
        return (
          <div key={s} data-variant={s} className="absolute inset-0 -z-20">
            <Image
              src={p.src}
              alt={p.alt[locale]}
              fill
              sizes="100vw"
              priority={s === BUILD_SEASON}
              loading={s === BUILD_SEASON ? undefined : "lazy"}
              className="object-cover"
            />
          </div>
        );
      })}
      <div data-variant="winter" className="absolute inset-0 -z-10">
        <AuroraLayer />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,38,.55)_0%,rgba(10,22,38,0)_22%),linear-gradient(0deg,rgba(10,22,38,.88)_0%,rgba(10,22,38,.45)_45%,rgba(10,22,38,0)_80%)]" />

      <div className="wrap pt-28 pb-8 md:pb-10">
        {SEASONS.map((s) => (
          <div key={s} data-variant={s}>
            <h1 className="title-xl max-w-[20ch]">
              {t(`${s}.title`)} <span className="block">{t(`${s}.second`)}</span>
            </h1>
            <p className="mt-6 max-w-[44ch] text-lg md:text-xl md:leading-normal">{t(`${s}.lead`)}</p>
          </div>
        ))}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/activities" variant="primary">{t("discover")}</Button>
          <Button href="/book">{t("book")}</Button>
        </div>
        <SkyNow />
      </div>
    </section>
  );
}
