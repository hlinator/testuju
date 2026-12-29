import { brandName } from "@/site.config";

/** The hill and a sun that stops just above it: Aavasaksa at midnight in June. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" fill="currentColor" className={className} aria-hidden data-logo-mark>
      <circle cx="27" cy="8" r="6" />
      <path d="M0 30C6 29 9 15 15 15c4 0 5 4 9 5.5S35 28 40 30v2H0z" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-6 w-auto shrink-0" />
      <span className="text-xl leading-none font-bold tracking-[-0.03em] whitespace-nowrap">{brandName}</span>
    </span>
  );
}
