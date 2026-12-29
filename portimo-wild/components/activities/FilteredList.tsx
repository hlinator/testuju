"use client";
import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { filterActivities, filterToQuery, parseFilter, type ActivityFilter, type FilterableActivity } from "@/lib/filters";

type Item = FilterableActivity & { slug: string; node: ReactNode };

export function FilteredList({ items, showFilters = true }: { items: Item[]; showFilters?: boolean }) {
  const t = useTranslations("activities.filters");
  const tl = useTranslations("activities.difficulty");
  const sp = useSearchParams();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const fromUrl = useMemo(() => parseFilter(new URLSearchParams(sp.toString())), [sp]);
  // Local state updates instantly; the URL follows (and back/forward re-syncs it).
  const [f, setF] = useState(fromUrl);
  const [seen, setSeen] = useState(fromUrl);
  if (seen !== fromUrl) {
    setSeen(fromUrl);
    setF(fromUrl);
  }
  const shown = useMemo(() => filterActivities(items, f), [items, f]);

  const set = (patch: Partial<ActivityFilter>) => {
    const next = { ...f, ...patch };
    setF(next);
    const q = filterToQuery(next);
    window.history.replaceState(null, "", q ? `${pathname}?${q}` : pathname);
  };

  return (
    <div>
      {showFilters && (
        <form aria-label={t("label")} onSubmit={(e) => e.preventDefault()} className="sticky top-20 z-30 -mx-5 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-snow/10 bg-bg/95 px-5 py-5 md:-mx-10 md:px-10">
          <fieldset className="flex flex-wrap items-center gap-1">
            <legend className="sr-only">{t("season")}</legend>
            {(["all", "winter", "summer"] as const).map((s) => (
              <label key={s} className={`cursor-pointer rounded-full px-3 py-2 sm:px-4 text-[0.7rem] font-semibold tracking-[0.2em] uppercase transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-gold ${f.season === s ? "bg-snow/10 text-gold-soft" : "text-snow/70 hover:text-snow"}`}>
                <input type="radio" name="season" className="sr-only" checked={f.season === s} onChange={() => set({ season: s })} />
                {t(s)}
              </label>
            ))}
          </fieldset>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-mist">{t("duration")}</span>
            <select value={f.maxDuration ?? ""} onChange={(e) => set({ maxDuration: e.target.value ? Number(e.target.value) : undefined })} className="border-b border-snow/20 bg-transparent py-1 pr-6 text-snow">
              <option value="" className="bg-bg">{t("any")}</option>
              {[120, 150, 180].map((m) => (
                <option key={m} value={m} className="bg-bg">{t("upTo", { h: m / 60 })}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-mist">{t("level")}</span>
            <select value={f.difficulty ?? ""} onChange={(e) => set({ difficulty: (e.target.value || undefined) as ActivityFilter["difficulty"] })} className="border-b border-snow/20 bg-transparent py-1 pr-6 text-snow">
              <option value="" className="bg-bg">{t("anyLevel")}</option>
              {(["easy", "moderate"] as const).map((d) => (
                <option key={d} value={d} className="bg-bg">{tl(d)}</option>
              ))}
            </select>
          </label>
          {(["dog", "family"] as const).map((k) => {
            const key = k === "dog" ? "dogFriendly" : "familyFriendly";
            return (
              <label key={k} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" checked={!!f[key]} onChange={(e) => set({ [key]: e.target.checked || undefined })} className="size-4 accent-[var(--gold)]" />
                {t(k)}
              </label>
            );
          })}
          <p aria-live="polite" className="ml-auto text-xs tracking-[0.18em] text-mist uppercase">{t("count", { n: shown.length })}</p>
        </form>
      )}
      <ul className="mt-16 space-y-24 md:space-y-36">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((it) => (
            <motion.li
              key={it.slug}
              data-activity-row
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {it.node}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {shown.length === 0 && (
        <p className="py-24 text-center">
          <button type="button" onClick={() => (setF({ season: "all" }), window.history.replaceState(null, "", pathname))} className="border-b border-gold text-gold-soft">{t("reset")}</button>
        </p>
      )}
    </div>
  );
}
