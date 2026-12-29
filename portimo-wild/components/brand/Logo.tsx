import { siteConfig } from "@/site.config";

/** Star over a ridge with pines — original mark in the moodboard spirit. */
export function LogoMark({ className = "", starClassName = "" }: { className?: string; starClassName?: string }) {
  return (
    <svg viewBox="0 0 120 64" fill="none" className={className} aria-hidden data-logo-mark>
      <path d="M14 40C22 20 40 9 60 9s38 11 46 31" stroke="currentColor" strokeWidth="1" opacity=".55" />
      <path
        className={starClassName}
        d="M60 0c.7 7.6 2.4 9.6 7.4 10.6-5 1-6.7 3-7.4 10.6-.7-7.6-2.4-9.6-7.4-10.6 5-1 6.7-3 7.4-10.6z"
        fill="currentColor"
      />
      <path
        d="M18 54 44 31l6 4 10-12 9 9 6-4 27 26H18z"
        fill="currentColor"
        opacity=".95"
      />
      <path d="m50 35 3.5 6.5L57 37l3-14M69 32l-3 8 5-3" stroke="var(--bg)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 56V45M12 33l-5 8h3l-4 6h12l-4-6h3l-5-8zM24 56v-8M24 39l-3.6 6h2.2l-3 4.6h8.8l-3-4.6h2.2L24 39zM108 56V45M108 33l-5 8h3l-4 6h12l-4-6h3l-5-8zM96 56v-8M96 39l-3.6 6h2.2l-3 4.6h8.8l-3-4.6h2.2L96 39z" fill="currentColor" stroke="currentColor" strokeWidth=".6" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ variant = "full", className = "" }: { variant?: "full" | "compact"; className?: string }) {
  const { primary, script } = siteConfig.name;
  if (variant === "compact") {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <LogoMark className="h-8 w-auto text-snow" starClassName="logo-star" />
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.3rem] leading-none tracking-[0.09em] uppercase">{primary}</span>
          <span className="font-script text-gold mt-0.5 ml-12 text-[1.4rem] leading-[0.9]">{script}</span>
        </span>
      </span>
    );
  }
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <LogoMark className="h-16 w-auto text-snow" starClassName="logo-star" />
      <span className="font-display mt-2 text-4xl tracking-[0.08em] uppercase">{primary}</span>
      <span className="font-script text-gold -mt-3 text-5xl">{script}</span>
    </span>
  );
}
