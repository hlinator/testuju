"use client";
import { useEffect, useRef } from "react";

/** Celebratory moment: stars rise and twinkle behind the heading while a soft aurora band blooms. Static under reduced motion. */
export function StarBurst() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio, 2);
    const resize = () => {
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
    };
    resize();
    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: 0.35 + Math.random() * 0.65, vy: 0.0006 + Math.random() * 0.0016,
      r: 0.6 + Math.random() * 1.8, p: Math.random() * Math.PI * 2, d: Math.random() * 900,
    }));
    const start = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      const el = now - start;
      const w = c.width, h = c.height;
      ctx.clearRect(0, 0, w, h);
      const bloom = reduce ? 0.6 : Math.min(el / 1800, 1);
      const g = ctx.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.3, h * 0.2, w * 0.55);
      g.addColorStop(0, `rgba(122,224,176,${0.16 * bloom})`);
      g.addColorStop(1, "rgba(122,224,176,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (const s of stars) {
        const t = reduce ? 1 : Math.max(0, el - s.d);
        if (t <= 0) continue;
        const y = reduce ? s.y : s.y - t * s.vy * 0.4;
        const a = Math.min(t / 600, 1) * (0.55 + 0.45 * Math.sin(s.p + el / 380));
        ctx.globalAlpha = Math.max(0, a * Math.min(1, y * 4));
        ctx.fillStyle = "#f1d9a0";
        ctx.beginPath();
        ctx.arc(s.x * w, ((y % 1) + 1) % 1 * h, s.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce && el < 12000) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute -inset-x-20 -top-40 -z-10 h-[140%] w-[calc(100%+10rem)]" />;
}
