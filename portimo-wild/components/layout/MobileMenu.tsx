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
        className="-mr-2 grid size-11 place-items-center xl:hidden"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2">
          <path d="M2 8h20M2 16h20" />
        </svg>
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
              className={`${open ? "menu-in" : "menu-out"} fixed inset-0 z-[70] flex flex-col gap-8 overflow-y-auto overscroll-contain bg-bg`}
            >
              <div className="wrap flex h-[4.5rem] shrink-0 items-center justify-between">
                <SeasonSwitch words />
                <button type="button" aria-label={t("close")} onClick={close} className="-mr-2 grid size-11 place-items-center">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2">
                    <path d="m5 5 14 14M19 5 5 19" />
                  </svg>
                </button>
              </div>
              <nav aria-label={t("main")} className="wrap flex-1">
                <ul>
                  {NAV_ITEMS.map((n) => (
                    <li key={n.key}>
                      <Link href={n.href} className="block py-2 text-[clamp(1.9rem,8vw,2.75rem)] leading-tight font-semibold tracking-[-0.03em]">
                        {t(n.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="wrap flex items-center justify-between gap-4 pb-8">
                <Button href="/book" variant="primary">{t("book")}</Button>
                <Suspense fallback={null}>
                  <LocaleSwitch up />
                </Suspense>
              </div>
            </div>
          ),
          document.body,
        )}
    </>
  );
}
