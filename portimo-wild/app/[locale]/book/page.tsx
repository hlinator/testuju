import { Suspense } from "react";
import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/layout/PageHeader";
import { BookingFlow } from "@/components/booking/BookingFlow";

export async function generateMetadata({ params }: PageProps<"/[locale]/book">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "book.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/book", title: t("title"), description: t("description"), noindex: true });
}

export default async function BookPage({ params }: PageProps<"/[locale]/book">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("book");
  return (
    <main data-no-chat>
      <PageHeader title={t("title")} />
      <div className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy />}>
          <BookingFlow />
        </Suspense>
      </div>
    </main>
  );
}
