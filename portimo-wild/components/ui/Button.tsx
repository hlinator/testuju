"use client";
import { useRef, type ComponentProps, type PointerEvent, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Arrow } from "@/components/brand/icons";

type Variant = "gold-outline" | "gold-solid" | "ghost";
const styles: Record<Variant, string> = {
  "gold-outline": "border border-gold/80 text-gold-soft hover:bg-gold hover:text-night",
  "gold-solid": "bg-gold text-night hover:bg-gold-soft",
  ghost: "text-snow hover:text-gold-soft",
};

type Props = {
  href: ComponentProps<typeof Link>["href"];
  variant?: Variant;
  magnetic?: boolean;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

/** Gold pill CTA. `magnetic` nudges toward the pointer (max 6px, pointer:fine only). */
export function Button({ href, variant = "gold-outline", magnetic = true, arrow = true, className = "", children, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: PointerEvent) => {
    if (!magnetic || e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 12;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 12;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`group/btn inline-flex items-center gap-3 rounded-full px-6 py-3 text-[0.72rem] font-semibold tracking-[0.22em] uppercase transition-[background-color,color,transform] duration-300 ease-[var(--ease-out)] ${styles[variant]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {arrow && <Arrow size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />}
    </Link>
  );
}
