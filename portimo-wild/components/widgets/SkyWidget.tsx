"use client";
import { useClientValue } from "@/lib/use-client-value";
import { useLocale, useTranslations } from "next-intl";
import { clock, lightOf } from "@/lib/light";
import { formatDuration } from "@/lib/format";

/** Live local time, daylight and tonight's dark hours at Aavasaksa, from the sun's position. Client-only. */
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

  if (!now) return <div className="h-[132px] w-64" aria-hidden />;
  const light = lightOf(now);
  const time = clock(now, locale);
  const daylight = light.polar === "day" ? t("polarDay") : formatDuration(light.minutes, locale);

  return (
    <aside aria-label={t("title")} className="w-64 border-l border-gold/50 pl-5 text-snow/90">
      <p className="text-[0.62rem] tracking-[0.3em] text-mist uppercase">{t("title")}</p>
      <p className="font-display mt-2 text-4xl tabular-nums">{time}</p>
      <dl className="mt-3 space-y-1 text-xs">
        <div className="flex justify-between gap-3">
          <dt className="text-mist">{t("daylight")}</dt>
          <dd>{daylight}</dd>
        </div>
        {light.dark && (
          <div className="flex justify-between gap-3">
            <dt className="text-mist">{t("dark")}</dt>
            <dd className="text-aurora tabular-nums">{clock(light.dark[0], locale)}–{clock(light.dark[1], locale)}</dd>
          </div>
        )}
      </dl>
    </aside>
  );
}
