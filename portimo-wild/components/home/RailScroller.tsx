"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Arrow } from "@/components/brand/icons";

/**
 * Horizontal scroll-snap rail: keyboard arrows and mouse drag — also when the drag starts on a
 * photo or link (native link/image dragging is suppressed; a drag never counts as a click).
 */
export function RailScroller({ children, label, prev, next }: { children: ReactNode; label: string; prev: string; next: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ at: 0, size: 1 });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  // Where the visible part sits in the row (0–1); also re-measured when the season swaps the cards.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const at = el.scrollLeft / el.scrollWidth, size = el.clientWidth / el.scrollWidth;
      setPos((p) => (Math.abs(p.at - at) < 0.002 && Math.abs(p.size - size) < 0.002 ? p : { at, size }));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    el.addEventListener("scroll", queue, { passive: true });
    const ro = new ResizeObserver(queue);
    ro.observe(el);
    const mo = new MutationObserver(() => { el.scrollLeft = 0; queue(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-season"] });
    return () => { el.removeEventListener("scroll", queue); ro.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const page = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: "smooth" });

  const onKey = (e: KeyboardEvent) => {
    const el = ref.current;
    if (!el) return;
    const step = el.clientWidth * 0.6;
    if (e.key === "ArrowRight") { e.preventDefault(); el.scrollBy({ left: step, behavior: "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); el.scrollBy({ left: -step, behavior: "smooth" }); }
  };
  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || !ref.current) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      ref.current.style.scrollSnapType = "none";
      ref.current.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    ref.current.scrollLeft = d.left - dx;
  };
  const up = () => {
    if (ref.current) ref.current.style.scrollSnapType = "";
    setTimeout(() => (drag.current = null), 0);
  };

  const btn = "grid size-11 place-items-center rounded-full border border-gold/60 text-gold-soft transition-colors hover:border-gold hover:bg-gold/10 disabled:border-snow/15 disabled:text-snow/30";
  return (
    <>
    <ul
      ref={ref}
      data-rail
      tabIndex={0}
      aria-label={label}
      onKeyDown={onKey}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => drag.current?.moved && e.preventDefault()}
      className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 select-none cursor-grab active:cursor-grabbing md:scroll-px-10 md:px-10 lg:gap-8"
    >
      {children}
    </ul>
    <div className="mx-auto mt-8 flex max-w-[1440px] items-center gap-6 px-5 md:px-10">
      <div aria-hidden className="relative h-px flex-1 bg-snow/15">
        <span className="absolute -top-px h-[3px] rounded-full bg-gold" style={{ left: `${pos.at * 100}%`, width: `${Math.min(pos.size, 1) * 100}%` }} />
      </div>
      <div className="flex gap-3">
        <button type="button" aria-label={prev} disabled={pos.at < 0.005} onClick={() => page(-1)} className={btn}><Arrow size={18} className="rotate-180" /></button>
        <button type="button" aria-label={next} disabled={pos.at + pos.size > 0.995} onClick={() => page(1)} className={btn}><Arrow size={18} /></button>
      </div>
    </div>
    </>
  );
}
