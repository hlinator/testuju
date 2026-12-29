import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { team } from "@/content/team";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { FramedImage } from "@/components/ui/FramedImage";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/brand/Badge";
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
  const nav = await getTranslations("nav");
  const story = t.raw("story") as string[];
  const values = t.raw("values") as { k: string; v: string }[];
  return (
    <main>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} script={t("script")} />

      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 pb-36 md:grid-cols-12 md:px-10 md:pb-48">
        <Reveal className="space-y-8 md:col-span-6">
          {story.map((p, i) => (
            <p key={i} className={i === 0 ? "font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-snug" : "text-lg text-mist"}>{p}</p>
          ))}
        </Reveal>
        <div className="relative md:col-span-5 md:col-start-8">
          <FramedImage photo={photo("forest-aerial")} locale={locale} sizes="(min-width:768px) 38vw, 100vw" aspect="aspect-[4/5]" />
          <Badge size={128} className="absolute! -bottom-10 -left-10 hidden! md:inline-grid!" />
        </div>
      </section>

      <section id="team" className="mx-auto max-w-[1440px] scroll-mt-28 px-5 pb-36 md:px-10 md:pb-48">
        <h2 className="text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{t("teamTitle")}</h2>
        <ul className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
          {team.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 120} className={i === 1 ? "md:mt-24" : ""}>
              <FramedImage photo={photo(m.photo)} locale={locale} sizes="(min-width:768px) 30vw, 100vw" aspect="aspect-[3/4]" />
              <h3 className="font-display mt-6 text-2xl">{m.name}</h3>
              <p className="mt-1 text-[0.68rem] tracking-[0.22em] text-gold-soft uppercase">{m.role[locale]}</p>
              <p className="mt-4 text-mist">{m.bio[locale]}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 pb-36 md:grid-cols-12 md:px-10 md:pb-48">
        <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight md:col-span-4">{t("valuesTitle")}</h2>
        <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-2 md:col-span-7 md:col-start-6">
          {values.map((v, i) => (
            <Reveal key={v.k} delay={i * 90}>
              <dt className="font-display text-2xl">{v.k}</dt>
              <dd className="mt-3 text-mist">{v.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-40 md:px-10">
        <Reveal className="max-w-3xl border-l border-gold/50 pl-8">
          <h2 className="font-display text-3xl">{t("placeTitle")}</h2>
          <p className="mt-6 text-lg text-mist">{t("placeText")}</p>
          <div className="mt-10"><Button href="/activities">{nav("activities")}</Button></div>
        </Reveal>
      </section>
    </main>
  );
}
