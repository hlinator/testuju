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
      <PageHeader title={t("title")} lead={t("lead")} />
      <section className="wrap pb-[clamp(4rem,8vw,7.5rem)]">
        <ul className="grid gap-x-10 border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-3">
          {photoList.map((p) => (
            <li key={p.id} data-credit={p.id} className="flex min-w-0 flex-col gap-0.5 border-b border-ink/20 py-4 text-sm">
              <span className="text-muted">{p.alt[locale as Locale]}</span>
              <a href={p.credit.url} target="_blank" rel="noopener noreferrer" className="self-start hover:underline">{p.credit.name}</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
