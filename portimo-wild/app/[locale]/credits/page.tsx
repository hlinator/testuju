import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { photoList } from "@/content/photos";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[locale]/credits">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "credits.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/credits", title: t("title"), description: t("title"), noindex: true });
}

export default async function CreditsPage({ params }: PageProps<"/[locale]/credits">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("credits");
  return (
    <main>
      <PageHeader compact eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <section className="mx-auto max-w-[1440px] px-5 pb-40 md:px-10">
        <ul className="grid gap-x-10 border-t border-snow/10 sm:grid-cols-2 lg:grid-cols-3">
          {photoList.map((p) => (
            <li key={p.id} data-credit={p.id} className="flex justify-between gap-4 border-b border-snow/10 py-4 text-sm">
              <span className="truncate text-mist">{p.alt[locale as Locale]}</span>
              <a href={p.credit.url} target="_blank" rel="noopener noreferrer" className="shrink-0 hover:text-gold-soft">{p.credit.name}</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
