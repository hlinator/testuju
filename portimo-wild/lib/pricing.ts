import type { Activity } from "@/content/types";

export type AddOn = "gear" | "snacks" | "transfer" | "dog";
export const ADD_ONS: AddOn[] = ["gear", "snacks", "transfer", "dog"];
/** gear and snacks are per person; transfer per booking; dog free. */
export const ADDON_PRICES: Record<AddOn, number> = { gear: 15, snacks: 12, transfer: 40, dog: 0 };
const PER_PERSON: Record<AddOn, boolean> = { gear: true, snacks: true, transfer: false, dog: false };

export type QuoteLine = { key: "adults" | "children" | AddOn; qty: number; unit: number; amount: number; label: string };

export function quote(activity: Activity, guests: { adults: number; children: number }, addOns: AddOn[]) {
  const people = guests.adults + guests.children;
  const lines: QuoteLine[] = [{ key: "adults", qty: guests.adults, unit: activity.price.adult, amount: guests.adults * activity.price.adult, label: "adults" }];
  if (guests.children > 0) lines.push({ key: "children", qty: guests.children, unit: activity.price.child, amount: guests.children * activity.price.child, label: "children" });
  for (const a of addOns) {
    const qty = PER_PERSON[a] ? people : 1;
    lines.push({ key: a, qty, unit: ADDON_PRICES[a], amount: qty * ADDON_PRICES[a], label: a });
  }
  return { lines, total: lines.reduce((s, l) => s + l.amount, 0) };
}
