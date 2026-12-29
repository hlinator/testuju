import type { Activity } from "@/content/types";

export type Slot = { time: string; spotsLeft: number };

const MAX_AHEAD_DAYS = 180;
const DAY = 86_400_000;
/** Bookable month ranges (1-based) per season. */
export const BOOKABLE_MONTHS = { winter: [12, 1, 2, 3], summer: [6, 7, 8, 9] } as const;

/** Strict YYYY-MM-DD → UTC ms, or null for malformed / impossible dates. */
export function parseIsoDate(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return new Date(t).toISOString().slice(0, 10) === s ? t : null;
}

function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

export function isBookableDay(activity: Activity, date: string, today: string): boolean {
  const t = parseIsoDate(date), now = parseIsoDate(today);
  if (t === null || now === null) return false;
  if (t < now || t - now > MAX_AHEAD_DAYS * DAY) return false;
  if (new Date(t).getUTCDay() === 0) return false;
  return inActivitySeason(activity, date);
}

/** True when `date` (YYYY-MM-DD) is a real date inside one of the activity's season months. */
export function inActivitySeason(activity: Activity, date: string): boolean {
  const t = parseIsoDate(date);
  if (t === null) return false;
  const month = new Date(t).getUTCMonth() + 1;
  return activity.seasons.some((s) => (BOOKABLE_MONTHS[s] as readonly number[]).includes(month));
}

/** Deterministic mock availability; [] when the day cannot be booked. */
export function getAvailability(activity: Activity, date: string, today: string): Slot[] {
  if (!isBookableDay(activity, date, today)) return [];
  return activity.startTimes.map((time) => ({ time, spotsLeft: hash(`${activity.slug}|${date}|${time}`) % (activity.groupMax + 1) }));
}

export function availableDates(activity: Activity, month: string, today: string): string[] {
  const m = /^(\d{4})-(\d{2})$/.exec(month);
  if (!m) return [];
  const days = new Date(Date.UTC(+m[1], +m[2], 0)).getUTCDate();
  const out: string[] = [];
  for (let d = 1; d <= days; d++) {
    const iso = `${month}-${String(d).padStart(2, "0")}`;
    if (getAvailability(activity, iso, today).some((s) => s.spotsLeft > 0)) out.push(iso);
  }
  return out;
}
