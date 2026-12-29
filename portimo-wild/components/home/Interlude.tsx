import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";

export async function Interlude() {
  const t = await getTranslations("home.interlude");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="interlude" data-fullbleed className="relative h-[85svh] min-h-[520px] overflow-hidden">
      {(["winter", "summer"] as const).map((s) => {
        const p = photo(`interlude-${s}`);
        return (
          <div key={s} data-variant={s} className="absolute inset-0">
            <Parallax className="absolute -inset-y-[12%] inset-x-0">
              <Image src={p.src} alt={p.alt[locale]} fill sizes="100vw" className="object-cover" />
            </Parallax>
          </div>
        );
      })}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,var(--bg)_0%,rgba(10,20,28,.15)_25%,rgba(10,20,28,.15)_70%,var(--bg)_100%)]" />
      <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-5 md:px-10">
        {(["winter", "summer"] as const).map((s) => (
          <Reveal key={s} data-variant={s} as="blockquote" className="font-script text-gold-soft max-w-3xl text-[clamp(2.6rem,6vw,5.5rem)] leading-[1.05] drop-shadow-[0_2px_24px_rgba(0,0,0,.5)]">
            {t(s)}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
