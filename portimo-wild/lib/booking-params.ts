import { getActivity } from "@/content/activities";
import { getAvailability } from "./availability";
import { ADD_ONS, type AddOn } from "./pricing";

export type Step = 1 | 2 | 3 | 4 | 5;
export type BookingParams = { step: Step; activity?: string; date?: string; time?: string; adults: number; children: number; addOns: AddOn[] };
export type BookingError = "unknown-activity" | "invalid-date" | "invalid-guests";

const int = (v: string | null, d: number) => (v !== null && /^\d{1,3}$/.test(v) ? Number(v) : d);

/** Never throws. Clamps `step` to the furthest step whose prerequisites are valid. */
export function parseBookingParams(sp: URLSearchParams, today: string): { params: BookingParams; error?: BookingError } {
  const wanted = Math.min(Math.max(int(sp.get("step"), 0), 1), 5);
  const addOns = (sp.get("addons") ?? "").split(",").filter((a): a is AddOn => (ADD_ONS as string[]).includes(a));
  const p: BookingParams = { step: 1, adults: int(sp.get("adults"), 2), children: int(sp.get("children"), 0), addOns: [...new Set(addOns)] };
  const done = (max: Step, error?: BookingError) => {
    const step = (sp.has("step") ? Math.min(wanted, max) : max) as Step;
    return { params: { ...p, step }, ...(error ? { error } : {}) };
  };

  const slug = sp.get("activity");
  if (!slug) return done(1);
  const a = getActivity(slug);
  if (!a) return done(1, "unknown-activity");
  p.activity = slug;

  const guestsOk = p.adults >= 1 && p.adults + p.children <= a.groupMax && !(a.minAge >= 12 && p.children > 0);
  // Repair tampered/stale counts so the guest step can always be completed; the error still shows.
  p.adults = Math.min(Math.max(p.adults, 1), a.groupMax);
  p.children = a.minAge >= 12 ? 0 : Math.min(p.children, a.groupMax - p.adults);

  const guestErr: BookingError | undefined = guestsOk ? undefined : "invalid-guests";
  const date = sp.get("date");
  const time = sp.get("time");
  if (!date) return done(2, guestErr);
  const slots = getAvailability(a, date, today);
  if (slots.length === 0) return done(2, "invalid-date");
  p.date = date;
  const slot = time ? slots.find((s) => s.time === time && s.spotsLeft > 0) : undefined;
  if (!slot) return done(2, time ? "invalid-date" : guestErr);
  p.time = slot.time;

  if (!guestsOk || p.adults + p.children > slot.spotsLeft) return done(3, "invalid-guests");
  return done(5);
}

export function toSearchParams(p: BookingParams): URLSearchParams {
  const q = new URLSearchParams();
  if (p.activity) q.set("activity", p.activity);
  if (p.date) q.set("date", p.date);
  if (p.time) q.set("time", p.time);
  q.set("adults", String(p.adults));
  q.set("children", String(p.children));
  if (p.addOns.length) q.set("addons", p.addOns.join(","));
  q.set("step", String(p.step));
  return q;
}
