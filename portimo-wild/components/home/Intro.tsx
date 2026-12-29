import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { team } from "@/content/team";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/brand/Badge";
import { Arrow } from "@/components/brand/icons";

export async function Intro() {
  const t = await getTranslations("home.intro");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="intro" className="mx-auto grid max-w-[1440px] gap-x-14 gap-y-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-28">
      <Reveal className="md:col-span-3">
        <p className="text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{t("eyebrow")}</p>
        <Badge className="mt-10 hidden text-snow/70 md:inline-grid" size={150} />
      </Reveal>
      <div className="md:col-span-9 lg:col-span-8 lg:col-start-5">
        <ScrollWords text={t("text")} className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.3]" />

        {/* The people behind the "we": who you will actually meet, and on which trips. */}
        <Reveal className="mt-12 border-t border-snow/12 pt-7" delay={150}>
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-script text-4xl text-gold-soft">{t("sign")}</span>
            <span className="text-sm text-mist">{t("signName")}</span>
          </p>
          <ul className="mt-7 grid gap-6 sm:grid-cols-3 sm:gap-8">
            {team.map((m) => {
              const p = photo(m.photo);
              return (
                <li key={m.name}>
                  <Link href="/about#team" className="group flex items-center gap-4 sm:block">
                    <span className="relative block size-20 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40 ring-offset-4 ring-offset-bg transition-shadow duration-500 group-hover:ring-gold sm:size-[5.5rem]">
                      <Image src={p.src} alt="" fill sizes="96px" className="object-cover object-[50%_25%]" />
                    </span>
                    <span className="block sm:mt-4">
                      <span className="font-display block text-xl leading-tight transition-colors group-hover:text-gold-soft">{m.name}</span>
                      <span className="mt-1 block text-sm text-mist">{m.role[locale]}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/about" className="group/cta mt-8 inline-flex items-center gap-3 border-b border-gold/60 pb-1 text-[0.72rem] font-semibold tracking-[0.2em] text-gold-soft uppercase transition-colors hover:border-gold">
            {t("more")} <Arrow size={14} className="transition-transform group-hover/cta:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
