import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/types";
import { SeasonPage } from "@/components/season/SeasonPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/winter">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "season.page.winter" });
  return pageMetadata({ locale: locale as Locale, path: "/winter", title: t("title"), description: t("lead") });
}

export default async function WinterPage({ params }: PageProps<"/[locale]/winter">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SeasonPage season="winter" locale={locale as Locale} />;
}
