"use client";
import { useRef, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { useSeason } from "@/lib/use-season";
import type { Season } from "@/lib/season";
import { Snowflake } from "@/components/brand/icons/Snowflake";
import { Sun } from "@/components/brand/icons/Sun";

export function SeasonSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("season");
  const { season, setSeason } = useSeason();
  const refs = useRef<Record<Season, HTMLButtonElement | null>>({ winter: null, summer: null });

  const pick = (s: Season) => {
    const r = refs.current[s]?.getBoundingClientRect();
    setSeason(s, r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined);
  };
  const onKey = (e: KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next: Season = season === "winter" ? "summer" : "winter";
    pick(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={t("label")}
      onKeyDown={onKey}
      className={`relative inline-flex items-center rounded-full border border-snow/15 p-0.5 ${className}`}
    >
      <span
        aria-hidden
        className="absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-snow/10 transition-transform duration-500 ease-[var(--ease-out)] in-data-[season=summer]:translate-x-full"
      />
      {(["winter", "summer"] as const).map((s) => (
        <button
          key={s}
          ref={(el) => {
            refs.current[s] = el;
          }}
          type="button"
          role="radio"
          aria-checked={season === s}
          tabIndex={season === s ? 0 : -1}
          onClick={() => pick(s)}
          data-season-option={s}
          className={`relative z-10 grid size-8 place-items-center rounded-full transition-colors ${
            season === s ? (s === "winter" ? "text-aurora" : "text-sun") : "text-mist hover:text-snow"
          }`}
        >
          {s === "winter" ? <Snowflake size={18} /> : <Sun size={18} />}
          <span className="sr-only">{t(s)}</span>
        </button>
      ))}
    </div>
  );
}
