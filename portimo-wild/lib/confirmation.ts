import { getActivity } from "@/content/activities";
import type { Activity } from "@/content/types";
import { inActivitySeason } from "./availability";
import { ADD_ONS, type AddOn } from "./pricing";

export type Confirmation = { ref: string; activity: Activity; date: string; time: string; adults: number; children: number; addOns: AddOn[] };

const count = (v: string | null, d: number) => (v === null ? d : /^\d{1,2}$/.test(v) ? Number(v) : NaN);

/**
 * Reads a confirmation link. Never throws; returns null for anything a real booking
 * could not have produced (impossible date or time, out of season, bad guest mix).
 * Not checked against "today": a confirmation link stays readable after the trip.
 */
export function parseConfirmation(sp: URLSearchParams): Confirmation | null {
  const ref = sp.get("ref") ?? "";
  const activity = getActivity(sp.get("activity") ?? "");
  const date = sp.get("date") ?? "";
  const time = sp.get("time") ?? "";
  const adults = count(sp.get("adults"), NaN);
  const children = count(sp.get("children"), 0);
  if (!/^PW-[A-Z0-9]{6}$/.test(ref) || !activity) return null;
  if (!inActivitySeason(activity, date) || !activity.startTimes.includes(time)) return null;
  if (!(adults >= 1) || !(children >= 0) || adults + children > activity.groupMax) return null;
  if (activity.minAge >= 12 && children > 0) return null;
  const addOns = [...new Set((sp.get("addons") ?? "").split(",").filter((x): x is AddOn => (ADD_ONS as string[]).includes(x)))];
  return { ref, activity, date, time, adults, children, addOns };
}
