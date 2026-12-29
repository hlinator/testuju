import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Playfair_Display, Allura, Montserrat } from "next/font/google";
import { routing } from "@/i18n/routing";
import { brandName } from "@/site.config";
import { initSeasonScript } from "@/lib/season";
import { InlineScript } from "@/components/InlineScript";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { LogoEasterEgg } from "@/components/brand/LogoEasterEgg";
import "../globals.css";

const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], variable: "--font-playfair", display: "swap" });
const allura = Allura({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-allura", display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: brandName, template: `%s · ${brandName}` },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      data-season="winter"
      suppressHydrationWarning
      className={`${playfair.variable} ${allura.variable} ${montserrat.variable}`}
    >
      <head>
        <InlineScript html={initSeasonScript} />
        {/* Scroll reveals need JS; without it (or if hydration fails to start) show everything. */}
        <noscript>
          <style>{`.reveal,.split-word>span{opacity:1!important;transform:none!important}.icon-draw *{stroke-dashoffset:0!important}`}</style>
        </noscript>
      </head>
      <body>
        <NextIntlClientProvider>
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
          <SmoothScroll />
          <LogoEasterEgg />
        </NextIntlClientProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
