import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/i18n/routing";
import { defaultSeasonFor, type Season } from "@/lib/season";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AuroraLayer } from "./AuroraLayer";
import { SkyWidget } from "@/components/widgets/SkyWidget";

const BUILD_SEASON: Season = defaultSeasonFor(new Date());

export async function Hero() {
  const t = await getTranslations("hero");
  const locale = (await getLocale()) as Locale;

  return (
    <section data-section="hero" data-fullbleed className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {(["winter", "summer"] as const).map((s) => {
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
              className="hero-photo object-cover"
            />
          </div>
        );
      })}
      <div className="absolute inset-0 -z-10">
        <AuroraLayer />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,20,28,.6)_0%,rgba(10,20,28,0)_20%),linear-gradient(90deg,rgba(10,20,28,.78)_0%,rgba(10,20,28,.35)_45%,rgba(10,20,28,0)_70%),linear-gradient(0deg,var(--bg)_0%,rgba(10,20,28,0)_38%)]"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 md:px-10 md:pb-28">
        <Eyebrow className="reveal-up" lines>
          {t("eyebrow")}
        </Eyebrow>
        {(["winter", "summer"] as const).map((s) => (
          <div key={s} data-variant={s}>
            <h1 className="font-display mt-6 max-w-[14ch] text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.01em]">
              <span className="reveal-up block" style={{ animationDelay: "120ms" }}>
                {t(`${s}.title`)}
              </span>
              <span
                className="reveal-up font-script text-gold-soft -mt-2 block pl-[0.4em] text-[1.15em] leading-[1.1] font-normal"
                style={{ animationDelay: "320ms" }}
              >
                {t(`${s}.script`)}
              </span>
            </h1>
            <p className="reveal-up mt-6 max-w-md text-base text-snow/85 md:text-lg" style={{ animationDelay: "300ms" }}>
              {t(`${s}.lead`)}
            </p>
          </div>
        ))}
        <div className="reveal-up mt-10 flex flex-wrap items-center gap-6" style={{ animationDelay: "420ms" }}>
          <Button href="/activities">{t("discover")}</Button>
          <Button href="/book" variant="ghost">
            {t("book")}
          </Button>
        </div>
      </div>

      <div className="absolute right-5 bottom-24 hidden md:right-10 lg:block">
        <SkyWidget />
      </div>
      <div aria-hidden className="scroll-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="block h-12 w-px overflow-hidden bg-snow/15">
          <span className="block h-1/2 w-full bg-gold" />
        </span>
      </div>
    </section>
  );
}
