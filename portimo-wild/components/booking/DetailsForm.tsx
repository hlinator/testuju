"use client";
import { useMemo, useState, type FormEvent } from "react";
import { useClientValue } from "@/lib/use-client-value";
import { useTranslations } from "next-intl";
import { z } from "zod";

export const DETAILS_KEY = "pw-booking-details";
export const COUNTRIES = ["FI", "SE", "NO", "DE", "AT", "CH", "GB", "IE", "NL", "BE", "FR", "IT", "ES", "PL", "CZ", "US", "CA", "JP", "CN", "AU", "OTHER"] as const;

export const detailsSchema = z.object({
  name: z.string().trim().min(2, "name"),
  email: z.string().trim().email("email"),
  phone: z.string().trim().regex(/^$|^\+?[0-9 ()-]{6,20}$/, "phone"),
  country: z.enum(COUNTRIES, { message: "country" }),
  notes: z.string().max(1000).optional().default(""),
});
export type Details = z.infer<typeof detailsSchema>;

const listeners = new Set<() => void>();
function subscribeDetails(cb: () => void) {
  listeners.add(cb);
  return () => void listeners.delete(cb);
}
// Browsers that block site data throw on any sessionStorage access; keep a tab-memory copy then.
let memory: string | null = null;
const readRaw = (): string | null => {
  try {
    return sessionStorage.getItem(DETAILS_KEY) ?? memory;
  } catch {
    return memory;
  }
};

/** Saves details to sessionStorage (or memory when storage is blocked) and tells every reader. */
export function writeDetails(d: Partial<Details> | null) {
  memory = d ? JSON.stringify(d) : null;
  try {
    if (memory) sessionStorage.setItem(DETAILS_KEY, memory);
    else sessionStorage.removeItem(DETAILS_KEY);
  } catch {
    /* storage blocked: the in-memory copy is enough for this page session */
  }
  listeners.forEach((l) => l());
}

/** Live view of the stored details; empty during server render and hydration. */
export function useStoredDetails(): Partial<Details> {
  const raw = useClientValue<string | null>(readRaw, null, subscribeDetails);
  return useMemo(() => parseDetails(raw), [raw]);
}

function parseDetails(raw: string | null): Partial<Details> {
  try {
    return JSON.parse(raw ?? "{}");
  } catch {
    return {};
  }
}

/** Personal details stay in sessionStorage, never in the URL. */
export function readDetails(): Partial<Details> {
  return parseDetails(readRaw());
}

export function DetailsForm({ locale, onValid, submitLabel }: { locale: string; onValid: () => void; submitLabel: string }) {
  const t = useTranslations("book.details");
  const v = useStoredDetails();
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const set = (k: keyof Details, val: string) => {
    writeDetails({ ...v, [k]: val });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = detailsSchema.safeParse({ phone: "", notes: "", ...v });
    if (r.success) return onValid();
    const errs: typeof errors = {};
    for (const i of r.error.issues) errs[i.path[0] as keyof Details] ??= t(`errors.${i.path[0] as "name"}`);
    setErrors(errs);
    document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
  };
  const regionName = new Intl.DisplayNames([locale], { type: "region" });
  const field = "mt-2 w-full border-b border-snow/25 bg-transparent py-3 text-lg outline-none transition-colors focus:border-gold aria-[invalid=true]:border-red-400";
  const row = (k: "name" | "email" | "phone", type: string, auto: string) => (
    <div>
      <label htmlFor={`f-${k}`} className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t(k)}</label>
      <input id={`f-${k}`} type={type} autoComplete={auto} value={v[k] ?? ""} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className={field} />
      {errors[k] && <p id={`e-${k}`} className="mt-2 text-sm text-red-300">{errors[k]}</p>}
    </div>
  );
  return (
    <form noValidate onSubmit={submit} className="grid max-w-2xl gap-8 sm:grid-cols-2">
      <div className="sm:col-span-2">{row("name", "text", "name")}</div>
      {row("email", "email", "email")}
      {row("phone", "tel", "tel")}
      <div>
        <label htmlFor="f-country" className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("country")}</label>
        <select id="f-country" value={v.country ?? ""} onChange={(e) => set("country", e.target.value)} aria-invalid={!!errors.country} aria-describedby={errors.country ? "e-country" : undefined} className={field}>
          <option value="" className="bg-bg">—</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c} className="bg-bg">{c === "OTHER" ? "…" : regionName.of(c)}</option>
          ))}
        </select>
        {errors.country && <p id="e-country" className="mt-2 text-sm text-red-300">{errors.country}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-notes" className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("notes")}</label>
        <textarea id="f-notes" rows={3} maxLength={1000} value={v.notes ?? ""} onChange={(e) => set("notes", e.target.value)} aria-invalid={errors.notes ? true : undefined} aria-describedby={errors.notes ? "e-notes" : undefined} className={`${field} resize-none`} />
        {errors.notes && <p id="e-notes" className="mt-2 text-sm text-red-300">{errors.notes}</p>}
      </div>
      <p className="text-sm text-mist sm:col-span-2">{t("privacy")}</p>
      <div className="sm:col-span-2">
        <button type="submit" className="rounded-full bg-gold px-8 py-3.5 text-[0.72rem] font-semibold tracking-[0.22em] text-night uppercase transition-colors hover:bg-gold-soft">{submitLabel}</button>
      </div>
    </form>
  );
}
