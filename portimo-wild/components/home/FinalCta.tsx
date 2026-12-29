import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Particles } from "@/components/motion/Particles";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export async function FinalCta() {
  const t = await getTranslations("home.cta");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="final-cta" data-fullbleed className="relative isolate flex min-h-[90svh] items-center justify-center overflow-hidden text-center">
      {(["winter", "summer"] as const).map((s) => {
        const p = photo(`cta-${s}`);
        return (
          <div key={s} data-variant={s} className="absolute inset-0 -z-20">
            <Image src={p.src} alt={p.alt[locale]} fill sizes="100vw" className="object-cover" />
          </div>
        );
      })}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--bg)_0%,rgba(10,20,28,.45)_35%,rgba(10,20,28,.65)_100%)]" />
      <Particles density={70} className="-z-10" />
      <Reveal className="px-5">
        <h2 className="font-script text-gold-soft mx-auto max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[1.05]">
          <SplitText text={t("script")} />
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <Button href="/book" variant="gold-solid">{t("book")}</Button>
          <Button href="/contact" variant="ghost">{t("contact")}</Button>
        </div>
        <ul className="mt-12 flex flex-col justify-center gap-x-10 gap-y-2 text-sm text-snow/85 sm:flex-row">
          {(t.raw("notes") as string[]).map((n) => <li key={n}>{n}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
