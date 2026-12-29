import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { SEASONS } from "@/lib/season";
import { Button } from "@/components/ui/Button";

export async function FinalCta() {
  const t = await getTranslations("home.cta");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="final-cta" data-fullbleed className="on-photo relative isolate flex min-h-[36rem] items-end overflow-hidden bg-[#12243a] md:min-h-[80svh]">
      {SEASONS.map((s) => {
        const p = photo(`cta-${s}`);
        return (
          <div key={s} data-variant={s} className="absolute inset-0 -z-20">
            <Image src={p.src} alt={p.alt[locale]} fill sizes="100vw" className="object-cover" />
          </div>
        );
      })}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(10,22,38,.8)_0%,rgba(10,22,38,.3)_60%,rgba(10,22,38,.1)_100%)]" />
      <div className="wrap py-14 md:py-20">
        <h2 className="title-lg max-w-[16ch]">{t("title")}</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/book" variant="primary">{t("book")}</Button>
          <Button href="/contact">{t("contact")}</Button>
        </div>
      </div>
    </section>
  );
}
