import type { ReactNode } from "react";

export function Eyebrow({ children, lines = true, className = "" }: { children: ReactNode; lines?: boolean; className?: string }) {
  return (
    <p className={`flex items-center gap-4 text-[0.7rem] font-medium tracking-[0.32em] text-snow/80 uppercase ${className}`}>
      {lines && <span aria-hidden className="hidden h-px w-10 bg-current opacity-50 sm:block" />}
      <span>{children}</span>
      {lines && <span aria-hidden className="hidden h-px w-10 bg-current opacity-50 sm:block" />}
    </p>
  );
}
