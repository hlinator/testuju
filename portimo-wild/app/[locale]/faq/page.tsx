import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { faq, FAQ_GROUPS } from "@/content/faq";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqSearch } from "@/components/faq/FaqSearch";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/faq", title: t("title"), description: t("description") });
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  return (
    <main>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} />
      <section className="mx-auto max-w-[1440px] px-5 pb-40 md:px-10">
        <FaqSearch items={faq} groups={FAQ_GROUPS} locale={locale as Locale} />
      </section>
    </main>
  );
}
