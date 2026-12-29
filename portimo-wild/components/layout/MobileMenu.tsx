"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ITEMS } from "./nav";
import { SeasonSwitch } from "./SeasonSwitch";
import { LocaleSwitch } from "./LocaleSwitch";
import { Button } from "@/components/ui/Button";

export function MobileMenu() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // CSS-only animation (keeps the 100 KB motion bundle off every page).
  const [closing, setClosing] = useState(false);
  const close = () => {
    setOpen(false);
    // No animation under reduced motion → no animationend; unmount right away.
    setClosing(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    btn.current?.focus();
  };

  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-label={t("menu")}
        aria-expanded={open}
        onClick={() => {
          setClosing(false);
          setOpen(true);
        }}
        className="grid size-10 place-items-center lg:hidden"
      >
        <span aria-hidden className="flex w-6 flex-col gap-1.5">
          <span className="h-px w-full bg-snow" />
          <span className="ml-auto h-px w-2/3 bg-gold" />
        </span>
      </button>
      {typeof document !== "undefined" &&
        createPortal(
          (open || closing) && (
              <div
                ref={dialog}
                role="dialog"
                aria-modal="true"
                aria-label={t("menu")}
                onAnimationEnd={(e) => e.target === e.currentTarget && !open && setClosing(false)}
                className={`${open ? "menu-in" : "menu-out"} fixed inset-0 z-[70] flex flex-col bg-bg px-6 pt-6 pb-10`}
              >
                <div className="flex items-center justify-between">
                  <SeasonSwitch />
                  <button
                    type="button"
                    aria-label={t("close")}
                    onClick={close}
                    className="grid size-10 place-items-center text-2xl"
                  >
                    <span aria-hidden>×</span>
                  </button>
                </div>
                <nav aria-label={t("main")} className="mt-12 flex-1">
                  <ul className="space-y-3">
                    {NAV_ITEMS.map((n, i) => (
                      <li key={n.key} className="reveal-up" style={{ animationDelay: `${80 + i * 50}ms` }}>
                        <Link href={n.href} className="font-display block text-4xl leading-tight">
                          {t(n.key)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="flex items-center justify-between gap-4">
                  <Button href="/book">{t("book")}</Button>
                  <Suspense fallback={null}>
                    <LocaleSwitch />
                  </Suspense>
                </div>
              </div>
            ),
          document.body,
        )}
    </>
  );
}
