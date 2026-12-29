import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Familjen_Grotesk } from "next/font/google";
import { routing } from "@/i18n/routing";
import { brandName } from "@/site.config";
import { initSeasonScript } from "@/lib/season";
import { InlineScript } from "@/components/InlineScript";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "../globals.css";

const familjen = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-familjen", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: brandName, template: `%s | ${brandName}` },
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
      className={familjen.variable}
    >
      <head>
        <InlineScript html={initSeasonScript} />
      </head>
      <body>
        <NextIntlClientProvider>
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
          <SmoothScroll />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
