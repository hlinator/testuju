"use client";
import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

/** Adds `is-in` once the element scrolls into view; CSS in globals handles the motion. */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
  style,
  ...rest
}: { as?: ElementType; delay?: number; className?: string; children: ReactNode; style?: CSSProperties } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          el.querySelectorAll(".icon-draw").forEach((i) => i.classList.add("is-drawn"));
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ...style, "--d": `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
