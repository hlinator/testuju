import { getTranslations } from "next-intl/server";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/brand/Badge";

export async function Intro() {
  const t = await getTranslations("home.intro");
  return (
    <section data-section="intro" className="mx-auto grid max-w-[1440px] gap-14 px-5 py-36 md:grid-cols-12 md:px-10 md:py-56">
      <Reveal className="md:col-span-3">
        <p className="text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{t("eyebrow")}</p>
        <Badge className="mt-10 hidden text-snow/70 md:inline-grid" size={150} />
      </Reveal>
      <div className="md:col-span-8 md:col-start-5">
        <ScrollWords text={t("text")} className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.3]" />
        <Reveal className="mt-12 flex items-baseline gap-4" delay={150}>
          <span className="font-script text-gold-soft text-4xl">{t("sign")}</span>
          <span className="text-sm text-mist">— {t("signName")}</span>
        </Reveal>
      </div>
    </section>
  );
}
