import { getTranslations } from "next-intl/server";
import { activities } from "@/content/activities";
import { Compass, Group, Paw, Sun, Campfire, Pine } from "@/components/brand/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const ITEMS = [
  { key: "guided", Icon: Compass },
  { key: "small", Icon: Group },
  { key: "authentic", Icon: Campfire },
  { key: "allyear", Icon: Sun },
  { key: "dogs", Icon: Paw },
  { key: "eco", Icon: Pine },
] as const;

const DOGS = activities.filter((a) => a.dogFriendly).length;

/** Each icon stands for a promise a guest can hold us to, not a label. */
export async function WhyUs() {
  const t = await getTranslations("home.why");
  return (
    <section data-section="why-us" className="mx-auto grid max-w-[1440px] gap-x-14 gap-y-14 px-5 py-20 md:px-10 md:py-32 lg:grid-cols-12">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="lg:col-span-4">
        <p className="mt-6 max-w-sm text-mist">{t("lead")}</p>
      </SectionHeading>
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
        {ITEMS.map(({ key, Icon }, i) => (
          <Reveal as="li" key={key} delay={i * 70} className="group flex gap-5 border-t border-snow/12 py-7">
            <Icon size={34} draw className="shrink-0 text-gold transition-colors duration-500 group-hover:text-gold-soft" />
            <div>
              <h3 className="font-display text-xl leading-tight">{t(`items.${key}.title`)}</h3>
              <p className="mt-2 max-w-[34ch] text-[0.95rem] text-mist">{t(`items.${key}.text`, { n: DOGS })}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
