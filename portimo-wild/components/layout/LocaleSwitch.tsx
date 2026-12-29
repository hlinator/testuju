"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Globe } from "@/components/brand/icons";

const LABELS: Record<Locale, string> = { en: "English", fi: "Suomi", de: "Deutsch" };

export function LocaleSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const search = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const go = (l: Locale) => {
    setOpen(false);
    const q = search.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { locale: l, scroll: false });
  };

  return (
    <div ref={box} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t("language")}: ${LABELS[locale]}`}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-[0.72rem] font-medium tracking-[0.2em] text-snow/85 uppercase hover:text-snow"
      >
        <Globe size={16} />
        {locale}
      </button>
      {open && (
        <ul role="menu" className="absolute top-full right-0 mt-3 min-w-36 border border-snow/10 bg-bg-2 py-2 shadow-2xl">
          {routing.locales.map((l) => (
            <li key={l} role="none">
              <button
                role="menuitem"
                type="button"
                lang={l}
                onClick={() => go(l)}
                aria-current={l === locale ? "true" : undefined}
                className={`block w-full px-4 py-2 text-left text-sm hover:bg-snow/5 ${l === locale ? "text-gold-soft" : "text-snow/85"}`}
              >
                {LABELS[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
