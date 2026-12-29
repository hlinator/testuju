"use client";
import { useEffect, useRef, useState } from "react";
import { scrollWhileVisible } from "@/lib/device-tier";

/**
 * Gold dotted "map route" that draws itself down the page as you scroll,
 * weaving between sections. Lives absolutely positioned inside a relative wrapper.
 */
export function TrailLine() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [d, setD] = useState("");

  useEffect(() => {
    // Capture the element: a late ResizeObserver callback can fire after unmount (ref = null).
    const el = svg.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    const build = () => {
      const w = host.clientWidth;
      const h = host.scrollHeight;
      const pts: [number, number][] = [];
      const step = 360;
      const g = Math.min(w * 0.012, 15); // stays inside the page margin, clear of the text
      for (let y = 0, i = 0; y <= h; y += step, i++) {
        const x = i % 2 === 0 ? g * 0.55 : g * 1.6;
        pts.push([x, y]);
      }
      let s = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        s += ` C ${x0} ${y0 + step * 0.55}, ${x1} ${y1 - step * 0.55}, ${x1} ${y1}`;
      }
      // The path lives in the left gutter: keep the SVG just that wide, so each scroll-driven
      // repaint (dash offset + mask) covers a thin strip instead of the whole page width.
      const sw = Math.ceil(g * 1.6 + 4);
      el.style.width = `${sw}px`;
      el.setAttribute("viewBox", `0 0 ${sw} ${h}`);
      setD(s);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const p = path.current;
    const host = svg.current?.parentElement;
    if (!p || !host || !d) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      p.style.strokeDashoffset = "0";
      return;
    }
    let lastOffset = -1;
    return scrollWhileVisible(host, () => {
      const r = host.getBoundingClientRect();
      const prog = Math.min(Math.max((window.innerHeight * 0.6 - r.top) / r.height, 0), 1);
      const off = Math.round(len * (1 - prog));
      if (off === lastOffset) return;
      lastOffset = off;
      p.style.strokeDashoffset = String(off);
    }, "0px");
  }, [d]);

  return (
    <svg ref={svg} aria-hidden className="pointer-events-none absolute top-0 left-0 -z-10 hidden h-full w-10 md:block" preserveAspectRatio="none">
      <defs>
        <mask id="trail-dots">
          <path d={d} fill="none" stroke="white" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
        </mask>
      </defs>
      <path ref={path} d={d} fill="none" stroke="var(--gold)" strokeOpacity=".55" strokeWidth="2" mask="url(#trail-dots)" />
    </svg>
  );
}
