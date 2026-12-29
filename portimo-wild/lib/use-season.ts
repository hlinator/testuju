"use client";
import { useCallback, useSyncExternalStore } from "react";
import { type Season, SEASON_EVENT, SEASON_STORAGE_KEY, isSeason } from "./season";

function read(): Season {
  const s = document.documentElement.dataset.season;
  return isSeason(s) ? s : "winter";
}
function subscribe(cb: () => void) {
  window.addEventListener(SEASON_EVENT, cb);
  return () => window.removeEventListener(SEASON_EVENT, cb);
}

type VTDocument = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

export function useSeason() {
  const season = useSyncExternalStore(subscribe, read, () => "winter" as Season);

  const setSeason = useCallback((next: Season, origin?: { x: number; y: number }) => {
    if (next === read()) return;
    const apply = () => {
      document.documentElement.dataset.season = next;
      try {
        localStorage.setItem(SEASON_STORAGE_KEY, next);
      } catch {}
      window.dispatchEvent(new Event(SEASON_EVENT));
    };
    const doc = document as VTDocument;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) return apply();
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${origin?.x ?? window.innerWidth / 2}px`);
    root.style.setProperty("--vt-y", `${origin?.y ?? 0}px`);
    root.dataset.vt = "season";
    doc.startViewTransition(apply).finished.finally(() => delete root.dataset.vt);
  }, []);

  return { season, setSeason };
}
