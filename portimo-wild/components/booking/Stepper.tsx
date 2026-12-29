"use client";
import { useTranslations } from "next-intl";
import type { Step } from "@/lib/booking-params";

export function Stepper({ step, maxReachable, onJump }: { step: Step; maxReachable: Step; onJump: (s: Step) => void }) {
  const t = useTranslations("book");
  return (
    <nav aria-label={t("stepOf", { n: step })}>
      <ol className="flex gap-2 sm:gap-4">
        {([1, 2, 3, 4, 5] as const).map((s) => {
          const state = s === step ? "current" : s < step ? "done" : "todo";
          const clickable = s !== step && s <= maxReachable;
          return (
            <li key={s} className="flex-1">
              <button
                type="button"
                disabled={!clickable}
                aria-current={state === "current" ? "step" : undefined}
                onClick={() => onJump(s)}
                className="group w-full text-left disabled:cursor-default"
              >
                <span className="relative block h-px overflow-hidden bg-snow/15">
                  <span className={`absolute inset-0 origin-left bg-gold transition-transform duration-700 ease-[var(--ease-out)] ${state === "todo" ? "scale-x-0" : "scale-x-100"}`} />
                </span>
                <span className={`mt-3 flex items-baseline gap-2 text-[0.66rem] font-semibold tracking-[0.2em] uppercase transition-colors ${state === "current" ? "text-gold-soft" : state === "done" ? "text-snow/80 group-enabled:group-hover:text-snow" : "text-snow/35"}`}>
                  <span className="font-display text-sm tracking-normal tabular-nums">0{s}</span>
                  <span className="hidden md:inline">{t(`steps.${s}`)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
