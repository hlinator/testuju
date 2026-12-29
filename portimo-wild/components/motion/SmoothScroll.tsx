"use client";
import { useEffect } from "react";
import { applyPerfTier, isLowPower } from "@/lib/device-tier";

/**
 * Lenis smooth scroll on fine pointers only, never under reduced motion or on low-power
 * devices (native scrolling is cheaper and already smooth there). Also publishes the
 * device tier to <html data-perf> for CSS.
 */
export function SmoothScroll() {
  useEffect(() => {
    applyPerfTier();
    if (isLowPower()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let destroy = () => {};
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      // autoRaf: Lenis drives its own rAF only while a scroll animation is running and
      // goes fully idle afterwards (no always-on loop burning frames on a still page).
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, autoRaf: true });
      destroy = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      destroy();
    };
  }, []);
  return null;
}
