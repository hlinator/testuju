"use client";
import { useTranslations } from "next-intl";

export function Counter({ label, hint, value, min, max, onChange }: { label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const t = useTranslations("book.guests");
  const btn = "grid size-10 place-items-center rounded-full border border-snow/20 text-lg transition-colors hover:border-gold disabled:opacity-30 disabled:hover:border-snow/20";
  return (
    <div className="flex items-center justify-between gap-6 border-b border-snow/10 py-6">
      <div>
        <p id={`l-${label}`} className="font-display text-xl">{label}</p>
        <p className="text-sm text-mist">{hint}</p>
      </div>
      <div role="group" aria-labelledby={`l-${label}`} className="flex items-center gap-4">
        <button type="button" className={btn} aria-label={`${t("dec")}: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output aria-live="polite" className="font-display w-6 text-center text-2xl tabular-nums">{value}</output>
        <button type="button" className={btn} aria-label={`${t("inc")}: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}
