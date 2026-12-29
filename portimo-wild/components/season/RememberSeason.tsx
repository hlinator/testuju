"use client";
import { useEffect } from "react";
import { SEASON_EVENT, SEASON_STORAGE_KEY, type Season } from "@/lib/season";

/** Opening /winter or /summer is a choice of season: the rest of the site follows it. */
export function RememberSeason({ season }: { season: Season }) {
  useEffect(() => {
    document.documentElement.dataset.season = season;
    try {
      localStorage.setItem(SEASON_STORAGE_KEY, season);
    } catch {}
    window.dispatchEvent(new Event(SEASON_EVENT));
  }, [season]);
  return null;
}
