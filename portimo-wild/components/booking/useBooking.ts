"use client";
import { useMemo, useState } from "react";
import { useClientValue } from "@/lib/use-client-value";
import { useSearchParams } from "next/navigation";
import { parseBookingParams, toSearchParams, type BookingParams } from "@/lib/booking-params";
import { helsinkiToday } from "@/lib/ics";

/**
 * Booking state lives in the URL (shareable; back/forward walk the steps).
 * Native history.pushState/replaceState: Next syncs useSearchParams with it,
 * with no server round-trip — instant and free of overlapping-navigation races.
 */
export function useBooking() {
  const sp = useSearchParams();
  const today = useClientValue<string | null>(helsinkiToday, null);
  const fromUrl = useMemo(() => (today ? parseBookingParams(new URLSearchParams(sp.toString()), today) : null), [sp, today]);
  // Local mirror: updates in the same event, then re-syncs from the URL (also on back/forward).
  const [parsed, setParsed] = useState(fromUrl);
  const [seen, setSeen] = useState(fromUrl);
  if (seen !== fromUrl) {
    setSeen(fromUrl);
    setParsed(fromUrl);
  }

  const go = (patch: Partial<BookingParams>, mode: "push" | "replace" = "push") => {
    if (!parsed) return;
    const next = { ...parsed.params, ...patch };
    // Re-validate so the mirror never shows a step the URL would not allow.
    const q = toSearchParams(next).toString();
    if (today) setParsed(parseBookingParams(new URLSearchParams(q), today));
    window.history[mode === "push" ? "pushState" : "replaceState"](null, "", `?${q}`);
  };
  return { today, parsed, go };
}
