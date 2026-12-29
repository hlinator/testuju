"use client";
import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

/**
 * Horizontal scroll-snap rail: keyboard arrows and mouse drag — also when the drag starts on a
 * photo or link (native link/image dragging is suppressed; a drag never counts as a click).
 */
export function RailScroller({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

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

  return (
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
      className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 select-none cursor-grab active:cursor-grabbing md:scroll-px-10 md:px-10 lg:gap-8"
    >
      {children}
    </ul>
  );
}
