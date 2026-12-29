import { getTranslations } from "next-intl/server";
import { Compass, Group, Paw, Sun, Pine, Snowflake } from "@/components/brand/icons";
import { Reveal } from "@/components/motion/Reveal";

const ITEMS = [
  { key: "guided", Icon: Compass },
  { key: "small", Icon: Group },
  { key: "dogs", Icon: Paw },
  { key: "allyear", Icon: Sun },
  { key: "authentic", Icon: Pine },
  { key: "eco", Icon: Snowflake },
] as const;

export async function WhyUs() {
  const t = await getTranslations("home.why");
  return (
    <section data-section="why-us" className="mx-auto max-w-[1440px] px-5 py-36 md:px-10 md:py-48">
      <p className="text-center text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{t("eyebrow")}</p>
      <ul className="mt-16 grid grid-cols-2 border-snow/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-snow/10">
        {ITEMS.map(({ key, Icon }, i) => (
          <Reveal as="li" key={key} delay={i * 90} className="group flex flex-col items-center gap-5 px-4 py-8 text-center">
            <Icon size={40} draw className="text-snow transition-colors duration-500 group-hover:text-gold-soft" />
            <span className="text-[0.7rem] font-medium tracking-[0.24em] text-snow/85 uppercase">{t(`items.${key}`)}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
