"use client";
import { useEffect, useState } from "react";

/** Five clicks on the logo star within 3 s → a brief full-screen aurora burst. */
export function LogoEasterEgg() {
  const [burst, setBurst] = useState(false);
  useEffect(() => {
    let clicks: number[] = [];
    const on = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.(".logo-star, [data-logo-mark]")) return;
      const now = Date.now();
      clicks = [...clicks.filter((c) => now - c < 3000), now];
      if (clicks.length >= 5 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        clicks = [];
        setBurst(true);
        setTimeout(() => setBurst(false), 2200);
      }
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
  if (!burst) return null;
  return <div aria-hidden className="aurora-burst pointer-events-none fixed inset-0 z-[90]" />;
}
