import { Suspense } from "react";
import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Confirmed } from "@/components/booking/Confirmed";

export async function generateMetadata({ params }: PageProps<"/[locale]/book/confirmed">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "book.confirmed" });
  return pageMetadata({ locale: locale as Locale, path: "/book/confirmed", title: t("eyebrow"), description: t("eyebrow"), noindex: true });
}

export default async function ConfirmedPage({ params }: PageProps<"/[locale]/book/confirmed">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main className="mx-auto max-w-[1440px] overflow-x-clip px-5 pt-44 pb-40 md:px-10 md:pt-56">
      <Suspense fallback={<div className="min-h-[60vh]" aria-busy />}>
        <Confirmed />
      </Suspense>
    </main>
  );
}
