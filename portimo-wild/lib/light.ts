import { dateLocale } from "@/lib/format";
import { siteConfig } from "@/site.config";
import { AURORA_DARK, sunTimes } from "./sun";

const { lat, lon } = siteConfig.coords;
const DAY = 86_400_000;

export const DAYS = 365;
/** Day 0 = 1 January of a common year; noon UTC keeps the calendar day unambiguous. */
export const dayToDate = (day: number, year = 2027) => new Date(Date.UTC(year, 0, 1, 12) + day * DAY);
export const dateToDay = (d: Date) =>
  Math.min(DAYS - 1, Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY));

/** Hours the sun spends above `altitude` on each day of the year. */
export const hoursAbove = (altitude: number) => Array.from({ length: DAYS }, (_, i) => sunTimes(dayToDate(i), lat, lon, altitude).daylightMinutes / 60);

export function clock(d: Date, locale: string) {
  return new Intl.DateTimeFormat(dateLocale(locale), { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Helsinki" }).format(d);
}

export type LightOfDay = {
  minutes: number;
  /** Local sunrise and sunset, or null when the sun stays up or down all day. */
  sun: [Date, Date] | null;
  polar: "day" | "night" | null;
  /** From dark this evening until light tomorrow morning; null when it never gets dark enough. */
  dark: [Date, Date] | null;
};

export function lightOf(date: Date): LightOfDay {
  const s = sunTimes(date, lat, lon);
  const evening = sunTimes(date, lat, lon, AURORA_DARK).sunset;
  const morning = sunTimes(new Date(date.getTime() + DAY), lat, lon, AURORA_DARK).sunrise;
  return {
    minutes: s.daylightMinutes,
    polar: s.polar,
    sun: s.sunrise && s.sunset ? [s.sunrise, s.sunset] : null,
    dark: evening && morning ? [evening, morning] : null,
  };
}
