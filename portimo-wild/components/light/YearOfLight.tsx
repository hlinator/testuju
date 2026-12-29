"use client";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useClientValue } from "@/lib/use-client-value";
import { clock, dateToDay, DAYS, dayToDate, hoursAbove, lightOf } from "@/lib/light";
import { BLUE_LIGHT, HORIZON } from "@/lib/sun";
import { formatDuration } from "@/lib/format";

/** Hours above an altitude, drawn as a band centred on midday (y = 12 of 24). */
function band(hours: number[]) {
  const x = (i: number) => ((i / (DAYS - 1)) * 1000).toFixed(1);
  const top = hours.map((h, i) => `${x(i)},${(12 - h / 2).toFixed(2)}`);
  const bottom = hours.map((h, i) => `${x(i)},${(12 + h / 2).toFixed(2)}`).reverse();
  return `M${top.join("L")}L${bottom.join("L")}Z`;
}
const SUN = band(hoursAbove(HORIZON));
const BLUE = band(hoursAbove(BLUE_LIGHT));
const MONTHS = Array.from({ length: 12 }, (_, m) => dateToDay(new Date(Date.UTC(2027, m, 1))));

const COLORS = { sun: "#f7e6ae", blue: "#5c8fbd", dark: "#0a1626" };
const today = () => dateToDay(new Date());

/** The year on Aavasaksa as light: drag (or use arrow keys) to any day and read what it is like. */
export function YearOfLight() {
  const t = useTranslations("light");
  const locale = useLocale();
  const now = useClientValue<number | null>(today, null);
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? now ?? 354;
  const date = dayToDate(day);
  const l = useMemo(() => lightOf(dayToDate(day)), [day]);

  const lang = locale === "en" ? "en-GB" : locale;
  const label = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", timeZone: "UTC" }).format(date);
  const month = (d: number, style: "short" | "long" | "narrow") => new Intl.DateTimeFormat(lang, { month: style, timeZone: "UTC" }).format(dayToDate(d));
  const daylight = l.polar === "day" ? t("allDay") : formatDuration(l.minutes, locale);
  const dark = l.dark ? `${clock(l.dark[0], locale)}–${clock(l.dark[1], locale)}` : t("noDark");
  const pos = `${(day / (DAYS - 1)) * 100}%`;

  const facts: [string, string][] = [
    [t("daylight"), daylight],
    [t("sunUp"), l.sun ? `${clock(l.sun[0], locale)}–${clock(l.sun[1], locale)}` : t("neverSets")],
    [t("dark"), dark],
  ];

  return (
    <div>
      <div aria-live="polite" className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <p className="title-md font-semibold lg:col-span-4">{label}</p>
        <dl className="grid gap-x-10 gap-y-1 sm:grid-cols-3 sm:gap-y-4 lg:col-span-8">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 sm:block">
              <dt className="text-muted">{k}</dt>
              <dd className="font-semibold tabular-nums sm:text-xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="mt-8">
        <div className="relative h-[clamp(15rem,34vw,26rem)] overflow-hidden rounded-sm" style={{ background: COLORS.dark }}>
          <svg aria-hidden viewBox="0 0 1000 24" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <path d={BLUE} fill={COLORS.blue} />
            <path d={SUN} fill={COLORS.sun} />
          </svg>
          {/* The day marker: dark core with a light edge, so it reads on all three bands. */}
          <span aria-hidden className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-[#c8402a] shadow-[0_0_0_2px_#fff]" style={{ left: pos }} />
          <input
            type="range"
            min={0}
            max={DAYS - 1}
            value={day}
            onChange={(e) => setPicked(Number(e.target.value))}
            aria-label={t("slider")}
            aria-valuetext={`${label}. ${t("daylight")}: ${daylight}. ${t("dark")}: ${dark}.`}
            className="light-range absolute inset-0 size-full cursor-ew-resize touch-pan-y"
          />
        </div>
        <div aria-hidden className="relative mt-2 h-6 text-sm text-muted">
          {MONTHS.map((d, i) => (
            <span key={d} className="absolute w-[8.33%] text-center sm:text-left" style={{ left: `${(i / 12) * 100}%` }}>
              <span className="sm:hidden">{month(d, "narrow")}</span>
              <span className="hidden sm:inline">{month(d, "short")}</span>
            </span>
          ))}
        </div>
        <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {(["sun", "blue", "dark"] as const).map((k) => (
            <span key={k} className="flex items-center gap-2">
              <span aria-hidden className="size-4 rounded-[2px] border border-ink/30" style={{ background: COLORS[k] }} />
              {t(`legend.${k}`)}
            </span>
          ))}
          <span className="text-muted sm:ml-auto">{t("hint")}</span>
        </figcaption>
      </figure>

      {/* The wrapper clips: a table keeps its own width even under sr-only. */}
      <div className="sr-only">
      <table>
        <caption>{t("table")}</caption>
        <tbody>
          {MONTHS.map((d) => (
            <tr key={d}>
              <th scope="row">{month(d, "long")}</th>
              <td>{formatDuration(lightOf(dayToDate(d + 20)).minutes, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
