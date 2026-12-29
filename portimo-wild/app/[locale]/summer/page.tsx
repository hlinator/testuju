import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/types";
import { SeasonPage } from "@/components/season/SeasonPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/summer">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "season.page.summer" });
  return pageMetadata({ locale: locale as Locale, path: "/summer", title: t("title"), description: t("lead") });
}

export default async function SummerPage({ params }: PageProps<"/[locale]/summer">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SeasonPage season="summer" locale={locale as Locale} />;
}
