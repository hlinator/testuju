"use client";
import { useEffect, useRef } from "react";
import { whenIdleAfterLoad } from "@/lib/motion";
import { isLowPower, visibleLoop } from "@/lib/device-tier";

/** Light snow (winter) or drifting pollen/fireflies (summer). Off under reduced motion. */
export function Particles({ density = 60, className = "" }: { density?: number; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    // Decorative: start only after load + idle so it never competes with hydration.
    const cancel = whenIdleAfterLoad(() => (stop = start(el, isLowPower() ? Math.round(density / 2) : density)));
    return () => {
      cancel();
      stop();
    };
  }, [density]);
  return <div ref={host} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`} />;
}

/** Slow drift reads the same at 30 fps; the loop only runs while the canvas is on screen. */
const FPS = 30;

function start(el: HTMLDivElement, density: number): () => void {
  const c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  el.appendChild(c);
  const ctx = c.getContext("2d")!;
  const dpr = Math.min(devicePixelRatio, 1.5);
  let w = 0, h = 0;
  const resize = () => {
    w = el.clientWidth; h = el.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  const n = Math.min(density, 80);
  const ps = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.4, s: Math.random() * 0.4 + 0.2, p: Math.random() * 6.28 }));
  let t = 0;
  const stop = visibleLoop(
    el,
    (dt) => {
      const k = dt * 60; // speeds were tuned per 60 fps frame
      t += 0.016 * k;
      const summer = document.documentElement.dataset.season === "summer";
      ctx.clearRect(0, 0, w, h);
      if (summer) {
        ctx.fillStyle = "rgb(242,196,120)";
        for (const p of ps) {
          p.y -= p.s * 0.0006 * k; p.x += Math.sin(t * 0.6 + p.p) * 0.0004 * k;
          if (p.y < -0.02) p.y = 1.02;
          ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 1.4 + p.p);
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else {
        // One path, one fill for all flakes.
        ctx.fillStyle = "rgba(242,237,227,.7)";
        ctx.beginPath();
        for (const p of ps) {
          p.y += p.s * 0.0012 * k; p.x += Math.sin(t * 0.8 + p.p) * 0.0005 * k;
          if (p.y > 1.02) p.y = -0.02;
          const x = p.x * w, y = p.y * h;
          ctx.moveTo(x + p.r, y);
          ctx.arc(x, y, p.r, 0, 6.283);
        }
        ctx.fill();
      }
    },
    FPS,
  );
  return () => { stop(); ro.disconnect(); c.remove(); };
}
