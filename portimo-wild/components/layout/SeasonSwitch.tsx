"use client";
import { useRef, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSeason } from "@/lib/use-season";
import { SEASONS, type Season } from "@/lib/season";
import { Snowflake } from "@/components/brand/icons/Snowflake";
import { Sun } from "@/components/brand/icons/Sun";

/** Words from `sm` up, icons on phones. On /winter and /summer it moves between the two pages. */
export function SeasonSwitch({ words = false }: { words?: boolean }) {
  const t = useTranslations("season");
  const { season: stored, setSeason } = useSeason();
  const pathname = usePathname();
  const router = useRouter();
  const refs = useRef<Record<Season, HTMLButtonElement | null>>({ winter: null, summer: null });
  const onSeasonPage = pathname === "/winter" || pathname === "/summer";
  const season: Season = onSeasonPage ? (pathname.slice(1) as Season) : stored;

  const pick = (s: Season) => {
    if (onSeasonPage) {
      if (s !== season) router.push(`/${s}`);
      return;
    }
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
    <div role="radiogroup" aria-label={t("label")} onKeyDown={onKey} className="inline-flex rounded-sm border-[1.5px] border-ink/40 p-[3px]">
      {SEASONS.map((s) => (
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
          className={`grid min-h-9 min-w-10 place-items-center rounded-[2px] px-2.5 text-base leading-none transition-colors ${season === s ? "bg-ink font-semibold text-bg in-[.on-photo]:text-[#12243a]" : "hover:bg-ink/15"}`}
        >
          <span className={words ? "hidden" : "sm:hidden"}>{s === "winter" ? <Snowflake size={20} strokeWidth={1.6} /> : <Sun size={20} strokeWidth={1.6} />}</span>
          <span className={words ? "" : "sr-only sm:not-sr-only"}>{t(s)}</span>
        </button>
      ))}
    </div>
  );
}
