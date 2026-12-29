"use client";
import { useClientValue } from "@/lib/use-client-value";
import { useLocale, useTranslations } from "next-intl";
import { siteConfig } from "@/site.config";
import { sunTimes, auroraChance } from "@/lib/sun";

/** Live local time, daylight and a playful aurora chance for Aavasaksa. Client-only. */
const currentMinute = () => Math.floor(Date.now() / 60_000);
function everyFewSeconds(cb: () => void) {
  const id = setInterval(cb, 5_000);
  return () => clearInterval(id);
}

export function SkyWidget() {
  const t = useTranslations("sky");
  const locale = useLocale();
  const minute = useClientValue<number | null>(currentMinute, null, everyFewSeconds);
  const now = minute === null ? null : new Date(minute * 60_000);

  if (!now) return <div className="h-[132px] w-56" aria-hidden />;
  const { lat, lon } = siteConfig.coords;
  const sun = sunTimes(now, lat, lon);
  const time = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Helsinki" }).format(now);
  const h = Math.floor(sun.daylightMinutes / 60), m = sun.daylightMinutes % 60;
  const daylight = sun.polar === "day" ? t("polarDay") : sun.polar === "night" ? t("polarNight") : `${h} h ${m} min`;
  const chance = auroraChance(now);
  const month = now.getUTCMonth();
  const showAurora = !(month >= 4 && month <= 7);

  return (
    <aside aria-label={t("title")} className="w-56 border-l border-gold/50 pl-5 text-snow/90">
      <p className="text-[0.62rem] tracking-[0.3em] text-mist uppercase">{t("title")}</p>
      <p className="font-display mt-2 text-4xl tabular-nums">{time}</p>
      <dl className="mt-3 space-y-1 text-xs">
        <div className="flex justify-between gap-3">
          <dt className="text-mist">{t("daylight")}</dt>
          <dd>{daylight}</dd>
        </div>
        {showAurora && (
          <div className="flex justify-between gap-3">
            <dt className="text-mist">{t("aurora")}</dt>
            <dd className={chance === "high" ? "text-aurora" : chance === "moderate" ? "text-gold-soft" : ""}>{t(`chance.${chance}`)}</dd>
          </div>
        )}
      </dl>
    </aside>
  );
}
