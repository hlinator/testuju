"use client";
import { useEffect, useState, type ReactNode } from "react";

/** Mobile bottom bar that appears after the first screen of scrolling. */
export function StickyBar({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    // One read per frame; React re-renders only when the bar actually flips.
    let now: boolean | null = null;
    let raf = 0;
    const update = () => {
      raf = 0;
      const v = window.scrollY > window.innerHeight * 0.6;
      if (v !== now) setOn((now = v));
    };
    const f = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", f, { passive: true });
    return () => {
      window.removeEventListener("scroll", f);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      data-sticky-book
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-snow/10 bg-bg/95 px-5 py-4 pr-20 transition-transform duration-500 ease-[var(--ease-out)] lg:hidden ${on ? "" : "translate-y-full"}`}
    >
      {children}
    </div>
  );
}
