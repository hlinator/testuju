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
                <span aria-hidden className={`block h-1 rounded-full ${state === "todo" ? "bg-ink/20" : "bg-ink"}`} />
                <span className={`mt-2 block text-sm leading-tight ${state === "current" ? "font-semibold" : "text-muted group-enabled:group-hover:underline"}`}>
                  {s}<span className="hidden md:inline"> {t(`steps.${s}`)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p aria-hidden className="mt-1 font-semibold md:hidden">{t(`steps.${step}`)}</p>
    </nav>
  );
}
