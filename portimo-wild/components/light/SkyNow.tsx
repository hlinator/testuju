"use client";
import { useLocale, useTranslations } from "next-intl";
import { useClientValue } from "@/lib/use-client-value";
import { clock, lightOf } from "@/lib/light";
import { formatDuration } from "@/lib/format";

const currentMinute = () => Math.floor(Date.now() / 60_000);
function everyFewSeconds(cb: () => void) {
  const id = setInterval(cb, 5_000);
  return () => clearInterval(id);
}

/** What it is like on the hill right now, calculated from the sun's position. Client-only. */
export function SkyNow() {
  const t = useTranslations("light");
  const locale = useLocale();
  const minute = useClientValue<number | null>(currentMinute, null, everyFewSeconds);
  const now = minute === null ? null : new Date(minute * 60_000);
  const day = now && lightOf(now);

  const items = now && day
    ? [
        [t("now"), clock(now, locale)],
        [t("daylightToday"), day.polar === "day" ? t("allDay") : formatDuration(day.minutes, locale)],
        day.dark ? [t("dark"), `${clock(day.dark[0], locale)}–${clock(day.dark[1], locale)}`] : [t("dark"), t("noDark")],
      ]
    : null;

  return (
    <dl className="mt-10 grid min-h-[4.25rem] grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-ink/35 pt-4 sm:flex sm:gap-x-14">
      {items?.map(([k, v]) => (
        <div key={k} className="contents sm:block">
          <dt className="text-muted">{k}</dt>
          <dd className="font-semibold tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
