import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/content/types";
import { Hero } from "@/components/hero/Hero";
import { SeasonActivities } from "@/components/home/SeasonActivities";
import { LightSection } from "@/components/home/LightSection";
import { Company } from "@/components/home/Company";
import { Place } from "@/components/home/Place";
import { Reviews } from "@/components/home/Reviews";
import { FaqTeaser } from "@/components/home/FaqTeaser";
import { FinalCta } from "@/components/home/FinalCta";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale: locale as Locale, path: "/", description: t("description") });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Hero />
      <SeasonActivities />
      <LightSection />
      <Company />
      <Place />
      <Reviews />
      <FaqTeaser />
      <FinalCta />
    </main>
  );
}
