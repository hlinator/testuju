"use client";
import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { filterActivities, filterToQuery, parseFilter, type ActivityFilter, type FilterableActivity } from "@/lib/filters";

type Item = FilterableActivity & { slug: string; node: ReactNode; wide?: boolean };

export function FilteredList({ items, showFilters = true }: { items: Item[]; showFilters?: boolean }) {
  const t = useTranslations("activities.filters");
  const tl = useTranslations("activities.difficulty");
  const sp = useSearchParams();
  const pathname = usePathname();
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

  const reset = () => {
    setF({ season: "all" });
    window.history.replaceState(null, "", pathname);
  };
  const select = "field w-auto! min-w-0 py-2! pr-2 min-h-11!";

  return (
    <div>
      {showFilters && (
        <form aria-label={t("label")} onSubmit={(e) => e.preventDefault()} className="flex flex-wrap items-center gap-2 border-y border-ink/20 py-4 sm:gap-3">
          <fieldset className="flex w-full min-w-0 flex-wrap gap-2 sm:w-auto">
            <legend className="sr-only">{t("season")}</legend>
            {(["all", "winter", "summer"] as const).map((s) => (
              <label key={s} className="chip flex-auto justify-center px-3 sm:px-4 sm:flex-none">
                <input type="radio" name="season" className="sr-only" checked={f.season === s} onChange={() => set({ season: s })} />
                {t(s)}
              </label>
            ))}
          </fieldset>
          <select aria-label={t("duration")} value={f.maxDuration ?? ""} onChange={(e) => set({ maxDuration: e.target.value ? Number(e.target.value) : undefined })} className={`${select} basis-[calc(50%-0.25rem)] sm:basis-auto`}>
            <option value="">{t("any")}</option>
            {[120, 150, 180].map((m) => (
              <option key={m} value={m}>{t("upTo", { h: m / 60 })}</option>
            ))}
          </select>
          <select aria-label={t("level")} value={f.difficulty ?? ""} onChange={(e) => set({ difficulty: (e.target.value || undefined) as ActivityFilter["difficulty"] })} className={`${select} basis-[calc(50%-0.25rem)] sm:basis-auto`}>
            <option value="">{t("anyLevel")}</option>
            {(["easy", "moderate"] as const).map((d) => (
              <option key={d} value={d}>{tl(d)}</option>
            ))}
          </select>
          {(["dog", "family"] as const).map((k) => {
            const key = k === "dog" ? "dogFriendly" : "familyFriendly";
            return (
              <label key={k} className="chip flex-auto justify-center sm:flex-none">
                <input type="checkbox" checked={!!f[key]} onChange={(e) => set({ [key]: e.target.checked || undefined })} className="sr-only" />
                {t(k)}
              </label>
            );
          })}
          <p aria-live="polite" className="w-full text-muted xl:ml-auto xl:w-auto">{t("count", { n: shown.length })}</p>
        </form>
      )}
      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
        {shown.map((it) => (
          <li key={it.slug} data-activity-row className={it.wide ? "lg:col-span-2" : undefined}>{it.node}</li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="py-10"><button type="button" onClick={reset} className="btn btn-secondary">{t("reset")}</button></p>
      )}
    </div>
  );
}
