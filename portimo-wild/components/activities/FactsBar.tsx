import { getTranslations } from "next-intl/server";
import type { Activity, Locale } from "@/content/types";
import { formatDuration, formatPrice } from "@/lib/format";

export async function FactsBar({ a, locale }: { a: Activity; locale: Locale }) {
  const t = await getTranslations("activities");
  const facts = [
    [t("facts.duration"), formatDuration(a.durationMin, locale)],
    [t("facts.group"), t("facts.groupMax", { n: a.groupMax })],
    [t("facts.level"), t(`difficulty.${a.difficulty}`)],
    [t("facts.age"), t("facts.ageFrom", { n: a.minAge })],
    [t("facts.season"), a.seasons.map((s) => t(`seasons.${s}`)).join(" · ")],
    [t("facts.price"), t("facts.from", { price: formatPrice(a.price.adult, locale) })],
  ];
  return (
    <dl data-facts className="grid grid-cols-2 border-y border-snow/10 sm:grid-cols-3 lg:grid-cols-6">
      {facts.map(([k, v], i) => (
        <div key={k} className={`px-1 py-6 lg:px-6 ${i > 0 ? "lg:border-l lg:border-snow/10" : "lg:pl-0"}`}>
          <dt className="text-[0.64rem] tracking-[0.28em] text-mist uppercase">{k}</dt>
          <dd className={`font-display mt-2 text-xl ${i === 5 ? "text-gold-soft" : ""}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
