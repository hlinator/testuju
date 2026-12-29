"use client";
import { useEffect, useRef } from "react";
import { scrollWhileVisible } from "@/lib/device-tier";

/** Words go from dim to bright as the paragraph moves through the viewport.
 * DIM keeps ≥ 3:1 contrast (large text) even before a word lights up. */
const DIM = 0.4;
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    // Only listen while the paragraph is near the viewport, and only touch words whose
    // opacity actually changed (avoids a style write per word on every scroll frame).
    const last = new Float32Array(words.length).fill(DIM);
    return scrollWhileVisible(el, () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      const lit = p * words.length;
      words.forEach((w, i) => {
        const o = Math.round((DIM + (1 - DIM) * Math.min(Math.max(lit - i, 0), 1)) * 50) / 50;
        if (o !== last[i]) {
          last[i] = o;
          w.style.opacity = String(o);
        }
      });
    });
  }, []);
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w aria-hidden style={{ opacity: DIM, transition: "opacity .25s linear" }}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
