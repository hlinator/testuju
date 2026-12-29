"use client";
import { Suspense, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS } from "./nav";
import { SeasonSwitch } from "./SeasonSwitch";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // At most one read per frame, and React only hears about actual flips — not every scroll event.
    let last = window.scrollY;
    let solidNow: boolean | null = null;
    let hiddenNow: boolean | null = null;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const s = y > 40;
      const h = y > 240 && y > last;
      last = y;
      if (s !== solidNow) setSolid((solidNow = s));
      if (h !== hiddenNow) setHidden((hiddenNow = h));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      data-solid={solid || undefined}
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out)] ${
        hidden ? "-translate-y-full" : ""
      } ${solid ? "border-b border-snow/8 bg-bg/92" : "border-b border-transparent"}`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" aria-label={t("home")} className="shrink-0">
          <Logo variant="compact" />
        </Link>
        <nav aria-label={t("main")} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((n) => {
              const active = pathname === n.href || pathname.startsWith(`${n.href}/`);
              return (
                <li key={n.key}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative py-2 text-[0.72rem] font-medium tracking-[0.22em] text-snow/85 uppercase transition-colors hover:text-snow aria-[current=page]:text-gold-soft"
                  >
                    {t(n.key)}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-4 md:gap-5">
          <div className="hidden sm:block">
            <SeasonSwitch />
          </div>
          <Suspense fallback={null}>
            <LocaleSwitch className="hidden sm:block" />
          </Suspense>
          <div className="hidden md:block">
            <Button href="/book">{t("book")}</Button>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
