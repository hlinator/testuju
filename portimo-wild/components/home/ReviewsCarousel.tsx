"use client";
import { useEffect, useRef, useState } from "react";
import { Star } from "@/components/brand/icons";

type Item = { text: string; who: string; meta: string; rating: number };

/** Slow cross-fade; pauses on hover/focus; dots are real buttons. */
export function ReviewsCarousel({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // Don't rotate (and re-render) while nobody can see it.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [paused, onScreen, items.length]);
  return (
    <div ref={root} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="grid">
        {items.map((r, k) => (
          <figure
            key={k}
            aria-hidden={k !== i}
            className={`col-start-1 row-start-1 transition-all duration-[1.2s] ease-[var(--ease-out)] ${k === i ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
          >
            <div className="flex gap-1 text-gold" aria-label={`${r.rating} / 5`}>
              {Array.from({ length: r.rating }, (_, s) => (
                <Star key={s} size={16} fill="currentColor" />
              ))}
            </div>
            <blockquote className="font-display mt-8 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.35]">“{r.text}”</blockquote>
            <figcaption className="mt-8 text-sm">
              <span className="text-snow">{r.who}</span> <span className="text-mist">· {r.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex gap-3">
        {items.map((_, k) => (
          <button key={k} type="button" aria-label={`${k + 1} / ${items.length}`} aria-current={k === i} onClick={() => setI(k)} className="group py-3">
            <span className={`block h-px transition-all duration-500 ${k === i ? "w-12 bg-gold" : "w-6 bg-snow/30 group-hover:bg-snow/60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
