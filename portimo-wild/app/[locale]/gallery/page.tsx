import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { gallery } from "@/content/gallery";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/gallery", title: t("title"), description: t("description") });
}

export default async function GalleryPage({ params }: PageProps<"/[locale]/gallery">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");
  return (
    <main>
      <PageHeader title={t("title")} />
      <section className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <Gallery locale={locale as Locale} items={gallery.map((g) => ({ photo: photo(g.id), seasons: g.seasons }))} />
      </section>
    </main>
  );
}
