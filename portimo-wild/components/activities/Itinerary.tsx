"use client";
import { useEffect, useRef } from "react";
import { scrollWhileVisible } from "@/lib/device-tier";

/** Vertical timeline whose line fills as you scroll past it. */
export function Itinerary({ steps }: { steps: { time: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current, f = fill.current;
    if (!el || !f) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void (f.style.transform = "scaleY(1)");
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    // Scroll work only while the timeline is near the viewport.
    return scrollWhileVisible(el, () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight * 0.65 - r.top) / r.height, 0), 1);
      f.style.transform = `scaleY(${p.toFixed(3)})`;
      steps.forEach((s, i) => s.classList.toggle("is-on", p >= i / Math.max(steps.length - 1, 1) - 0.02));
    });
  }, []);
  return (
    <ol ref={ref} className="relative space-y-10 pl-10">
      <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-snow/15" />
      <span ref={fill} aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px origin-top scale-y-0 bg-gold" />
      {steps.map((s, i) => (
        <li key={i} data-step className="group relative">
          <span aria-hidden className="absolute top-1.5 -left-10 size-[11px] rounded-full border border-snow/30 bg-bg transition-colors duration-500 group-[.is-on]:border-gold group-[.is-on]:bg-gold" />
          <p className="text-xs tracking-[0.2em] text-gold-soft tabular-nums">{s.time}</p>
          <p className="mt-1 text-lg">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
