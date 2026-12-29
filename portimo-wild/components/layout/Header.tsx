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

  // Transparent over a hero photo, solid everywhere else.
  const overPhoto = !solid && (pathname === "/" || pathname === "/winter" || pathname === "/summer");

  return (
    <header
      data-solid={solid || undefined}
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-300 ease-[var(--ease-out)] ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""} ${overPhoto ? "on-photo" : "bg-bg text-ink"}`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" aria-label={t("home")} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label={t("main")} className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((n) => {
              const active = pathname === n.href || pathname.startsWith(`${n.href}/`);
              return (
                <li key={n.key}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className="py-2 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                  >
                    {t(n.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-5">
          <SeasonSwitch />
          <Suspense fallback={null}>
            <LocaleSwitch className="hidden md:block" />
          </Suspense>
          <div className="hidden md:block">
            <Button href="/book" variant="primary" className="min-h-11! py-2!">{t("book")}</Button>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
