"use client";
import { dateLocale } from "@/lib/format";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Arrow } from "@/components/brand/icons";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (s: string, n: number) => iso(new Date(Date.parse(s) + n * 86_400_000));
const monthOf = (s: string) => s.slice(0, 7);
const shiftMonth = (m: string, n: number) => {
  const d = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1 + n, 1));
  return iso(d).slice(0, 7);
};

/** Month grid (Mon-first) with roving tabindex: arrows move a day/week, PageUp/PageDown a month, Home/End the week. */
export function Calendar({
  value, onSelect, isAvailable, initialMonth, minMonth, maxMonth,
}: {
  value?: string; onSelect: (d: string) => void; isAvailable: (d: string) => boolean;
  initialMonth: string; minMonth: string; maxMonth: string;
}) {
  const t = useTranslations("book.date");
  const locale = useLocale();
  const [month, setMonth] = useState(value ? monthOf(value) : initialMonth);
  const [focus, setFocus] = useState(value ?? `${month}-01`);
  const grid = useRef<HTMLDivElement>(null);
  const keyboard = useRef(false);

  const days = useMemo(() => {
    const first = new Date(`${month}-01T00:00:00Z`);
    const lead = (first.getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    return { lead, list: Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`) };
  }, [month]);

  // keep the roving focus target inside the visible month
  if (monthOf(focus) !== month) setFocus(days.list.find(isAvailable) ?? days.list[0]);

  useEffect(() => {
    if (!keyboard.current) return;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focus}"]`)?.focus();
  }, [focus, month]);

  const moveTo = (d: string) => {
    const m = monthOf(d);
    if (m < minMonth || m > maxMonth) return;
    keyboard.current = true;
    if (m !== month) setMonth(m);
    setFocus(d);
  };
  const onKey = (e: KeyboardEvent) => {
    const dow = (new Date(`${focus}T00:00:00Z`).getUTCDay() + 6) % 7;
    const map: Record<string, () => string> = {
      ArrowLeft: () => addDays(focus, -1), ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7), ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, -dow), End: () => addDays(focus, 6 - dow),
      PageUp: () => `${shiftMonth(monthOf(focus), -1)}-01`, PageDown: () => `${shiftMonth(monthOf(focus), 1)}-01`,
    };
    if (map[e.key]) {
      e.preventDefault();
      moveTo(map[e.key]());
    }
  };

  const title = new Intl.DateTimeFormat(dateLocale(locale), { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(dateLocale(locale), { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + i))));
  const full = (d: string) => new Intl.DateTimeFormat(dateLocale(locale), { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));
  const anyAvailable = days.list.some(isAvailable);
  const cells: (string | null)[] = [...Array(days.lead).fill(null), ...days.list];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));

  return (
    <div className="max-w-md">
      <div className="flex items-center justify-between">
        <p aria-live="polite" className="font-display text-2xl capitalize">{title}</p>
        <div className="flex gap-2">
          {[-1, 1].map((n) => {
            const target = shiftMonth(month, n);
            const disabled = target < minMonth || target > maxMonth;
            return (
              <button key={n} type="button" disabled={disabled} aria-label={n < 0 ? t("prev") : t("next")} onClick={() => setMonth(target)} className="grid size-10 place-items-center rounded-full border border-snow/15 transition-colors hover:border-gold disabled:opacity-30 disabled:hover:border-snow/15">
                <Arrow size={16} className={n < 0 ? "rotate-180" : ""} />
              </button>
            );
          })}
        </div>
      </div>
      <div role="grid" ref={grid} onKeyDown={onKey} aria-label={title} className="mt-6">
        <div role="row" className="grid grid-cols-7 text-center text-[0.62rem] tracking-[0.18em] text-mist uppercase">
          {weekdays.map((w) => <span role="columnheader" key={w} className="py-2">{w}</span>)}
        </div>
        {weeks.map((week, wi) => (
          <div role="row" key={wi} className="mt-1 grid grid-cols-7 gap-1">
            {week.map((d, i) => {
              if (!d) return <span key={`e${i}`} role="gridcell" />;
              const ok = isAvailable(d);
              const sel = d === value;
              return (
                <span role="gridcell" key={d} aria-selected={sel}>
                  <button
                    type="button"
                    data-day={d}
                    data-available={ok || undefined}
                    tabIndex={d === focus ? 0 : -1}
                    aria-disabled={!ok}
                    aria-label={`${full(d)}, ${ok ? t("available") : t("unavailable")}`}
                    onClick={() => ok && onSelect(d)}
                    onFocus={() => setFocus(d)}
                    className={`relative grid aspect-square w-full place-items-center rounded-full text-sm tabular-nums transition-colors duration-300 ${
                      sel ? "bg-gold text-night" : ok ? "hover:bg-snow/10" : "cursor-not-allowed text-snow/25"
                    }`}
                  >
                    {+d.slice(8)}
                    {ok && !sel && <span aria-hidden className="absolute bottom-1.5 size-1 rounded-full bg-gold" />}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {!anyAvailable && <p className="mt-4 text-sm text-mist">{t("none")}</p>}
    </div>
  );
}
