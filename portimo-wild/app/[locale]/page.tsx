import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/content/types";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/home/Intro";
import { Seasons } from "@/components/home/Seasons";
import { ActivityRail } from "@/components/home/ActivityRail";
import { Interlude } from "@/components/home/Interlude";
import { WhyUs } from "@/components/home/WhyUs";
import { PlaceMap } from "@/components/home/PlaceMap";
import { Reviews } from "@/components/home/Reviews";
import { FaqTeaser } from "@/components/home/FaqTeaser";
import { FinalCta } from "@/components/home/FinalCta";
import { TrailLine } from "@/components/motion/TrailLine";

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
      <div className="relative isolate">
        <TrailLine />
        <Intro />
        <Seasons />
        <ActivityRail />
      </div>
      <Interlude />
      <div className="relative isolate">
        <TrailLine />
        <WhyUs />
        <PlaceMap />
        <Reviews />
        <FaqTeaser />
      </div>
      <FinalCta />
    </main>
  );
}
