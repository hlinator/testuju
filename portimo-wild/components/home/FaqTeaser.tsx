import { getLocale, getTranslations } from "next-intl/server";
import { faq } from "@/content/faq";
import { siteConfig } from "@/site.config";
import type { Locale } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

const TEASER = ["clothing-winter", "dogs-which", "aurora-when", "cancel"];

export async function FaqTeaser() {
  const t = await getTranslations("home.faq");
  const locale = (await getLocale()) as Locale;
  const items = TEASER.map((id) => faq.find((f) => f.id === id)!).map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }));
  return (
    <section data-section="faq" className="mx-auto grid max-w-[1440px] gap-14 px-5 py-16 md:grid-cols-12 md:px-10 md:pt-28 md:pb-36">
      <div className="md:col-span-5 lg:col-span-4">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <div className="mt-10">
          <Button href="/faq">{t("more")}</Button>
        </div>
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <Accordion items={items} />
        <p className="mt-8 text-mist">
          {t("ask")}{" "}
          <a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="border-b border-gold/60 text-gold-soft transition-colors hover:text-snow">{t("askLink")}</a>
        </p>
      </div>
    </section>
  );
}
