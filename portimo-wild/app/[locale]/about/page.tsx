import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { team } from "@/content/team";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/about", title: t("title"), description: t("description") });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale: l } = await params;
  setRequestLocale(l);
  const locale = l as Locale;
  const t = await getTranslations("about");
  const story = t.raw("story") as string[];
  const values = t.raw("values") as { k: string; v: string }[];
  const cover = photo("snowshoe-1");
  return (
    <main>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm md:aspect-[21/9]">
          <Image src={cover.src} alt={cover.alt[locale]} fill priority sizes="(min-width: 1360px) 1264px, 92vw" className="object-cover object-[50%_60%]" />
        </div>
      </div>

      <section className="wrap section-y grid gap-x-10 gap-y-6 lg:grid-cols-12">
        <h2 className="title-md lg:col-span-5">{t("storyTitle")}</h2>
        <div className="max-w-[60ch] space-y-5 text-lg lg:col-span-7">
          {story.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="bg-bg-2">
        <div className="wrap section-y">
          <h2 className="title-md">{t("teamTitle")}</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-12 md:mt-10 md:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="grid gap-x-6 sm:grid-cols-2 md:block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <Image src={photo(m.photo).src} alt={photo(m.photo).alt[locale]} fill sizes="(min-width: 768px) 30vw, (min-width: 640px) 46vw, 92vw" className={`object-cover ${m.photo === "team-2" ? "object-right" : ""}`} />
                </div>
                <div>
                  <h3 className="mt-5 text-2xl sm:mt-0 md:mt-5">{m.name}</h3>
                  <p className="text-muted">{m.role[locale]}</p>
                  <p className="mt-3">{m.bio[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section-y grid gap-x-10 gap-y-8 lg:grid-cols-12">
        <h2 className="title-md lg:col-span-5">{t("valuesTitle")}</h2>
        <dl className="border-b border-ink/20 lg:col-span-7">
          {values.map((v) => (
            <div key={v.k} className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-5 sm:grid-cols-[13rem_1fr]">
              <dt className="text-lg font-semibold">{v.k}</dt>
              <dd className="text-muted">{v.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-x-10 gap-y-6 pb-[clamp(4rem,8vw,7.5rem)] lg:grid-cols-12">
        <h2 className="title-md lg:col-span-5">{t("placeTitle")}</h2>
        <div className="lg:col-span-7">
          <p className="max-w-[60ch] text-lg">{t("placeText")}</p>
          <div className="mt-8"><Button href="/activities" variant="primary">{t("cta")}</Button></div>
        </div>
      </section>
    </main>
  );
}
