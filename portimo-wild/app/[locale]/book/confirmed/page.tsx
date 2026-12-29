import { Suspense } from "react";
import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Confirmed } from "@/components/booking/Confirmed";

export async function generateMetadata({ params }: PageProps<"/[locale]/book/confirmed">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "book.confirmed" });
  return pageMetadata({ locale: locale as Locale, path: "/book/confirmed", title: t("pageTitle"), description: t("pageTitle"), noindex: true });
}

export default async function ConfirmedPage({ params }: PageProps<"/[locale]/book/confirmed">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main data-no-chat className="wrap pt-32 pb-[clamp(4rem,8vw,7.5rem)] md:pt-40">
      <Suspense fallback={<div className="min-h-[60vh]" aria-busy />}>
        <Confirmed />
      </Suspense>
    </main>
  );
}
