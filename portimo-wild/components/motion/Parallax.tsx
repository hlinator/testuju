"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { scrollWhileVisible } from "@/lib/device-tier";

/** Translates its content slowly against the scroll. Off under reduced motion. */
export function Parallax({ children, className = "", strength = 0.12 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parent = el.parentElement!;
    // Scroll work only while the section is on screen; the layer is promoted only then too.
    return scrollWhileVisible(parent, () => {
      const r = parent.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      const near = r.bottom > -200 && r.top < window.innerHeight + 200;
      el.style.willChange = near ? "transform" : "";
      el.style.transform = `translate3d(0, ${(-center * strength).toFixed(1)}px, 0)`;
    });
  }, [strength]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
